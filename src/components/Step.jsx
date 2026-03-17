function Step({ icon, title, children }) {
  return (
    <div className="stepCard h-100">
      <div className="d-flex align-items-start gap-3">
        <div className="stepIcon" aria-hidden="true">
          {icon}
        </div>
        <div>
          <h3 className="stepTitle mb-1">{title}</h3>
          <p className="stepText mb-0">{children}</p>
        </div>
      </div>
    </div>
  );
}

export default Step;