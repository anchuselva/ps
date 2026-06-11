import AboutMeSection from "./AboutMeSection.jsx";
import EvidenceGallery from "./EvidenceGallery.jsx";
import GrowGreenFeature from "./GrowGreenFeature.jsx";
import HeroJournalCover from "./HeroJournalCover.jsx";
import PrintableReport from "./PrintableReport.jsx";
import SkillsGained from "./SkillsGained.jsx";
import WeeklyJourney from "./WeeklyJourney.jsx";

function HomeDashboard({ profile, weeks, project, skills, onNavigate, onOpenWeek }) {
  return (
    <>
      <HeroJournalCover profile={profile} onNavigate={onNavigate} />
      <AboutMeSection onNavigate={onNavigate} />
      <WeeklyJourney weeks={weeks} project={project} onOpen={onOpenWeek} onNavigate={onNavigate} />
      <GrowGreenFeature project={project} onNavigate={onNavigate} />
      <EvidenceGallery evidence={[...(weeks?.[0]?.evidence || []), ...(weeks?.[1]?.evidence || [])]} />
      <SkillsGained skills={skills} />
      <PrintableReport profile={profile} weeks={weeks} project={project} previewOnly />
    </>
  );
}

export default HomeDashboard;
