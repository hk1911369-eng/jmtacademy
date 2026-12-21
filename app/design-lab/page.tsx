import type { Metadata } from 'next';
import { DesignDirectionLab } from '@/components/design-direction-lab';
import './design-lab.css';
export const metadata: Metadata = { title: 'Product direction review', description: 'Owner review workspace for JMT Academy product design directions.', robots: { index: false, follow: false } };
export default function DesignLabPage() { return <DesignDirectionLab />; }
