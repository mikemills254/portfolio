// Build-time entry: renders a route to HTML for scripts/prerender.mjs.
// `prerender` waits for lazy pages to load, so every route renders in full.
import { StrictMode } from 'react';
import { prerender } from 'react-dom/static';
import { StaticRouter } from 'react-router-dom';
import App from './App';

export { caseStudies } from './data/case-studies';
export { routeMeta } from './lib/route-meta';

export async function render(url: string): Promise<string> {
    const { prelude } = await prerender(
        <StrictMode>
            <StaticRouter location={url}>
                <App />
            </StaticRouter>
        </StrictMode>,
    );
    return new Response(prelude).text();
}
