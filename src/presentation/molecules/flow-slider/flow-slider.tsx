import { useState } from 'react'
import styles from './flow-slider.module.scss'
import { PiPauseFill, PiPlayFill } from 'react-icons/pi'
import { PastEventImage } from '~/types/past-event-image.ts'

type Props = {
  images: PastEventImage[]
}

export default function FlowSlider({ images }: Props) {
  const [isPlaying, setIsPlaying] = useState(true)

  const togglePlay = () => {
    setIsPlaying(!isPlaying)
  }

  return (
    <section aria-label="Image FlowSlider" className={styles.sliderWrapper}>
      <a href="#after-slider-controls" className={styles.skipLink}>
        Skip Image FlowSlider Controls
      </a>
      <div className={styles.sliderImageContainer}>
        <div
          className={`${styles.sliderImagesRow} ${isPlaying ? '' : styles.paused}`}
        >
          {images.map((image, index) =>
            image.type === 'image' ? (
              <img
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
      </div>
      <span onClick={togglePlay} className={styles.controlButton}>
        {isPlaying ? <PiPauseFill /> : <PiPlayFill />}
      </span>
      <div id="after-slider-controls"></div>
    </section>
  )
}
