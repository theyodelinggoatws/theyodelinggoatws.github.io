import { useState, useRef, useEffect } from 'react'
import { ArrowRight } from 'lucide-react'
import Lightbox from './Lightbox'
import { Link } from 'react-router-dom'
import img1 from '../assets/images/gallery1.webp'
import img2 from '../assets/images/gallery2.webp'
import img3 from '../assets/images/gallery3.webp'
import img4 from '../assets/images/gallery4.webp'
import img5 from '../assets/images/gallery5.webp'
import img6 from '../assets/images/gallery6.webp'
import img7 from '../assets/images/gallery7.webp'
import { useScrollAnimation } from '../hooks/useScrollAnimation'

function Gallery() {
  const [selectedImage, setSelectedImage] = useState(null)
  const [titleRef, isTitleVisible] = useScrollAnimation({ threshold: 0.1 })
  const imageRefs = useRef([])

  const images = [
    img7,
    img1,
    img2,
    img3,
    img4,
    img5,
    img6,
  ]

  const [visibleImages, setVisibleImages] = useState(new Set())

  useEffect(() => {
    const observers = imageRefs.current.map((ref, index) => {
      if (!ref) return null
      
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setVisibleImages(prev => new Set([...prev, index]))
            observer.disconnect()
          }
        },
        { threshold: 0.1 }
      )
      
      observer.observe(ref)
      return observer
    })

    return () => {
      observers.forEach(observer => observer?.disconnect())
    }
  }, [])

  const openLightbox = (image) => {
    setSelectedImage(image)
  }

  const closeLightbox = () => {
    setSelectedImage(null)
  }

  return (
    <section className="py-20 px-4 bg-plum-100 relative rustic-overlay">
      <div className="max-w-7xl mx-auto">
        <h2 
          ref={titleRef}
          className={`text-4xl md:text-5xl font-display font-bold text-center mb-12 text-rustic-200 transition-all duration-800 ${isTitleVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
        >
          Gallery
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {images.slice(0, 6).map((image, index) => (
            <button
              type="button"
              key={index}
              ref={el => imageRefs.current[index] = el}
              aria-label={`View venue photo ${index + 1} full size`}
              className={`block w-full relative aspect-square overflow-hidden rounded-xl cursor-pointer group shadow-lg border-2 border-rustic-200/50 hover:border-terracotta-300/50 transition-all duration-800 ${visibleImages.has(index) ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
              style={{ transitionDelay: `${index * 0.1}s` }}
              onClick={() => openLightbox(image)}
            >
              <img
                src={image}
                alt={`Venue photo ${index + 1}`}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-rustic-900/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="absolute bottom-0 left-0 right-0 p-4 transform translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                <div className="text-white text-sm font-serif">View Full Size</div>
              </div>
            </button>
          ))}
        </div>
        <div className="text-center">
          <Link
            to="/gallery"
            className="inline-flex items-center gap-2 bg-burnt-10 text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-terracotta-700 transition-all transform hover:scale-105 shadow-lg hover:shadow-xl border-2 border-terracotta-500/50"
          >
            View Full Gallery
            <ArrowRight size={20} />
          </Link>
        </div>
      </div>

      <Lightbox src={selectedImage} alt="Venue photo, full size" onClose={closeLightbox} />
    </section>
  )
}

export default Gallery

