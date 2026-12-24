import { FiInfo } from "react-icons/fi";

export function AiInfo() {
  return (
    <span className="ai-info right-auto left-3">
      <button
        type="button"
        className="ai-chip"
        aria-describedby="ai-note"
        onClick={(event) => event.currentTarget.focus()}
      >
        AI <FiInfo className="ai-icon" aria-hidden="true" />
      </button>
      <span id="ai-note" role="tooltip" className="ai-tooltip">
        AI-generated preview. It shows the look, not the exact fit.
      </span>
    </span>
  );
}
