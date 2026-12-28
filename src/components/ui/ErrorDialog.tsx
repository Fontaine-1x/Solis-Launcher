import { errorMessage } from "@/lib/errors";
import Button from "./Button";
import Modal from "./Modal";

const ErrorDialog = ({ error, onClose }: { error: unknown; onClose: () => void }) => (
  <Modal open={!!error} onClose={onClose}>
    <div>
      <h2 className="text-lg font-semibold">Something went wrong</h2>
      {!!error && <p className="text-sm break-words text-white/60">{errorMessage(error)}</p>}
    </div>
    <Button onClick={onClose}>Dismiss</Button>
  </Modal>
);

export default ErrorDialog;
