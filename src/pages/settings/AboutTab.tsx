import { useQuery } from "@tanstack/react-query";
import { getVersion } from "@tauri-apps/api/app";
import config from "@/config";

const AboutTab = () => {
  const { data: version } = useQuery({
    queryKey: ["version"],
    queryFn: getVersion,
    staleTime: Infinity,
  });

  return (
    <div className="flex items-center gap-3">
      <img src="/icon.png" alt="" className="size-11" />
      <div>
        <p className="font-semibold">{config.name}</p>
        <p className="text-xs text-white/60">Version {version}</p>
      </div>
    </div>
  );
};

export default AboutTab;
