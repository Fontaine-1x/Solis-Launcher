import { openUrl } from "@tauri-apps/plugin-opener";
import { FaDownload } from "react-icons/fa";
import Button from "@/components/ui/Button";
import Notice from "@/components/ui/Notice";
import config from "@/config";
import type { Update } from "@/hooks/useUpdate";

const Outdated = ({ update }: { update: Update }) => (
  <Notice
    title="Update available"
    description={`Install the latest version of ${config.name} to keep playing.`}
    status="Update required"
    detail={`You have ${update.current}, the latest version is ${update.latest}`}
  >
    <Button variant="light" onClick={() => openUrl(update.url)}>
      Download update
      <FaDownload />
    </Button>
  </Notice>
);

export default Outdated;
