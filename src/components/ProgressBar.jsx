const TOTAL_AGENTS = 5;

export default function ProgressBar({ status }) {
  const completed = Object.values(status).filter(
    (s) => s === "done"
  ).length;

  const percent = Math.round((completed / TOTAL_AGENTS) * 100);

  return (
    <div className="progress-wrap">
      <div className="progress-label">Progress: {percent}%</div>
      <div className="progress-bar">
        <div
          className="progress-fill"
          style={{ width: `${percent}%` }}
        />
      </div>
    </div>
  );
}
