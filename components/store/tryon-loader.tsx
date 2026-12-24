export function TryOnLoader() {
  return (
    <div role="status">
      <p className="tryon-loader-label">Creating your try-on</p>
      <div className="tryon-loader" aria-hidden="true">
        <span className="tryon-dots" />
      </div>
    </div>
  );
}
