import ConfidenceBadge from "./ConfidenceBadge";

export default function ResearchReport({ report }) {
  if (!report) {
    return (
      <div className="card">
        <h3>Final Report</h3>
        <p>Waiting for report...</p>
      </div>
    );
  }

  return (
    <div className="card report-enter">
      <h3>Final Report</h3>
      <p>{report.executive_summary}</p>
      <ConfidenceBadge score={report.confidence_score} />
    </div>
  );
}
