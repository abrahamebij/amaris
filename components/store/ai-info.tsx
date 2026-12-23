export function AiInfo() {
  return (
    <span className="ai-info">
      <button
        type="button"
        className="ai-chip"
        aria-describedby="ai-note"
        onClick={(event) => event.currentTarget.focus()}
      >
        AI
        <svg
          className="ai-icon"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          aria-hidden="true"
        >
          <circle cx="12" cy="12" r="9" />
          <path d="M12 11v5M12 8h.01" />
        </svg>
      </button>
      <span id="ai-note" role="tooltip" className="ai-tooltip">
        AI-generated preview. It shows the look, not the exact fit.
      </span>
    </span>
  );
}
