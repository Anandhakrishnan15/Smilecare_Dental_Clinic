export default function SectionHeading({ eyebrow, title, text, light = false, centered = false }) {
  return (
    <div className={`section-heading${light ? ' section-heading--light' : ''}${centered ? ' section-heading--center' : ''}`}>
      {eyebrow && <span className="eyebrow">{eyebrow}</span>}
      <h2>{title}</h2>
      {text && <p>{text}</p>}
    </div>
  )
}
