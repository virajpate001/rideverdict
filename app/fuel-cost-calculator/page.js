import CalcPage from '@/components/CalcPage';
import FuelCalculator from '@/components/calculators/FuelCalculator';
import config from '@/content/calculators/fuel.json';

export const metadata = {
  title: config.metaTitle,
  description: config.description,
  alternates: { canonical: `/${config.slug}/` },
};

export default function Page() {
  return <CalcPage config={config}><FuelCalculator /></CalcPage>;
}