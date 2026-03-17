function TestimonialCard({ t }) {
  return (
    <div className="softCard h-100">
      <div className="d-flex align-items-center justify-content-between mb-3">
        <div className="d-flex align-items-center gap-2">
          <div className="avatar avatar-img">
            <img
              src={t.url}
              alt={`Basset Hound de ${t.name}`}
              loading="lazy"
            />
          </div>

          <div>
            <div className="fw-semibold">{t.name}</div>
            <div className="small muted">{t.place}</div>
          </div>
        </div>

        <span className="chip">💖 Familia feliz</span>
      </div>

      <p className="mb-0">“{t.quote}”</p>
    </div>
  );
}

export default TestimonialCard;