import type { IconType } from 'react-icons';
import {
    SiNodedotjs,
    SiTypescript,
    SiLangchain,
    SiDocker,
    SiMongodb,
    SiPostgresql,
    SiPwa,
    SiReact,
    SiNextdotjs,
    SiNestjs,
    SiPrisma,
    SiRedis,
    SiTailwindcss,
    SiVite,
} from 'react-icons/si';
import { TbBrandAws, TbBrandOpenai, TbDatabase } from 'react-icons/tb';

export const TECH_ICONS: Record<string, IconType> = {
    'Node.js': SiNodedotjs,
    TypeScript: SiTypescript,
    NestJS: SiNestjs,
    'Next.js': SiNextdotjs,
    React: SiReact,
    Prisma: SiPrisma,
    PostgreSQL: SiPostgresql,
    MongoDB: SiMongodb,
    Redis: SiRedis,
    BullMQ: SiRedis,
    LangChain: SiLangchain,
    Pinecone: TbDatabase,
    'OpenAI / GPT-4': TbBrandOpenai,
    AWS: TbBrandAws,
    Docker: SiDocker,
    'Tailwind CSS': SiTailwindcss,
    Vite: SiVite,
    PWA: SiPwa,
};
