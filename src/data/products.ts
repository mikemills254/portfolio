import type { Tone } from '../lib/palette';

// Products Mills builds and runs itself. Copy is drawn from each product's own
// landing page and specification. Listed on the site without outbound links.
export interface Product {
    name: string;
    tagline: string;
    summary: string;
    audience: string;
    status: string;
    tone: Tone;
    steps: { title: string; description: string }[];
    builtWith: string[];
}

export const products: Product[] = [
    {
        name: 'stadio',
        tagline: 'Ask your documents. Get the page it came from.',
        summary:
            'Private document search and Q&A for teams that work from contracts, policies, reports and specifications. stadio answers questions with numbered citations to the exact document and page, and when the answer is not in the files, it says so.',
        audience: 'Legal, insurance, finance, property, engineering and consulting teams.',
        status: 'Onboarding pilot teams',
        tone: 'ultramarine',
        steps: [
            {
                title: 'Upload into a private project',
                description:
                    'Each client or deal gets its own document space. Owners set who can edit and who can only view.',
            },
            {
                title: 'stadio reads every file',
                description:
                    'Documents are split into passages and indexed for search, keeping the title, page range and heading of every passage.',
            },
            {
                title: 'Ask in plain language',
                description:
                    'Answers stream back with numbered sources. Open the source, check the wording and keep the conversation going.',
            },
            {
                title: 'Track use and build on it',
                description:
                    'See usage by person and project, keep an audit trail, and plug search into your own systems through the API and webhooks.',
            },
        ],
        builtWith: ['React', 'Node.js', 'Express', 'LangChain', 'PostgreSQL', 'Pinecone / Chroma', 'Redis & BullMQ'],
    },
    {
        name: 'Tunu',
        tagline: 'Bring your customers back, without changing how you work.',
        summary:
            'Loyalty and win-back for small businesses in Nairobi. Customers join a digital stamp card by scanning a QR code at the counter. Tunu is a Progressive Web App, so it opens straight from the browser and can be added to the home screen, with no app store download. Tunu spots the regulars who stop coming and helps the owner invite them back on WhatsApp.',
        audience: 'Cafés, salons, barbershops, bakeries and independent shops.',
        status: 'Nairobi pilot',
        tone: 'sunflower',
        steps: [
            {
                title: 'Scan and join',
                description:
                    'Customers scan the shop’s QR code, verify their phone number and join the card in their browser.',
            },
            {
                title: 'Staff confirm the visit',
                description:
                    'A claimed visit appears on the staff screen. One tap confirms it and adds the stamp, so a photo of the QR code earns nothing.',
            },
            {
                title: 'See who is slipping away',
                description:
                    'Tunu learns how often each customer usually visits and lists the ones who have gone quiet.',
            },
            {
                title: 'Invite them back on WhatsApp',
                description:
                    'Send a ready-made “we miss you” offer to customers who opted in, then see who came back within two weeks.',
            },
        ],
        builtWith: ['React PWA', 'Node.js', 'Express', 'PostgreSQL', 'Prisma', 'Redis'],
    },
];
