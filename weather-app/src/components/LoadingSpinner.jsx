function LoadingSpinner({ label }) {
  return (
    <div className="spinner-wrapper">
      <div className="spinner" aria-hidden="true" />
      {label && <span className="spinner-label">{label}</span>}
    </div>
  )
}

export default LoadingSpinner

