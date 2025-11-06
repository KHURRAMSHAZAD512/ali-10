import SectionTitle from "@/components/SectionTitle";
import TradeChart from "@/components/TradeChart";

export default function HomePage() {
  return (
    <div className="space-y-10 text-center">
      <SectionTitle title="Welcome to GlobeTrade Hub" />
      <p className="text-gray-600 max-w-2xl mx-auto">
        Explore global business trends and analyze international trade performance.
      </p>
      <TradeChart />
    </div>
  );
}
