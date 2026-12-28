import { openUrl } from "@tauri-apps/plugin-opener";
import { BiLinkExternal } from "react-icons/bi";
import { IoSparkles } from "react-icons/io5";
import Button from "@/components/ui/Button";
import Panel from "@/components/ui/Panel";
import Particles from "@/components/ui/Particles";
import config from "@/config";

const SupportPanel = () => (
  <Panel title="Donate" icon={IoSparkles} className="w-[45%]">
    <div className="relative flex flex-1 flex-col p-3">
      <Particles count={8} />
      <h3 className="relative text-lg leading-tight font-semibold">Support {config.name}</h3>
      <p className="relative text-sm text-white/80">
        Support {config.name} and unlock exclusive cosmetics with every donation.
      </p>
      <Button
        className="relative mt-auto h-10! justify-between! rounded-lg! text-base!"
        onClick={() => openUrl(config.links.donate)}
      >
        Donate
        <BiLinkExternal className="size-5" />
      </Button>
    </div>
  </Panel>
);

export default SupportPanel;
