import { Link } from 'react-router-dom'
import { ChevronRight } from 'lucide-react'

export default function Breadcrumbs({ items }) {
  return (
    <nav className="breadcrumbs container" aria-label="Breadcrumb">
      {items.map((item, index) => (
        <span className="breadcrumbs__item" key={item.to}>
          {index < items.length - 1
            ? <Link to={item.to}>{item.label}</Link>
            : <span aria-current="page">{item.label}</span>}
          {index < items.length - 1 && <ChevronRight size={14} aria-hidden="true" />}
        </span>
      ))}
    </nav>
  )
}
