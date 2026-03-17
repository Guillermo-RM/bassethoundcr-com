
function sendItemToOwner(item) {
  const phone = "50672006675";
  const message = encodeURIComponent(
    `¡Hola! Me interesa ${item.name}!!\n` +
      `Los detalles del cachorro son:\n` +
      `• Sexo: ${item.gender}\n` +
      `• Edad: ${item.age}\n` +
      `• Color: ${item.color}\n` +
      `• Descripción: ${item.description}\n\n` +
      `¿Podrías brindarme más información?`,
  );
  const url = `https://wa.me/${phone}?text=${message}`;
  window.open(url, "_blank", "noopener,noreferrer");
}
 function AvailableCard({ item }) {
  const isApartado = String(item.status || "").toLowerCase() === "apartado";
  const isDisponible = String(item.status || "").toLowerCase() === "disponible";

  return (
    <article
      className="col-12 col-md-6 col-lg-4 col-xl-3"
      itemScope
      itemType="https://schema.org/Product"
    >
      <div className="petCard h-100">
        <figure className="petMedia m-0">
          <img
            src={item.image}
            className="petImg"
            alt={item.imageAlt || `Cachorro Basset Hound ${item.name}`}
            loading="lazy"
            itemProp="image"
          />
          <span
            className={`statusPill ${isApartado ? "apartado" : "disponible"}`}
            aria-label={`Estado: ${item.status}`}
          >
            {isApartado ? "🧡 Apartado" : "💚 Disponible"}
          </span>
        </figure>

        <div className="petBody">
          <h3 className="petName mb-2" itemProp="name">
            {item.name}
          </h3>

          <div
            className="petTags mb-3"
            aria-label="Características del cachorro"
          >
            {item.gender && <span className="tagPill">🐶 {item.gender}</span>}
            {item.color && <span className="tagPill">🎨 {item.color}</span>}
            {item.age && <span className="tagPill">⏳ {item.age}</span>}
          </div>

          {item.description && (
            <p className="petDesc mb-0">
              <span className="fw-semibold">Temperamento:</span>{" "}
              {item.description}
            </p>
          )}

          {/* Schema Offer */}
          <div itemProp="offers" itemScope itemType="https://schema.org/Offer">
            <meta itemProp="priceCurrency" content="CRC" />
            <link
              itemProp="availability"
              href={
                isDisponible
                  ? "https://schema.org/InStock"
                  : "https://schema.org/PreOrder"
              }
            />
            <meta
              itemProp="itemCondition"
              content="https://schema.org/NewCondition"
            />
            <meta itemProp="eligibleRegion" content="CR" />
          </div>
        </div>

        <div className="petFooter">
          <button
            type="button"
            className="btn btnCute w-100"
            onClick={() => sendItemToOwner(item)}
            disabled={isApartado}
            aria-disabled={isApartado}
            title={
              isApartado
                ? "Este cachorro está apartado 🧡"
                : `Quiero conocer a ${item.name}`
            }
          >
            {isApartado
              ? `🧡 ${item.name} está apartado`
              : `💬 Quiero conocer a ${item.name}`}
          </button>
        </div>
      </div>
    </article>
  );
}

export default AvailableCard;