import { Seo } from '../components/seo';
import { AgencyLayout } from '../components/layout/agency-layout';
import Hero from '../sections/hero';
import { ServicesOverview } from '../sections/services-overview';
import Work from '../sections/work';
import { ProcessSection } from '../sections/process';
import Engagement from '../sections/engagement';
import FaqSection from '../sections/faq';
import Contact from '../sections/contact';

export default function Home() {
    return (
        <>
            <Seo
                title="Mills | Software, Mobile App & AI Development Studio — Nairobi, Kenya"
                description="Software development studio in Nairobi, Kenya. We build native iOS and Android apps with React Native, web platforms and business systems, and specialize in production AI & RAG systems for East African SMEs and international clients."
                canonical="https://mills.co.ke/"
            >
                <script type="application/ld+json">
                    {JSON.stringify({
                        '@context': 'https://schema.org',
                        '@type': 'Organization',
                        name: 'Mills',
                        url: 'https://mills.co.ke',
                        logo: 'https://mills.co.ke/logo.svg',
                        description:
                            'AI & RAG systems engineering studio specializing in production Retrieval-Augmented Generation, agentic pipelines, and full-stack web applications.',
                        address: {
                            '@type': 'PostalAddress',
                            addressLocality: 'Nairobi',
                            addressCountry: 'KE',
                        },
                        sameAs: [
                            'https://www.linkedin.com/in/mills-mike/',
                            'https://github.com/mikemills254',
                        ],
                    })}
                </script>
                <script type="application/ld+json">
                    {JSON.stringify({
                        '@context': 'https://schema.org',
                        '@type': 'Service',
                        serviceType: 'AI & RAG Systems Engineering',
                        provider: {
                            '@type': 'Organization',
                            name: 'Mills',
                            url: 'https://mills.co.ke',
                        },
                        areaServed: ['KE', 'Global'],
                    })}
                </script>
            </Seo>

            <AgencyLayout>
                <Hero />
                <ServicesOverview />
                <Work />
                <ProcessSection />
                <Engagement />
                <FaqSection />
                <Contact />
            </AgencyLayout>
        </>
    );
}
