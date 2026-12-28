import ErrorDialog from "@/components/ui/ErrorDialog";
import Page from "@/components/ui/Page";
import { usePlay } from "@/hooks/usePlay";
import NewsPanel from "./NewsPanel";
import ProfileCard from "./ProfileCard";
import SeasonCard from "./SeasonCard";
import StatsPanel from "./StatsPanel";
import SupportPanel from "./SupportPanel";

const HomePage = () => {
  const play = usePlay();

  return (
    <Page>
      <div className="flex flex-col gap-3">
        <ProfileCard />
        <div className="flex h-60 gap-3">
          <SeasonCard play={play} />
          <StatsPanel />
        </div>
        <div className="flex h-53 gap-3">
          <NewsPanel />
          <SupportPanel />
        </div>
      </div>
      <ErrorDialog error={play.error} onClose={play.reset} />
    </Page>
  );
};

export default HomePage;
