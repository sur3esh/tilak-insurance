type StatsCardProps = {
  title: string;
  value: string | number;
};

export function StatsCard({ title, value }: StatsCardProps) {
  return (
    <div className="rounded-xl bg-white p-6 shadow hover:shadow-lg transition">
      <p className="text-sm text-gray-500">{title}</p>
      <p className="text-3xl font-bold mt-2">{value}</p>
    </div>
  );
}
