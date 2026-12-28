import { HiRefresh } from "react-icons/hi";
import Button from "@/components/ui/Button";
import Notice from "@/components/ui/Notice";
import Spinner from "@/components/ui/Spinner";
import config from "@/config";
import { useNow } from "@/hooks/useNow";

interface OfflineProps {
  checking: boolean;
  nextCheck: number;
  retry: () => void;
}

const Offline = ({ checking, nextCheck, retry }: OfflineProps) => {
  const seconds = Math.max(0, Math.ceil((nextCheck - useNow()) / 1000));

  return (
    <Notice
      icon="/unavailable.png"
      title="Services unavailable"
      description={`${config.name} can't be reached right now. This is usually maintenance or a short outage.`}
      status="Servers offline"
      detail={checking ? "Checking connection..." : `Trying again in ${seconds}s`}
    >
      <Button variant="light" disabled={checking} onClick={retry}>
        {checking ? "Checking..." : "Try again"}
        {checking ? <Spinner /> : <HiRefresh />}
      </Button>
    </Notice>
  );
};

export default Offline;
