import { Hero } from "@/components/ui/hero";
import { FeatureGrid } from "@/components/ui/feature-grid";
import { ProvidersPreview } from "@/components/ui/providers-preview";

export default function HomePage() {
  return (
    <div className="space-y-12">
      <Hero />
      <FeatureGrid />
      <ProvidersPreview />
    </div>
  );
}
