import { useState } from "react";
import QueryInput from "./components/QueryInput";
import AgentGraph from "./components/AgentGraph";
import ReasoningTrace from "./components/ReasoningTrace";
import ResearchReport from "./components/ResearchReport";
import { startResearch, fetchReport } from "./api/api";
import { connectSSE } from "./api/sse";
import ProgressBar from "./components/ProgressBar";

function App() {
  const [agentStatus, setAgentStatus] = useState({});
  const [logs, setLogs] = useState([]);
  const [report, setReport] = useState(null);

  const handleStart = async (query) => {
    setAgentStatus({});
    setLogs([]);
    setReport(null);

    const { job_id } = await startResearch(query);

    connectSSE(job_id, async (event) => {
      if (event.type === "AGENT_STATUS") {
        setAgentStatus((prev) => ({
          ...prev,
          [event.agent]: event.status,
        }));
      }

      if (event.type === "AGENT_MESSAGE") {
        setLogs((prev) => [
          ...prev,
          `${event.agent}: ${event.message}`,
        ]);
      }

      if (event.type === "CONFLICT") {
        setAgentStatus((prev) => ({
          ...prev,
          Verification: "conflict",
        }));
      }

      if (event.type === "REPORT_READY") {
        const finalReport = await fetchReport(job_id);
        setReport(finalReport);
      }
    });
  };

  return (
    <div className="container">
      <h1>ResearchSwarm AI</h1>

      <QueryInput onStart={handleStart} />
      <ProgressBar status={agentStatus} />
      <div className="grid">
        <AgentGraph status={agentStatus} />
        <ReasoningTrace logs={logs} />
        <ResearchReport report={report} />
      </div>
    </div>
  );
}

export default App;
