import Art from './Art.jsx'

/**
 * Image slot. By default renders bespoke on-brand generated artwork
 * (see Art.jsx) so imagery is always on-topic and loads instantly.
 * To use real EMWA photography, pass `photo` (a URL) — it is rendered
 * with the burgundy duotone treatment so it reads as one system.
 */
export default function Figure({
  seed,
  photo,
  alt = '',
  ratio = '4 / 3',
  tone = 'burgundy',
  frame = false,
  caption,
  priority = false,
  className = '',
  children,
}) {
  return (
    <figure className={`figure figure--${tone} ${frame ? 'figure--frame' : ''} ${className}`}>
      <div className="figure__media grain" style={{ aspectRatio: ratio }}>
        {photo ? (
          <>
            <img src={photo} alt={alt} loading={priority ? 'eager' : 'lazy'} decoding="async" />
            <span className="figure__duo" aria-hidden="true" />
            <span className="figure__shade" aria-hidden="true" />
          </>
        ) : (
          <Art seed={seed} tone={tone} />
        )}
        {children && <div className="figure__overlay">{children}</div>}
      </div>
      {caption && <figcaption className="figure__caption editorial">{caption}</figcaption>}
    </figure>
  )
}
