import './Card.css'

/**
 * @param {{ title?: string; children: import('react').ReactNode; className?: string }} props
 */
export function Card({ title, children, className = '' }) {
  return (
    <article className={`card ${className}`.trim()}>
      {title ? <h2 className="card__title">{title}</h2> : null}
      <div className="card__body">{children}</div>
    </article>
  )
}
