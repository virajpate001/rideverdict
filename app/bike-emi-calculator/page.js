import CalcPage from '@/components/CalcPage';
import EmiCalculator from '@/components/calculators/EmiCalculator';
import config from '@/content/calculators/emi.json';

export const metadata = {
  title: config.metaTitle,
  description: config.description,
  alternates: { canonical: `/${config.slug}/` },
};

export default function Page() {
  return <CalcPage config={config}><EmiCalculator /></CalcPage>;
}