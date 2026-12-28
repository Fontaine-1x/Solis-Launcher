import { FaUserFriends } from "react-icons/fa";
import type { Friend } from "@/api/types";
import { useFriends } from "@/hooks/queries";
import { useNow } from "@/hooks/useNow";
import { formatTimeSince } from "@/lib/format";
import Avatar from "@/components/ui/Avatar";
import Panel from "@/components/ui/Panel";

const describeStatus = ({ status, lastOnline }: Friend, now: number) => {
  if (status === "game") return "In game";
  if (status === "launcher") return "In the launcher";
  return lastOnline ? `Last online ${formatTimeSince(lastOnline, now)} ago` : "Offline";
};

const FriendAvatar = ({ friend, className }: { friend: Friend; className: string }) => {
  const offline = friend.status === "offline";

  return (
    <div className="relative shrink-0">
      <Avatar
        src={friend.avatar}
        className={`rounded-full ${className} ${offline ? "opacity-50" : ""}`}
      />
      {!offline && (
        <span className="absolute right-0 bottom-0 size-2.5 rounded-full bg-green-500 ring-2 ring-panel" />
      )}
    </div>
  );
};

const FriendsPanel = () => {
  const { data: friends = [] } = useFriends();
  const now = useNow();

  return (
    <aside className="group relative w-14 shrink-0 border-l border-line">
      <div className="flex h-full flex-col items-center gap-2 overflow-hidden">
        <div className="flex h-9 w-full shrink-0 items-center justify-center border-b border-line">
          <FaUserFriends className="text-white/70 group-hover:text-white" />
        </div>
        {friends.map((friend) => (
          <FriendAvatar key={friend.username} friend={friend} className="size-9" />
        ))}
      </div>

      <div className="invisible absolute top-0 right-full z-20 flex max-h-full w-58 translate-x-3 flex-col py-2 pr-2 opacity-0 transition-all duration-200 group-hover:visible group-hover:translate-x-0 group-hover:opacity-100">
        <Panel title="Friends" icon={FaUserFriends} className="bg-tile/95">
          <div className="min-h-0 overflow-y-auto">
            {friends.length === 0 && (
              <p className="py-3 text-center text-sm text-white/50">You have no friends yet.</p>
            )}
            {friends.map((friend) => (
              <div
                key={friend.username}
                className="flex items-center gap-3 border-b border-white/15 px-3 py-2 last:border-b-0"
              >
                <FriendAvatar friend={friend} className="size-8" />
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold">{friend.username}</p>
                  <p
                    className={`truncate text-xs ${friend.status === "offline" ? "text-white/50" : "text-green-400"}`}
                  >
                    {describeStatus(friend, now)}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </Panel>
      </div>
    </aside>
  );
};

export default FriendsPanel;
