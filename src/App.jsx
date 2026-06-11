import React, { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Navbar from "./components/Navbar.jsx";
import HomeDashboard from "./components/HomeDashboard.jsx";
import AboutMe from "./components/AboutMe.jsx";
import ModuleOverview from "./components/ModuleOverview.jsx";
import WeeklyJourney from "./components/WeeklyJourney.jsx";
import WeekDetail from "./components/WeekDetail.jsx";
import EvidenceGallery from "./components/EvidenceGallery.jsx";
import SkillsGained from "./components/SkillsGained.jsx";
import PrintableReport from "./components/PrintableReport.jsx";
import Footer from "./components/Footer.jsx";
import GroupProjectSection from "./components/GroupProjectSection.jsx";
import WeekChapterPage from "./components/WeekChapterPage.jsx";
import AnimatedBackground from "./components/AnimatedBackground.jsx";
import { CursorGlow, PageLoader } from "./components/PremiumMotion.jsx";
import { coreSkills, navLinks, studentProfile, weekOne, weeks } from "./data/portfolioData.js";
import { growGreenProject } from "./data/projectsData.js";

const validPages = new Set([...navLinks.map((link) => link.page), "grow-green", ...weeks.map((week) => week.id)]);

function getInitialPage() {
  if (typeof window === "undefined") return "home";
  const hashPage = window.location.hash.replace("#", "");
  if (validPages.has(hashPage)) return hashPage;
  return "home";
}

export default function App() {
  const [activePage, setActivePage] = useState(getInitialPage);
  const [activeWeek, setActiveWeek] = useState(null);

  const navigate = (page) => {
    setActivePage(page);
    setActiveWeek(null);
    window.history.replaceState(null, "", `#${page}`);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  useEffect(() => {
    const onHashChange = () => {
      const hashPage = window.location.hash.replace("#", "");
      if (validPages.has(hashPage)) setActivePage(hashPage);
    };
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  const page = useMemo(() => {
    const selectedWeek = weeks.find((week) => week.id === activePage);
    if (selectedWeek) {
      return <WeekChapterPage week={selectedWeek} onBack={() => navigate("journey")} />;
    }

    switch (activePage) {
      case "about":
        return <AboutMe profile={studentProfile} />;
      case "module":
        return <ModuleOverview />;
      case "journey":
        return <WeeklyJourney weeks={weeks} project={growGreenProject} onOpen={setActiveWeek} onNavigate={navigate} />;
      case "grow-green":
        return <GroupProjectSection project={growGreenProject} onBack={() => navigate("journey")} />;
      case "evidence":
        return <EvidenceGallery evidence={[...weeks[0].evidence, ...weeks[1].evidence]} />;
      case "skills":
        return <SkillsGained skills={coreSkills} />;
      case "report":
        return <PrintableReport profile={studentProfile} weeks={weeks} project={growGreenProject} />;
      case "contact":
        return <Footer profile={studentProfile} asPage />;
      case "home":
      default:
        return (
          <HomeDashboard
            profile={studentProfile}
            weeks={weeks}
            project={growGreenProject}
            skills={coreSkills}
            onNavigate={navigate}
            onOpenWeek={setActiveWeek}
          />
        );
    }
  }, [activePage]);

  return (
    <>
      <PageLoader />
      <CursorGlow />
      <AnimatedBackground />
      <Navbar links={navLinks} activePage={activePage} onNavigate={navigate} profile={studentProfile} />
      <main className="page-shell">
        <AnimatePresence mode="wait">
          <motion.div
            key={activePage}
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -18 }}
            transition={{ duration: 0.45, ease: "easeOut" }}
          >
            {page}
          </motion.div>
        </AnimatePresence>
      </main>
      {activePage !== "contact" ? <Footer profile={studentProfile} /> : null}
      <WeekDetail week={activeWeek} onClose={() => setActiveWeek(null)} />
    </>
  );
}
