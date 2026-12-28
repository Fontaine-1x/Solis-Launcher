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
      description="Manage all your installed builds and launch or close the game whenever you need."
    >
      <div className="mb-2 flex items-center gap-2">
        <h2 className="text-lg font-semibold">Versions</h2>
        <div className="h-0.5 flex-1 rounded-full bg-line/40" />
      </div>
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
      <Button
        variant="secondary"
        icon
        className="sticky bottom-4 mt-auto mb-1 size-10! self-end"
        aria-label="Import build"
        disabled={importBuild.isPending}
        onClick={() => importBuild.mutate()}
      >
        {importBuild.isPending ? <Spinner /> : <FaPlus className="size-4" />}
      </Button>
      <ErrorDialog
        error={actions.find((action) => action.error)?.error}
        onClose={() => actions.forEach((action) => action.reset())}
      />
    </Page>
  );
};

export default LibraryPage;
