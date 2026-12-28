import { useState } from "react";
import { BiLogOut } from "react-icons/bi";
import { FaPen } from "react-icons/fa";
import Avatar from "@/components/ui/Avatar";
import Button from "@/components/ui/Button";
import ConfirmDialog from "@/components/ui/ConfirmDialog";
import { useUser } from "@/hooks/queries";
import useSession from "@/stores/session";
import UsernameForm from "./UsernameForm";

const AccountTab = () => {
  const { username, signOut } = useSession();
  const { data: user } = useUser();
  const [editing, setEditing] = useState(false);
  const [signingOut, setSigningOut] = useState(false);

  return (
    <>
      <div className="flex items-center gap-3">
        <Avatar src={user?.avatar} className="size-12 rounded-md" />
        <div className="min-w-0 flex-1">
          {editing ? (
            <UsernameForm onClose={() => setEditing(false)} />
          ) : (
            <>
              <div className="flex items-center gap-2">
                <p className="truncate font-semibold">{username}</p>
                <button
                  aria-label="Change username"
                  className="text-white/60 transition-colors hover:text-white"
                  onClick={() => setEditing(true)}
                >
                  <FaPen className="size-3" />
                </button>
              </div>
              <p className="truncate text-xs text-white/60">{user?.accountId}</p>
            </>
          )}
        </div>
        {!editing && (
          <Button variant="secondary" onClick={() => setSigningOut(true)}>
            <BiLogOut className="size-4.5" />
            Sign out
          </Button>
        )}
      </div>
      <ConfirmDialog
        open={signingOut}
        title="Sign out?"
        description="You will need to sign in with Discord again to use the launcher."
        action="Sign out"
        onConfirm={signOut}
        onClose={() => setSigningOut(false)}
      />
    </>
  );
};

export default AccountTab;
