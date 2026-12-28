import { useEffect, type ReactNode } from "react";
import { AnimatePresence, motion } from "motion/react";
import FriendsPanel from "@/components/layout/FriendsPanel";
import Sidebar from "@/components/layout/Sidebar";
import TitleBar from "@/components/layout/TitleBar";
import LaunchDialog from "@/components/LaunchDialog";
import Spinner from "@/components/ui/Spinner";
import { isNotFound, useUser } from "@/hooks/queries";
import { usePresence } from "@/hooks/usePresence";
import { useServiceStatus } from "@/hooks/useServiceStatus";
import { useTheme } from "@/hooks/useTheme";
import { useUpdate } from "@/hooks/useUpdate";
import { background } from "@/lib/themes";
import useSession from "@/stores/session";
import AppRoutes from "./AppRoutes";
import Offline from "./Offline";
import Outdated from "./Outdated";
import SignIn from "./SignIn";

const Screen = ({ children }: { children: ReactNode }) => (
  <div className="flex h-full flex-col">
    <TitleBar />
    <div className="min-h-0 flex-1">{children}</div>
  </div>
);

const Content = () => {
  const signedIn = useSession((state) => !!state.token);
  const signOut = useSession((state) => state.signOut);
  const services = useServiceStatus();
  const update = useUpdate();
  const user = useUser();
  const accountMissing = isNotFound(user.error);

  usePresence();

  useEffect(() => {
    if (accountMissing) signOut();
  }, [accountMissing, signOut]);

  if (update) {
    return (
      <Screen>
        <Outdated update={update} />
      </Screen>
    );
  }

  if (services.offline) {
    return (
      <Screen>
        <Offline {...services} />
      </Screen>
    );
  }

  if (!signedIn) {
    return (
      <Screen>
        <SignIn />
      </Screen>
    );
  }

  if (user.isLoading) {
    return (
      <Screen>
        <div className="flex h-full items-center justify-center">
          <Spinner className="size-8" />
        </div>
      </Screen>
    );
  }

  return (
    <div className="flex h-full">
      <Sidebar />
      <div className="flex min-w-0 flex-1 flex-col">
        <TitleBar />
        <div className="flex min-h-0 flex-1">
          <main className="min-w-0 flex-1 overflow-x-hidden overflow-y-auto">
            <AppRoutes />
          </main>
          <FriendsPanel />
        </div>
      </div>
      <LaunchDialog />
    </div>
  );
};

const App = () => {
  const theme = useTheme();

  return (
    <div className="relative h-screen w-screen overflow-hidden bg-depth">
      <AnimatePresence initial={false}>
        <motion.div
          key={theme.id}
          className="absolute inset-0"
          style={{ backgroundImage: background(theme) }}
          initial={{ clipPath: "circle(0% at 50% 50%)" }}
          animate={{ clipPath: "circle(75% at 50% 50%)" }}
          exit={{ opacity: 1 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
        />
      </AnimatePresence>
      <div className="relative h-full">
        <Content />
      </div>
    </div>
  );
};

export default App;
