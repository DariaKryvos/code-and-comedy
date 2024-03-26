import styles from './button-slider.module.scss'
import { useState } from 'react'
import { GoDot } from 'react-icons/go'
import { GoDotFill } from 'react-icons/go'
import SliderButton from '~/presentation/atoms/slider-button/slider-button.tsx'
import { PastEventImage } from '~/types/past-event-image.ts'

type Props = {
  images: PastEventImage[]
}
export default function ButtonSlider({ images }: Props) {
  const [imageIndex, setImageIndex] = useState(0)

  function navigateImage(direction: number) {
    setImageIndex(
      (index) => (index + direction + images.length) % images.length,
    )
  }

  return (
    <section aria-label="Image FlowSlider" className={styles.sliderWrapper}>
      <a href="#after-slider-controls" className={styles.skipLink}>
        Skip Image FlowSlider Controls
      </a>
      <div className={styles.sliderImageContainer}>
        <div className={styles.imageDescriptionContainer}>
          <span className={styles.imageTitle}>{images[imageIndex].header}</span>
          <span className={styles.imageDescription}>
            {images[imageIndex].year}
          </span>
        </div>
        {images.map((image, index) =>
          image.type === 'image' ? (
            <img
              style={{ translate: `${-100 * imageIndex}%` }}
              key={index}
              src={'/' + image.url}
              alt={`Image ${index + 1}: ${image.alt}`}
              className={styles.sliderImage}
              aria-label={'View Image ' + (index + 1)}
            />
          ) : (
            <iframe
              key={index}
              src={`https://www.youtube.com/embed/${image.url}`}
              title={`YouTube Video ${index + 1}`}
              className={`${styles.sliderImage} ${styles.video}`}
              aria-label={'View YouTube Video ' + (index + 1)}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          ),
        )}
      </div>

      <SliderButton
        navigateImage={() => navigateImage(-1)}
        align={'previous'}
      />
      <SliderButton navigateImage={() => navigateImage(1)} align={'next'} />

      <div className={styles.dotButtonsContainer}>
        {images.map((_, index) => (
          <button
            key={index}
            onClick={() => setImageIndex(index)}
            className={styles.sliderDotButton}
          >
            {index === imageIndex ? (
              <GoDotFill aria-hidden />
            ) : (
              <GoDot aria-hidden />
            )}
          </button>
        ))}
      </div>
      <div id="after-slider-controls"></div>
    </section>
  )
}
