import { notFound } from 'next/navigation';
import { FinancePage } from '@/src/components/finance/FinancePages';
import { financeCapabilities } from '@/src/content/finance';
import { financeMetadata } from '@/src/lib/financeMetadata';
import { constructMetadata } from '@/src/lib/seo';

export const dynamicParams = false;

const integrationPages = new Set([
  'integration-tally',
  'integration-zoho',
  'integration-erp',
]);

export function generateStaticParams() {
  const base = financeCapabilities.map(item => ({ capability: item.slug }));
  return [
    ...base,
    { capability: 'invoice-automation' },
    ...Array.from(integrationPages, capability => ({ capability })),
  ];
}
type Props = { params: Promise<{ capability: string }> };
function getCapability(capability: string) {
  if (capability === 'invoice-automation') {
    return 'invoice-processing';
  }
  const item = financeCapabilities.find(item => item.slug === capability);
  if (!item) notFound();
  return item.slug;
}

export async function generateMetadata({ params }: Props) {
  const { capability } = await params;
  if (integrationPages.has(capability)) {
    return constructMetadata(`/finance-desk/${capability}/`);
  }
  return financeMetadata(getCapability(capability));
}

export default async function FinanceCapabilityPage({ params }: Props) {
  const { capability } = await params;
  if (integrationPages.has(capability)) {
    return <FinancePage page="overview" />;
  }
  return <FinancePage page={getCapability(capability)} />;
}
