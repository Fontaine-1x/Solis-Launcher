import { useState, type FormEvent } from "react";
import Button from "@/components/ui/Button";
import Spinner from "@/components/ui/Spinner";
import { useChangeUsername } from "@/hooks/queries";
import { errorMessage } from "@/lib/errors";
import { USERNAME_MAX_LENGTH, validateUsername } from "@/lib/username";
import useSession from "@/stores/session";

const UsernameForm = ({ onClose }: { onClose: () => void }) => {
  const username = useSession((state) => state.username);
  const [value, setValue] = useState(username);
  const change = useChangeUsername();

  const name = value.trim();
  const problem = validateUsername(name);
  const message = problem ?? (change.error && errorMessage(change.error));

  const submit = (event: FormEvent) => {
    event.preventDefault();
    if (!problem) change.mutate(name, { onSuccess: onClose });
  };

  return (
    <form onSubmit={submit}>
      <div className="flex gap-2">
        <input
          autoFocus
          aria-label="Username"
          value={value}
          maxLength={USERNAME_MAX_LENGTH}
          className="h-9 min-w-0 flex-1 rounded-md border border-white/40 bg-panel/60 px-2.5 text-sm outline-none focus:border-white/80"
          onChange={(event) => {
            change.reset();
            setValue(event.target.value);
          }}
          onKeyDown={(event) => event.key === "Escape" && onClose()}
        />
        <Button variant="secondary" type="button" onClick={onClose}>
          Cancel
        </Button>
        <Button type="submit" disabled={!!problem || name === username || change.isPending}>
          {change.isPending && <Spinner />}
          Save
        </Button>
      </div>
      {message && <p className="mt-1.5 text-xs text-red-300">{message}</p>}
    </form>
  );
};

export default UsernameForm;
