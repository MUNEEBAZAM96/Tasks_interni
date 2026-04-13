import './ProductCard.css'

const priceFormatter = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  maximumFractionDigits: 0,
})

/**
 * @param {{ item: { id: string; title: string; image: string; price: number } }} props
 */
export function ProductCard({ item }) {
  return (
    <article className="product-card">
      <div className="product-card__image-wrap">
        <img
          className="product-card__image"
          src={item.image}
          alt={item.title}
          width={640}
          height={420}
          loading="lazy"
          decoding="async"
        />
      </div>
      <div className="product-card__body">
        <h3 className="product-card__title">{item.title}</h3>
        <p className="product-card__price">{priceFormatter.format(item.price)}</p>
      </div>
    </article>
  )
}
