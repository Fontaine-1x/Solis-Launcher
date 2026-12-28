import { FaChartSimple } from "react-icons/fa6";
import Panel from "@/components/ui/Panel";
import { useStats } from "@/hooks/queries";
import { formatPlaytime } from "@/lib/format";

const StatsPanel = () => {
  const { data: stats } = useStats();

  const rows = [
    { label: "Kills", value: (stats?.kills ?? 0).toLocaleString() },
    { label: "Wins", value: (stats?.wins ?? 0).toLocaleString() },
    { label: "Matches played", value: (stats?.matches ?? 0).toLocaleString() },
    { label: "Playtime", value: formatPlaytime(stats?.playtimeSeconds ?? 0) },
  ];

  return (
    <Panel title="Your stats" icon={FaChartSimple} className="flex-1">
      {rows.map(({ label, value }) => (
        <div
          key={label}
          className="flex flex-1 flex-col justify-center border-b border-white/30 px-3 last:border-b-0"
        >
          <p className="text-xs font-bold text-white/50 uppercase">{label}</p>
          <p className="text-xl leading-none font-semibold">{value}</p>
        </div>
      ))}
    </Panel>
  );
};

export default StatsPanel;
