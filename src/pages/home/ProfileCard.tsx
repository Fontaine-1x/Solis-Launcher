import { cosmeticIcon } from "@/api/endpoints";
import config from "@/config";
import { useOnlineCount, useUser } from "@/hooks/queries";
import useSession from "@/stores/session";

const Balance = ({ label, value, icon }: { label: string; value: number; icon: string }) => (
  <div className="flex h-14 min-w-24 items-center gap-2.5 rounded-lg border border-white/40 bg-panel/40 pr-5 pl-3">
    <img src={icon} alt="" className="h-8" />
    <div>
      <p className="text-xs font-bold text-white/50 uppercase">{label}</p>
      <p className="text-lg leading-none font-semibold">{value.toLocaleString()}</p>
    </div>
  </div>
);

const ProfileCard = () => {
  const username = useSession((state) => state.username);
  const { data: user } = useUser();
  const { data: online = 0 } = useOnlineCount();
  const vbucks = user?.vbucks ?? 0;

  return (
    <div className="card mt-6 flex h-24 items-center justify-between gap-5 pr-4">
      <div className="flex min-w-0 items-center gap-3">
        {user?.skin ? (
          <img src={cosmeticIcon(user.skin)} alt="" className="-mt-6 size-30 rounded-bl-lg" />
        ) : (
          <img src="/icon.png" alt="" className="ml-5 size-14" />
        )}
        <div className="min-w-0">
          <h1 className="truncate text-2xl font-semibold">Hey, {user?.username ?? username}!</h1>
          <p className="text-[13px] text-white/50">
            There are currently{" "}
            <span className="mx-0.5 inline-block size-2 rounded-full bg-green-400" />{" "}
            <span className="font-bold text-white">{online.toLocaleString()}</span>{" "}
            {online === 1 ? "player" : "players"} online in{" "}
            <span className="font-bold text-white">{config.name}.</span>
          </p>
        </div>
      </div>
      <div className="flex shrink-0 gap-2">
        <Balance label="Tier" value={user?.level ?? 1} icon="/tier.png" />
        <Balance label="Hype" value={user?.hype ?? 0} icon="/hype.png" />
        <Balance
          label="V-Bucks"
          value={vbucks}
          icon={vbucks >= 10_000 ? "/vbucks-pile.webp" : "/vbucks.webp"}
        />
      </div>
    </div>
  );
};

export default ProfileCard;
