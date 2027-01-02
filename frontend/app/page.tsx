import Hero from "@/components/Hero";
import Card from "@/components/Card";

export default function HomePage() {
  return (
    <div>
      <Hero />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 p-8">
        <Card title="Document Reader" text="Extract scope items from files." />
        <Card title="Risk Analyzer" text="Flag out-of-scope requests." />
      </div>
    </div>
  );
}