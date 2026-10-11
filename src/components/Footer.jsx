export default function Footer({ WA_LINK }) {
  return (
    <footer id="contacto" className="footer">
      <div className="container py-5">
        <div className="row g-4">
          <div className="col-12 col-lg-4">
            <div className="d-flex align-items-center gap-2 mb-2">
              <span className="brandMark" aria-hidden="true">
                🐾
              </span>
              <div className="brandName">Cachorros Petchochos</div>
            </div>
            <p className="muted mb-3">
              Desde 2020 criamos con amor, cuidado y responsabilidad, formando
              compañeros fieles para toda la vida.
            </p>
            <div className="d-flex flex-wrap gap-2">
              <span className="miniBadge">📍 Alajuela, Costa Rica</span>
              <a
                className="miniBadge linkBadge"
                href={WA_LINK}
                target="_blank"
                rel="noreferrer"
              >
                📞 +506 7200 6675
              </a>
            </div>
          </div>

          <div className="col-6 col-lg-3">
            <div className="footerTitle">Enlaces 🔗</div>
            <ul className="footerLinks">
              <li>
                <a href="#about">Sobre nosotros</a>
              </li>
              <li>
                <a href="#disponibles">Cachorros disponibles</a>
              </li>
              <li>
                <a href="#como">Cómo funciona</a>
              </li>
              <li>
                <a href="#blog">Blog</a>
              </li>
              <li>
                <a href="#contacto">Contacto</a>
              </li>
            </ul>
          </div>

          <div className="col-6 col-lg-2">
            <div className="footerTitle">Seguinos 📣</div>
            <ul className="footerLinks">
              <li>
                <a
                  href="https://www.instagram.com/cachorrospetchochos?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw=="
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  📷 Instagram
                </a>
              </li>
              <li>
                <a
                  href="https://www.facebook.com/petchochos.chinchilla?rdid=whckwJrouQHQHNO6&share_url=https%3A%2F%2Fwww.facebook.com%2Fshare%2F18X2F6kCgo%2F#"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  👍 Facebook
                </a>
              </li>
              <li>
                <a
                  href="https://www.tiktok.com/@cachorros_petchochos?is_from_webapp=1&sender_device=pc"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  🎥 TikTok
                </a>
              </li>
            </ul>
          </div>

          <div className="col-12 col-lg-3">
            <div className="footerTitle">Contacto rápido 💬</div>
            <div className="softCard footerCta">
              <div className="fw-semibold">¿Querés coordinar visita?</div>
              <div className="small muted mb-3">
                Te respondemos por WhatsApp.
              </div>
              <a
                className="btn btnCute w-100"
                href={WA_LINK}
                target="_blank"
                rel="noreferrer"
              >
                🟢 Escribir ahora
              </a>
            </div>
          </div>
        </div>

        <div className="divider my-4" />
        <div className="d-flex flex-column flex-md-row justify-content-between gap-2 small muted">
          <span>© {new Date().getFullYear()} Cachorros Petchochos</span>
          <span>
            Desarrollado por{" "}
            <a
              className="footerCreditLink"
              href="https://www.guimiumtech.com/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Guimium Tech
            </a>
          </span>
        </div>
      </div>
    </footer>
  );
}
