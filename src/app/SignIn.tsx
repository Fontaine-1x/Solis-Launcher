import { openUrl } from "@tauri-apps/plugin-opener";
import { motion } from "motion/react";
import { FaChevronRight } from "react-icons/fa";
import Button from "@/components/ui/Button";
import Particles from "@/components/ui/Particles";
import Spinner from "@/components/ui/Spinner";
import config from "@/config";
import { useSignIn } from "@/hooks/useSignIn";

const SignIn = () => {
  const { waiting, start } = useSignIn();

  return (
    <motion.div
      className="relative flex h-full items-center px-14"
      initial={{ y: -20 }}
      animate={{ y: 0 }}
    >
      <img
        src="/banner.jpg"
        alt=""
        className="absolute inset-y-0 right-0 h-full w-3/5 [mask-image:linear-gradient(to_right,transparent,black_70%)] object-cover object-left"
      />
      <div className="absolute inset-y-0 left-0 w-140">
        <Particles />
      </div>
      <div className="relative w-90 rounded-md border border-white/55 bg-panel/70 p-7 text-center backdrop-blur-xl">
        <img src="/icon.png" alt="" className="mx-auto mb-3 size-14" />
        <h1 className="text-2xl font-bold tracking-tight">Welcome to {config.name}</h1>
        <p className="mt-2 text-sm text-white/60">Sign in with Discord to start playing.</p>
        <Button variant="light" className="mt-7 w-full" onClick={start}>
          {waiting ? "Waiting for Discord..." : "Sign in with Discord"}
          {waiting ? <Spinner /> : <FaChevronRight />}
        </Button>
        <button
          className="mt-3.5 text-xs text-white/60 transition-colors hover:text-white"
          onClick={() => openUrl(config.links.discord)}
        >
          Need help? Join our Discord
        </button>
      </div>
    </motion.div>
  );
};

export default SignIn;
