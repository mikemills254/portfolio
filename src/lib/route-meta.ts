import data from '../data/route-meta.json';

// Page titles and descriptions shared by the <Seo> tags and the post-build step
// (scripts/route-meta.mjs) that writes per-route HTML so link previews are right.
export interface RouteMeta {
    title: string;
    description: string;
    canonical: string;
    type?: 'website' | 'article' | 'profile';
    robots?: string;
}

export const routeMeta = data as Record<keyof typeof data, RouteMeta>;
