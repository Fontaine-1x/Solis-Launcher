import { AnimatePresence, motion } from "motion/react";
import { FaPlus } from "react-icons/fa";
import Button from "@/components/ui/Button";
import ErrorDialog from "@/components/ui/ErrorDialog";
import Page from "@/components/ui/Page";
import Spinner from "@/components/ui/Spinner";
import { useCloseGame, useImportBuild, useLaunchGame, useRunningBuild } from "@/hooks/useGame";
import useLibrary from "@/stores/library";
import BuildCard from "./BuildCard";

const LibraryPage = () => {
  const builds = useLibrary((state) => state.builds);
  const running = useRunningBuild();
  const importBuild = useImportBuild();
  const launch = useLaunchGame();
  const close = useCloseGame();
  const actions = [importBuild, launch, close];

  return (
    <Page
      title="Library"
      description="Manage your builds and launch the game."
      actions={
        <Button disabled={importBuild.isPending} onClick={() => importBuild.mutate()}>
          {importBuild.isPending ? <Spinner /> : <FaPlus />}
          Import build
        </Button>
      }
    >
      {builds.length === 0 && (
        <div className="m-auto text-center">
          <h2 className="font-semibold">No builds in your library</h2>
          <p className="text-sm text-white/50">Import a Fortnite installation to get started.</p>
        </div>
      )}
      <div className="grid grid-cols-2 gap-2">
        <AnimatePresence mode="popLayout">
          {builds.map((build) => (
            <motion.div
              key={build.path}
              layout
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
            >
              <BuildCard
                build={build}
                running={running === build.path}
                disabled={
                  launch.isPending ||
                  close.isPending ||
                  (running !== null && running !== build.path)
                }
                onLaunch={() => launch.mutate(build)}
                onClose={() => close.mutate()}
              />
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
      <ErrorDialog
        error={actions.find((action) => action.error)?.error}
        onClose={() => actions.forEach((action) => action.reset())}
      />
    </Page>
  );
};

export default LibraryPage;
