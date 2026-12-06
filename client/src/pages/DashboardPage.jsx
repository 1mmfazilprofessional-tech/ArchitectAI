import ProjectScoreDashboard from "../modules/ProjectScoreDashboard";
import RequirementAnalyzer from "../modules/RequirementAnalyzer";
import ArchitectureGenerator from "../modules/ArchitectureGenerator";
import CodeReviewEngine from "../modules/CodeReviewEngine";
import DatabaseDesigner from "../modules/DatabaseDesigner";
import ApiDesigner from "../modules/ApiDesigner";

function DashboardPage() {
  return (
    <div className="container">
      <h1>ArchitectAI Dashboard</h1>

      <ProjectScoreDashboard />

      <RequirementAnalyzer />

      <ArchitectureGenerator />

      <CodeReviewEngine />

      <DatabaseDesigner />

      <ApiDesigner />
    </div>
  );
}

export default DashboardPage;
