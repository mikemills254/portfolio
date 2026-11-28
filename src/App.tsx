import { lazy, Suspense, useEffect } from "react";
import { HelmetProvider } from "react-helmet-async"
import { useLocation, Routes, Route, Navigate, useParams } from "react-router-dom";
import Home from "./pages/home";

// Home ships in the main bundle (most visitors land there). Every other page is
// its own chunk, downloaded when it is visited. Prerendered HTML covers the wait.
const Services = lazy(() => import("./pages/services"));
const ContactPage = lazy(() => import("./pages/contact"));
const About = lazy(() => import("./pages/about"));
const CaseStudy = lazy(() => import("./pages/case-study"));
const Portfolio = lazy(() => import("./pages/portfolio"));
const NotFound = lazy(() => import("./pages/not-found"));

// On navigation, scroll to the #section in the URL if there is one (e.g. /#work
// from another page), otherwise to the top.
function ScrollToTop() {
    const { pathname, hash } = useLocation();

    useEffect(() => {
        if (!hash) {
            window.scrollTo(0, 0);
            return;
        }
        // Wait a frame so the new page's sections are laid out.
        const frame = requestAnimationFrame(() => {
            const target = document.getElementById(decodeURIComponent(hash.slice(1)));
            if (target) target.scrollIntoView({ behavior: 'smooth' });
            else window.scrollTo(0, 0);
        });
        return () => cancelAnimationFrame(frame);
    }, [pathname, hash]);

    return null;
}

function LegacyWorkRedirect() {
    const { slug } = useParams();
    return <Navigate to={`/work/${slug}`} replace />;
}

export default function App() {
    return (
        <HelmetProvider>
            <ScrollToTop />
            <Suspense fallback={null}>
            <Routes>
                {/* Agency Core Routes */}
                <Route path="/" element={<Home />} />
                <Route path="/services" element={<Services />} />
                <Route path="/contact" element={<ContactPage />} />
                <Route path="/about" element={<About />} />
                <Route path="/work/:slug" element={<CaseStudy />} />

                {/* Personal Recruiter Portfolio (noindex, unlinked in agency nav) */}
                <Route path="/portfolio" element={<Portfolio />} />

                {/* Backwards Compatibility & 301 Permanent Client Redirects */}
                <Route path="/case-studies/:slug" element={<LegacyWorkRedirect />} />
                <Route path="/case-study/:slug" element={<LegacyWorkRedirect />} />
                <Route path="/projects/:slug" element={<LegacyWorkRedirect />} />
                <Route path="/resume" element={<Navigate to="/portfolio" replace />} />

                {/* 404 Catch-All */}
                <Route path="*" element={<NotFound />} />
            </Routes>
            </Suspense>
        </HelmetProvider>
    );
}
