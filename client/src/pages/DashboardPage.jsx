import ProjectHistory from "../components/ProjectHistory";
import WelcomeBanner from "../components/WelcomeBanner";
import Sidebar from "../components/Sidebar";
import TopNavbar from "../components/TopNavbar";
import AnalyticsCards from "../components/AnalyticsCards";
import ProjectHealthChart from "../components/ProjectHealthChart";

import ProjectScoreDashboard from "../modules/ProjectScoreDashboard";
import RequirementAnalyzer from "../modules/RequirementAnalyzer";
import ArchitectureGenerator from "../modules/ArchitectureGenerator";
import CodeReviewer from "../modules/CodeReviewer";
import DatabaseDesigner from "../modules/DatabaseDesigner";
import ApiDesigner from "../modules/ApiDesigner";

function DashboardPage() {
  return (
    <div className="dashboard-layout">
      <Sidebar />

      <div className="main-content">
        <TopNavbar />

        <AnalyticsCards />

        <ProjectHealthChart />

        <WelcomeBanner />

        <ProjectScoreDashboard />

        <ProjectHistory />

        <RequirementAnalyzer />

        <ArchitectureGenerator />

        <CodeReviewer />

        <DatabaseDesigner />

        <ApiDesigner />
      </div>
    </div>
  );
}

export default DashboardPage;
