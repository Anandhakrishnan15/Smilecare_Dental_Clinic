import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'
import { images } from '../../data/images'

export default function ClinicGallery({ aboutPage = false }) {
  return (
    <section className={`clinic-gallery section-pad${aboutPage ? ' clinic-gallery--about' : ''}`}>
      <div className="container">
        <Reveal className="clinic-gallery__heading">
          <div>
            <span className="eyebrow">A FEEL FOR THE EXPERIENCE</span>
            <SectionHeading title={aboutPage ? 'A welcoming place to begin.' : 'Care should feel welcoming.'} text="Illustrative photography for now. We’ll replace these images with approved Smilecare clinic photographs." />
          </div>
          <Link className="text-link" to="/contact-us">Plan a visit <ArrowUpRight size={15} /></Link>
        </Reveal>
        <div className="clinic-gallery__grid">
          {images.gallery.map((image, index) => (
            <Reveal className={`clinic-gallery__item clinic-gallery__item--${index + 1}`} delay={index * 0.06} key={image.src}>
              <img src={image.src} alt={image.alt} loading="lazy" />
              <span>ILLUSTRATIVE IMAGE · 0{index + 1}</span>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
