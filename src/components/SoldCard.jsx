export function SoldCard({ item }) {
  return (
    <article className="soldItem" itemScope itemType="https://schema.org/Product">
      <div className="soldCard">
        <figure className="soldMedia m-0">
          <img
            src={item.image}
            className="soldImg"
            alt={item.imageAlt || `Cachorro Basset Hound ${item.name}`}
            loading="lazy"
            itemProp="image"
          />
          <span className="soldBadge" aria-label="Estado vendido">
            🏡 Ya tiene familia
          </span>
        </figure>

        <div className="soldBody text-center">
          <h3 className="soldName mb-2" itemProp="name">
            {item.name}
          </h3>

          <div className="soldTags" aria-label="Características del cachorro">
            {item.gender && <span className="tagPill">🐶 {item.gender}</span>}
            {item.color && <span className="tagPill">🎨 {item.color}</span>}
            {item.age && <span className="tagPill">⏳ {item.age}</span>}
          </div>

          <div itemProp="offers" itemScope itemType="https://schema.org/Offer">
            <link itemProp="availability" href="https://schema.org/OutOfStock" />
            <meta itemProp="itemCondition" content="https://schema.org/NewCondition" />
            <meta itemProp="eligibleRegion" content="CR" />
          </div>
        </div>
      </div>
    </article>
  );
}