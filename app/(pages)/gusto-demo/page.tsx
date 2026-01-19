import type { Metadata } from 'next';
import GustoForm from '~/components/widgets/GustoForm/GustoForm';

export const metadata: Metadata = {
  title: 'Gusto Form Demo - Multi-Step Onboarding',
  description: 'A proof of concept replicating Gusto\'s multi-step onboarding form design',
};

/**
 * Demo page showcasing the Gusto-inspired multi-step form
 * Visit: /gusto-demo
 */
export default function GustoDemoPage() {
  return <GustoForm />;
}
