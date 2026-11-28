import data from '../data/route-meta.json';

// Page titles, descriptions and preview images for the <Seo> tags. The build
// prerenders each page (scripts/prerender.mjs), so these reach the raw HTML.
export interface RouteMeta {
    title: string;
    description: string;
    canonical: string;
    type?: 'website' | 'article' | 'profile';
    robots?: string;
    image?: string;
}

export const routeMeta = data as Record<keyof typeof data, RouteMeta>;
