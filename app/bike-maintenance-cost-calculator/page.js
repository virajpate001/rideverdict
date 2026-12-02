import CalcPage from '@/components/CalcPage';
import MaintenanceCalculator from '@/components/calculators/MaintenanceCalculator';
import config from '@/content/calculators/maintenance.json';

export const metadata = {
  title: config.metaTitle,
  description: config.description,
  alternates: { canonical: `/${config.slug}/` },
};

export default function Page() {
  return <CalcPage config={config}><MaintenanceCalculator /></CalcPage>;
}