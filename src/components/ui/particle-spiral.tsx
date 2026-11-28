import { useEffect, useRef } from 'react'

// Deterministic phyllotaxis particle field — the hero's signature swirl.
// Concentric rings rotate at different speeds/directions for a parallax vortex,
// dots take the Signal palette colours, and the field scatters away from the cursor.
const GOLDEN_ANGLE = 137.5077640500378 * (Math.PI / 180)
const COUNT = 1100

// Coral, ultramarine, sunflower, deep lime, ink (matches --coral etc. in index.css)
const DEFAULT_COLORS = ['#FF6B4A', '#3D5AFE', '#FFC93C', '#8CCB2E', '#1F2A25']

type Dot = {
    r: number // normalised radius (sqrt of index)
    theta: number
    size: number
    alpha: number
    color: string
    speed: number // ring rotation speed, sign = direction
    ox: number // current cursor displacement
    oy: number
}

function buildDots(colors: string[]): Dot[] {
    const dots: Dot[] = []
    const maxR = Math.sqrt(COUNT)
    for (let i = 0; i < COUNT; i++) {
        const r = Math.sqrt(i)
        const t = i / COUNT
        const ring = r / maxR
        // Same 4-layer parallax as before: inner fast cw, then ccw, cw, slow ccw
        const speed = ring < 0.3 ? 1 : ring < 0.62 ? -0.58 : ring < 0.94 ? 0.36 : -0.25
        dots.push({
            r,
            theta: i * GOLDEN_ANGLE,
            size: 0.8 + ((i * 37) % 5) * 0.45 * (0.3 + t),
            alpha: 0.1 + t * 0.6,
            color: colors[i % colors.length],
            speed,
            ox: 0,
            oy: 0,
        })
    }
    return dots
}

function rgba(hex: string, a: number) {
    const n = parseInt(hex.slice(1), 16)
    return `rgba(${(n >> 16) & 255},${(n >> 8) & 255},${n & 255},${a})`
}

interface ParticleSpiralProps {
    className?: string
    colors?: string[]
}

export function ParticleSpiral({ className, colors = DEFAULT_COLORS }: ParticleSpiralProps) {
    const canvasRef = useRef<HTMLCanvasElement>(null)

    useEffect(() => {
        const canvas = canvasRef.current
        const ctx = canvas?.getContext('2d')
        if (!canvas || !ctx) return

        const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
        const dots = buildDots(colors)
        const pointer = { x: 0, y: 0, active: false }
        let width = 0
        let height = 0
        let dpr = 1
        let scale = 1
        let angle = 0
        let visible = true
        let frame = 0

        const resize = () => {
            const rect = canvas.getBoundingClientRect()
            dpr = Math.min(window.devicePixelRatio || 1, 2)
            width = rect.width
            height = rect.height
            canvas.width = Math.round(width * dpr)
            canvas.height = Math.round(height * dpr)
            scale = ((Math.min(width, height) / 2) * 0.95) / Math.sqrt(COUNT)
            draw()
        }

        const draw = () => {
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
            ctx.clearRect(0, 0, width, height)
            const cx = width / 2
            const cy = height / 2
            const radius = Math.min(width, height) * 0.14
            let settling = false

            for (const d of dots) {
                const a = d.theta + angle * d.speed
                const x = cx + Math.cos(a) * d.r * scale
                const y = cy + Math.sin(a) * d.r * scale

                let tx = 0
                let ty = 0
                if (pointer.active) {
                    const dx = x - pointer.x
                    const dy = y - pointer.y
                    const dist = Math.hypot(dx, dy)
                    if (dist < radius && dist > 0.01) {
                        const push = (radius - dist) / radius
                        tx = (dx / dist) * push * radius * 0.7
                        ty = (dy / dist) * push * radius * 0.7
                    }
                }
                d.ox += (tx - d.ox) * 0.12
                d.oy += (ty - d.oy) * 0.12
                if (Math.abs(d.ox - tx) > 0.1 || Math.abs(d.oy - ty) > 0.1) settling = true

                const lift = Math.min(1, Math.hypot(d.ox, d.oy) / 24)
                ctx.fillStyle = rgba(d.color, Math.min(1, d.alpha + lift * 0.35))
                ctx.beginPath()
                ctx.arc(x + d.ox, y + d.oy, d.size * (1 + lift * 1.2), 0, Math.PI * 2)
                ctx.fill()
            }
            return settling
        }

        const loop = () => {
            frame = 0
            if (!visible) return
            if (!reduceMotion) angle += 0.0011
            const settling = draw()
            // With reduced motion, only animate while dots are moving after the cursor.
            if (!reduceMotion || settling || pointer.active) frame = requestAnimationFrame(loop)
        }
        const start = () => {
            if (!frame) frame = requestAnimationFrame(loop)
        }

        // The canvas sits behind the hero content with pointer-events: none,
        // so track the pointer on the window and map it into canvas space.
        const onPointerMove = (e: PointerEvent) => {
            const rect = canvas.getBoundingClientRect()
            const x = e.clientX - rect.left
            const y = e.clientY - rect.top
            const inside = x >= 0 && y >= 0 && x <= rect.width && y <= rect.height
            if (!inside && !pointer.active) return
            pointer.x = x
            pointer.y = y
            pointer.active = inside
            start()
        }
        const onPointerLeave = () => {
            pointer.active = false
            start()
        }

        const resizeObserver = new ResizeObserver(resize)
        resizeObserver.observe(canvas)
        const intersectionObserver = new IntersectionObserver(([entry]) => {
            visible = entry.isIntersecting
            if (visible) start()
        })
        intersectionObserver.observe(canvas)
        window.addEventListener('pointermove', onPointerMove, { passive: true })
        document.documentElement.addEventListener('pointerleave', onPointerLeave)

        resize()
        start()

        return () => {
            cancelAnimationFrame(frame)
            resizeObserver.disconnect()
            intersectionObserver.disconnect()
            window.removeEventListener('pointermove', onPointerMove)
            document.documentElement.removeEventListener('pointerleave', onPointerLeave)
        }
    }, [colors])

    return (
        <div className={className} aria-hidden="true">
            <canvas ref={canvasRef} className="block h-full w-full" />
        </div>
    )
}
