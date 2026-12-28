import { useIsMutating } from "@tanstack/react-query";
import { launchKey } from "@/hooks/useGame";
import Modal from "./ui/Modal";
import Spinner from "./ui/Spinner";

const LaunchDialog = () => (
  <Modal open={useIsMutating({ mutationKey: launchKey }) > 0}>
    <div className="flex items-center justify-between">
      <h2 className="text-lg font-semibold">Launching</h2>
      <Spinner className="size-4" />
    </div>
    <p className="text-sm text-white/60">Starting Fortnite</p>
  </Modal>
);

export default LaunchDialog;
