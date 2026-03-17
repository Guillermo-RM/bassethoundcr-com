import TestimonialCard from "./components/TestimonialCard";
import Step from "./components/Step";
import BlogCard from "./components/BlogCard";
import Footer from "./components/Footer";
import AvailableCard from "./components/AvailableCard";
import WhatsappIcon from "./components/WhatsappIcon";
import { SoldCard } from "./components/SoldCard";

import useSheetCsv from "./hooks/useSheetCsv";
import { useState } from "react";

import basset1 from "./assets/basset-1.jpg";
import basset2 from "./assets/basset-2.jpg";
import basset3 from "./assets/basset-3.jpg";

import blog1 from "./assets/basset-4.jpg";
import blog2 from "./assets/basset-5.jpg";
import blog3 from "./assets/basset-1.jpg";
import blog4 from "./assets/basset-2.jpg";
import blog5 from "./assets/basset-3.jpg";
import blog6 from "./assets/basset-hound-1-copia.jpg";

const WA_NUMBER = "50672006675";
const WA_LINK = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(
  "Hola 🐶✨ Me gustaría información sobre los Cachorros Basset Hound disponibles en Costa Rica."
)}`;
const SHEET_CSV =
  "https://docs.google.com/spreadsheets/d/e/2PACX-1vQ8qEQlJ4fkpGRq1BQg5ve8ygkWECqyTsc5H3o1GiAxEMLZyjbWK50UXFSCdZtS81GCiqG6TQ_lPD5X/pub?gid=0&single=true&output=csv";

const blogPosts = [
  {
    title: "¿Es el Basset Hound la raza ideal para ti?",
    subtitle: "",
    text: "Su mirada tierna y temperamento tranquilo lo convierten en el compañero perfecto para familias, adultos mayores o quienes buscan un perro cariñoso, sociable y fácil de amar.",
    emoji: "💛",
    image: blog1,
    imageAlt: "",
  },
  {
    title: "Beagle vs Basset Hound: Dos encantos diferentes",
    subtitle: "",
    text: "El Beagle es energía pura; el Basset, ternura y calma. Ambos son nobles y juguetones, pero si buscás tranquilidad, carácter dulce y una conexión emocional profunda, el Basset gana por corazón.",
    emoji: "🐾",
    image: blog2,
    imageAlt: "",
  },
  {
    title: "Cómo cuidar a un cachorro Basset Hound",
    subtitle: "",
    text: "Alimentación balanceada, juegos suaves y mucho cariño: las tres claves para que tu cachorro crezca sano, feliz y con ese carácter dócil que enamora a toda la familia.",
    emoji: "🧸",
    image: blog3,
    imageAlt: "Cachorro Basset Hound con juguetes",
  },
  {
    title: "Entrenamiento y socialización del Basset Hound",
    subtitle: "",
    text: "Aunque tiene su toque terco, el Basset aprende rápido con paciencia y refuerzo positivo. Con el entrenamiento adecuado, se convierte en un perro obediente, sociable y muy cariñoso.",
    emoji: "🎓",
    image: blog4,
    imageAlt: "",
  },
  {
    title: "Los cuidados esenciales del Basset Hound",
    subtitle: "",
    text: "Cepillado semanal, limpieza de orejas y caminatas diarias. Pequeños hábitos que garantizan un pelaje brillante, buena salud y un perro feliz que llenará tu hogar de ternura.",
    emoji: "🛁",
    image: blog5,
    imageAlt: "Basset Hound descansando en casa",
  },
  {
    title: "Historia y carácter del Basset Hound",
    subtitle: "",
    text: "Originario de Francia, criado para rastrear con precisión y calma. Hoy, esa nobleza se traduce en un compañero fiel, tierno y profundamente leal. Su herencia sabuesa vive en cada mirada.",
    emoji: "🌿",
    image: blog6,
    imageAlt: "Basset Hound en un entorno natural",
  },
];

const testimonials = [
  {
    name: "Erick Ayala",
    place: "El Salvador",
    quote:
      "Soy de El Salvador y deseaba una perrita Basset Hound, pero en mi país no era posible. Encontré en IG un sitio en Costa Rica con raza pura. Desde el inicio fueron muy amables, me guiaron con los papeles y vacunas, y siempre me enviaban fotos y videos de la perrita que escogí. Viajé a Costa Rica para traerla y todo salió excelente. Hoy mi perrita está feliz, grande, saludable y pronto cumplirá 2 años. Los recomiendo por su atención y la calidad de la raza.",
    url: basset1,
  },
  {
    name: "Carlos Ramírez",
    place: "Heredia, Costa Rica",
    quote:
      "Profesionales y muy atentos. Nos entregaron a Rocky con todas sus vacunas y un manual de cuidado. ¡Se nota su compromiso!",
    url: basset2,
  },
  {
    name: "Karen Castro",
    place: "Alajuela, Costa Rica",
    quote:
      "El cachorrito fue la mejor decisión. Es cariñosa, saludable y bien socializada y el trato fue espectacular. Los recomiendo demasiado",
    url: basset3,
  },
];
export default function App() {
  const {
    items: pets,
    loading: loadingPets,
    error: petsErrorObj,
  } = useSheetCsv(SHEET_CSV);

  const petsError = petsErrorObj ? petsErrorObj.message || "Error" : "";

  const [showOnlyDisponible, setShowOnlyDisponible] = useState(false);

  const visiblePets = pets.filter((p) => {
    const st = String(p.status).toLowerCase();
    const allowed = st === "disponible" || st === "apartado";
    if (!allowed) return false;
    if (showOnlyDisponible) return st === "disponible";
    return true;
  });

  const soldPets = pets.filter(
    (p) => String(p.status).toLowerCase() === "vendido",
  );

  function scrollSold(direction) {
    const el = document.getElementById("soldScroller");
    if (!el) return;
    const step = Math.max(280, Math.floor(el.clientWidth * 0.8));
    el.scrollBy({ left: direction * step, behavior: "smooth" });
  }

  return (
    <div className="page">
      {/* NAV */}
      <header className="topNav sticky-top">
        <div className="container py-3 d-flex align-items-center justify-content-between gap-3">
          <a
            className="brand d-flex align-items-center gap-2 text-decoration-none"
            href="#top"
          >
            <span className="brandMark" aria-hidden="true">
              🐾
            </span>
            <span className="brandName">Cachorros Petchochos</span>
          </a>

          <nav className="d-none d-md-flex align-items-center gap-3">
            <a className="navLink" href="#about">
              Sobre nosotros
            </a>
            <a className="navLink" href="#disponibles">
              Disponibles
            </a>
            <a className="navLink" href="#como">
              Cómo funciona
            </a>
            <a className="navLink" href="#blog">
              Blog
            </a>
            <a className="navLink" href="#contacto">
              Contacto
            </a>
          </nav>

          <div className="d-flex align-items-center gap-2">
            <a
              className="btn btnCute d-none d-sm-inline-flex"
              href={WA_LINK}
              target="_blank"
              rel="noreferrer"
            >
              💬 WhatsApp
            </a>
            <a className="btn btnCuteOutline d-inline-flex" href="#disponibles">
              🐶 Ver cachorros
            </a>
          </div>
        </div>
      </header>
      {/* HERO */}
      <section id="top" className="hero">
        <div className="heroBg" aria-hidden="true" />
        <div className="container position-relative py-5">
          <div className="row align-items-center g-4 py-4 py-lg-5">
            <div className="col-12 col-lg-6">
              <span className="chip mb-3 d-inline-flex">
                ✨ Crianza responsable • Costa Rica 🇨🇷
              </span>
              <h1 className="displayTitle">
                Cachorros <span className="accent">Basset Hound</span>
              </h1>
              <p className="leadText mt-3 mb-4">
                Ternura de orejitas largas 💖🩵 Criados en entorno familiar, con
                cuidados completos y acompañamiento para una integración feliz
                en tu hogar.
              </p>

              <div className="d-flex flex-column flex-sm-row gap-2">
                <a
                  className="btn btnCute btn-lg"
                  href={WA_LINK}
                  target="_blank"
                  rel="noreferrer"
                >
                  🟢 Hablar por WhatsApp
                </a>
                <a className="btn btnCuteOutline btn-lg" href="#about">
                  🐾 Conocer más
                </a>
              </div>

              <div className="heroBadges mt-4">
                <span className="miniBadge">💉 Vacunados</span>
                <span className="miniBadge">🐛 Desparasitados</span>
                <span className="miniBadge">🔖 Con chip</span>
                <span className="miniBadge">🏠 Entrenamiento higiénico</span>
              </div>
            </div>

            <div className="col-12 col-lg-6">
              <div className="heroCard">
                <div className="heroCardInner">
                  <div className="heroIllustration" aria-hidden="true">

                  </div>

                  <div className="mt-3">
                    <h2 className="cardTitle mb-2">
                      Un compañero para toda la vida 💞
                    </h2>
                    <p className="mb-0 muted">
                      Coordinemos una visita o videollamada para que conozcás a
                      tu futuro mejor amigo.
                    </p>
                  </div>

                  <div className="d-flex flex-wrap gap-2 mt-3">
                    <a className="btn btnCute" href="#disponibles">
                      🐶 Ver disponibles
                    </a>
                    <a
                      className="btn btnCuteOutline"
                      href={WA_LINK}
                      target="_blank"
                      rel="noreferrer"
                    >
                      📞 Consultar
                    </a>
                  </div>
                </div>
              </div>
              <p className="small muted mt-3 mb-0">
                🧡 Atención cálida y transparente. Te acompañamos en cada paso.
              </p>
            </div>
          </div>
        </div>
      </section>
      {/* AVAILABLE PETS */}
      <section className="section" id="about">
        <div className="container py-5">
          <div className="row g-4 align-items-start">
            <div className="col-12 col-lg-6">
              <h2 className="sectionTitle">Sobre nosotros 🏡🐾</h2>
              <p className="mb-3">
                 Cada historia comienza con una cola moviéndose y un corazón
                dispuesto a dar y recibir <strong>amor incondicional</strong>{" "}
                💕.
              </p>

              <p className="mb-3">
                Desde el año <strong>2020</strong>, nos dedicamos con amor y
                compromiso a la crianza responsable de cachorros{" "}
                <em className="fw-semibold">Basset Hound</em>.
              </p>

              <p className="mb-3">
                Somos una familia que ama profundamente a los perros y nos
                esforzamos por entregar cachorros sanos y bien cuidados a
                hogares que los llenen de amor.
              </p>

              <p className="mb-4">
                <strong>Nuestros perritos no crecen en jaulas</strong>, sino en
                un entorno familiar dentro de casa, donde tienen libertad para
                jugar, socializar y recibir cariño diario.{" "}
                <strong>
                  Creemos que este ambiente hace una gran diferencia
                </strong>{" "}
                en su comportamiento y bienestar.
              </p>

              <a className="btn btnCute w-100" href="#disponibles">
                Quiero a mi compañerito 🐶
              </a>
            </div>

            <div className="col-12 col-lg-6">
              <div className="gridCards">
                <div className="infoCard">
                  <div className="infoIcon" aria-hidden="true">
                    🌼
                  </div>
                  <h3 className="cardTitle mb-1">Entorno familiar</h3>
                  <p className="mb-0 muted">
                    Crecen con cariño, contacto humano y socialización diaria.
                  </p>
                </div>

                <div className="infoCard">
                  <div className="infoIcon" aria-hidden="true">
                    🩺
                  </div>
                  <h3 className="cardTitle mb-1">Salud y control</h3>
                  <p className="mb-0 muted">
                    Vacunas, desparasitación y chip listos para su nueva etapa.
                  </p>
                </div>

                <div className="infoCard">
                  <div className="infoIcon" aria-hidden="true">
                    🧼
                  </div>
                  <h3 className="cardTitle mb-1">Higiene en casa</h3>
                  <p className="mb-0 muted">
                    Entrenamiento higiénico para una adaptación más fácil.
                  </p>
                </div>

                <div className="infoCard">
                  <div className="infoIcon" aria-hidden="true">
                    🤝
                  </div>
                  <h3 className="cardTitle mb-1">Acompañamiento</h3>
                  <p className="mb-0 muted">
                    Te guiamos antes y después de la entrega para que todo salga
                    bien.
                  </p>
                </div>
              </div>

              <div className="softCard mt-4">
                <div className="d-flex flex-column flex-sm-row align-items-start align-items-sm-center justify-content-between gap-3">
                  <div>
                    <div className="fw-semibold">
                      ¿Listo para conocerlos? 
                    </div>
                    <div className="small muted">
                      Escribinos y coordinamos visita o videollamada.
                    </div>
                  </div>
                  <a
                    className="btn btnCute"
                    href={WA_LINK}
                    target="_blank"
                    rel="noreferrer"
                  >
                    💬 WhatsApp
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* DISPONIBLES */}
      <section id="disponibles" className="section alt">
        <div className="container py-5">
          <div className="d-flex flex-column flex-md-row align-items-start align-items-md-end justify-content-between gap-2">
            <div>
              <h2 className="sectionTitle">
                🐾 Cachorros Basset Hound disponibles en Costa Rica ❤️
              </h2>
              <p className="muted mt-2 mb-0">
                Criados en entorno familiar, con vacunas, desparasitación, chip
                y entrenamiento higiénico. Elegí tu compañero Basset Hound y
                coordinemos una visita.
              </p>
            </div>

            <div className="d-flex flex-wrap gap-2 mt-2 mt-md-0">
              <button
                type="button"
                className={`btn ${showOnlyDisponible ? "btnCute" : "btnCuteOutline"}`}
                onClick={() => setShowOnlyDisponible((v) => !v)}
                aria-pressed={showOnlyDisponible}
              >
                {showOnlyDisponible
                  ? "💚 Mostrando solo disponibles"
                  : "🔎 Filtrar solo disponibles"}
              </button>
              <a
                className="btn btnCuteOutline"
                href={WA_LINK}
                target="_blank"
                rel="noreferrer"
              >
                💬 Consultar por WhatsApp
              </a>
            </div>
          </div>

          {/* Estados */}
          {loadingPets && (
            <div
              className="placeholderArea mt-4"
              aria-label="Cargando cachorros"
            >
              <div className="placeholderInner">
                <div className="placeholderEmoji" aria-hidden="true">
                  🐾
                </div>
                <div className="fw-semibold">Cargando cachorritos...</div>
                <div className="small muted">Un momentito ✨</div>
              </div>
            </div>
          )}

          {!loadingPets && petsError && (
            <div
              className="placeholderArea mt-4"
              aria-label="Error al cargar cachorros"
            >
              <div className="placeholderInner">
                <div className="placeholderEmoji" aria-hidden="true">
                  ⚠️
                </div>
                <div className="fw-semibold">No pudimos cargar la lista</div>
                <div className="small muted">{petsError}</div>
                <div className="mt-3 d-flex justify-content-center">
                  <a
                    className="btn btnCute"
                    href={WA_LINK}
                    target="_blank"
                    rel="noreferrer"
                  >
                    💬 Escribirme por WhatsApp
                  </a>
                </div>
              </div>
            </div>
          )}

          {!loadingPets && !petsError && visiblePets.length === 0 && (
            <div
              className="placeholderArea mt-4"
              aria-label="Sin cachorros para mostrar"
            >
              <div className="placeholderInner">

                <div className="fw-semibold">
                  Por ahora no hay cachorros para mostrar
                </div>
                <div className="small muted">
                  Escribinos y te avisamos cuando haya nuevos 🐾
                </div>
                <div className="mt-3 d-flex justify-content-center">
                  <a
                    className="btn btnCute"
                    href={WA_LINK}
                    target="_blank"
                    rel="noreferrer"
                  >
                    🟢 Avisarme por WhatsApp
                  </a>
                </div>
              </div>
            </div>
          )}

          {!loadingPets && !petsError && visiblePets.length > 0 && (
            <div className="d-flex flex-wrap justify-content-center align-items-center gap-3 mt-4">
              {visiblePets.map((item) => (
                <AvailableCard key={item.id} item={item} />
              ))}
            </div>
          )}
        </div>
      </section>
      ;{/* YA TIENE FAMILIA */}
      <section className="section">
        <div className="container py-5">
          <div className="d-flex flex-column flex-md-row align-items-start align-items-md-end justify-content-between gap-2">
            <div>
              <h2 className="sectionTitle">
                Cachorritos que ya tiene familia 🏡💖
              </h2>
              <p className="muted mt-2 mb-0">
                Algunos peluditos que ya fueron a su hogar. 🐾✨
              </p>
            </div>
          </div>

          {loadingPets && (
            <div
              className="placeholderArea mt-4"
              aria-label="Cargando cachorros vendidos"
            >
              <div className="placeholderInner">

                <div className="fw-semibold">Cargando recuerdos bonitos...</div>
                <div className="small muted">Un momentito 💖</div>
              </div>
            </div>
          )}

          {!loadingPets && petsError && (
            <div
              className="placeholderArea mt-4"
              aria-label="Error al cargar cachorros vendidos"
            >
              <div className="placeholderInner">
                <div className="placeholderEmoji" aria-hidden="true">
                  ⚠️
                </div>
                <div className="fw-semibold">
                  No pudimos cargar esta sección
                </div>
                <div className="small muted">{petsError}</div>
              </div>
            </div>
          )}

          {!loadingPets && !petsError && soldPets.length === 0 && (
            <div
              className="placeholderArea mt-4"
              aria-label="Sin cachorros vendidos para mostrar"
            >
              <div className="placeholderInner">
                <div className="placeholderEmoji" aria-hidden="true">
                  🏡
                </div>
                <div className="fw-semibold">
                  Aún no tenemos historiales para mostrar
                </div>
                <div className="small muted">
                  Pronto añadiremos más recuerdos 🐾
                </div>
              </div>
            </div>
          )}

          {!loadingPets && !petsError && soldPets.length > 0 && (
            <>
              <div
                id="soldScroller"
                className="soldScroller mt-4"
                role="region"
                aria-label="Carrusel de cachorros vendidos"
              >
                {soldPets.map((item) => (
                  <SoldCard key={item.id || item.name} item={item} />
                ))}
              </div>

              <p className="m-0 p-0 text-center mt-3">
                <span className="hintArrows">‹‹</span> Deslizá para verlos{" "}
                <span className="hintArrows">››</span>
              </p>
            </>
          )}

          <div className="d-flex justify-content-between w-100 mt-3">
            <button
              type="button"
              className="btn btnCuteOutline"
              onClick={() => scrollSold(-1)}
              aria-label="Ver anteriores"
            >
              ‹‹
            </button>

            <button
              type="button"
              className="btn btnCuteOutline"
              onClick={() => scrollSold(1)}
              aria-label="Ver siguientes"
            >
              ››
            </button>
          </div>
        </div>
      </section>
      ;{/* COMO */}
      <section id="como" className="section alt">
        <div className="container py-5">
          <div className="d-flex flex-column flex-md-row align-items-start align-items-md-end justify-content-between gap-2">
            <div>
              <h2 className="sectionTitle">
                ¿Cómo conseguir tu cachorro Basset Hound? 🐾
              </h2>
              <p className="muted mb-0">
                Un proceso claro, cariñoso y sin presión. 🫶
              </p>
            </div>
            <a className="btn btnCuteOutline" href="#disponibles">
              🐶 Ver los cachorros
            </a>
          </div>

          <div
            className="row g-3 mt-3"
            aria-label="Proceso para conseguir tu Basset Hound"
          >
            <div className="col-12 col-md-6 col-lg-3">
              <Step icon="🔎" title="Elegí tu compañero">
                Mirá los{" "}
                <a className="textLink" href="#disponibles">
                  cachorros disponibles
                </a>{" "}
                y seleccioná el que te enamore.
              </Step>
            </div>
            <div className="col-12 col-md-6 col-lg-3">
              <Step icon="📞" title="Hablá con nosotros">
                Coordinamos videollamada o visita para conocerse sin compromiso.
              </Step>
            </div>
            <div className="col-12 col-md-6 col-lg-3">
              <Step icon="🧪" title="Documentos y salud">
                Te entregamos carnet de vacunas, desparasitación y chip de
                identificación.
              </Step>
            </div>
            <div className="col-12 col-md-6 col-lg-3">
              <Step icon="🏠" title="Integración al hogar">
                Entrega segura y guía de adaptación para sus primeros días.
              </Step>
            </div>
          </div>

          <div className="text-center mt-4">
            <a className="btn btnCute btn-lg" href="#disponibles">
              🐶 Ver los cachorros
            </a>
          </div>
        </div>
      </section>
      {/* BLOG */}
      <section id="blog" className="section">
        <div className="container py-5">
          <div className="d-flex flex-column flex-md-row align-items-start align-items-md-end justify-content-between gap-2">
            <div>
              <h2 className="sectionTitle">Blog 📰</h2>

            </div>
            <span className="chip">💡 Tips • Cuidado • Comparativas</span>
          </div>

          <div className="row g-3 mt-3">
            {blogPosts.map((post) => (
              <div key={post.title} className="col-12 col-md-6 col-lg-4">
                <BlogCard post={post} />
              </div>
            ))}
          </div>
        </div>
      </section>
      {/* TESTIMONIOS */}
      <section className="section alt">
        <div className="container py-5">
          <div className="d-flex flex-column flex-md-row align-items-start align-items-md-end justify-content-between gap-2">
            <div>
              <h2 className="sectionTitle">
                Historias de familias felices 💖🐾
              </h2>
              <p className="muted mb-0">
                Experiencias reales de quienes ya viven la ternura Basset.
              </p>
            </div>
            <a
              className="btn btnCuteOutline"
              href={WA_LINK}
              target="_blank"
              rel="noreferrer"
            >
              💬 Quiero información
            </a>
          </div>

          <div className="row g-3 mt-3">
            {testimonials.map((t) => (
              <div key={t.name} className="col-12 col-lg-4">
                <TestimonialCard t={t} />
              </div>
            ))}
          </div>
        </div>
      </section>
      <Footer WA_LINK={WA_LINK} />
      <WhatsappIcon />
    </div>
  );
}
