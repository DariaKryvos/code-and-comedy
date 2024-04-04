import { useEffect, useState, useRef } from 'react'
import styles from './flow-slider.module.scss'
import {
  PiPauseFill,
  PiPlayFill,
  PiArrowLeftFill,
  PiArrowRightFill,
} from 'react-icons/pi'
import { PastEventImage } from '~/types/past-event-image.ts'
import { Flex } from '@radix-ui/themes'

type Props = {
  images: PastEventImage[]
}

export default function FlowSlider({ images }: Props) {
  const [isPlaying, setIsPlaying] = useState(true)
  const [translateX, setTranslateX] = useState(0)
  const animationFrameRef = useRef(0)
  const lastFrameTimeRef = useRef(Date.now())
  const imagesWidth = images.length * 450 // Assuming each image has a width of 450px
  const translateSpeed = 0.9 // Adjust for slower or faster animation

  const animate = () => {
    const now = Date.now()
    const elapsed = now - lastFrameTimeRef.current

    if (elapsed > 15) {
      // Adjust this value to control speed. Higher = slower
      setTranslateX((current) => {
        const nextTranslate = current - translateSpeed
        return nextTranslate <= -imagesWidth ? 0 : nextTranslate
      })
      lastFrameTimeRef.current = now
    }

    if (isPlaying) {
      animationFrameRef.current = requestAnimationFrame(animate)
    }
  }

  useEffect(() => {
    if (isPlaying) {
      animationFrameRef.current = requestAnimationFrame(animate)
    }

    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current)
      }
    }
  }, [isPlaying, imagesWidth]) // Re-run effect when isPlaying or imagesWidth changes

  const togglePlay = () => {
    if (isPlaying) {
      cancelAnimationFrame(animationFrameRef.current)
    } else {
      lastFrameTimeRef.current = Date.now()
      animationFrameRef.current = requestAnimationFrame(animate)
    }
    setIsPlaying(!isPlaying)
  }

  const handleTranslateChange = (direction: 'left' | 'right') => {
    setIsPlaying(false) // Stop playing when manually controlling direction
    if (animationFrameRef.current) {
      cancelAnimationFrame(animationFrameRef.current)
    }
    setTranslateX((current) =>
      direction === 'left' ? current + 200 : current - 200,
    )
  }

  return (
    <section aria-label="Image FlowSlider" className={styles.sliderWrapper}>
      <div className={styles.sliderImageContainer}>
        <Flex
          className={`${isPlaying ? '' : styles.paused}`}
          style={{
            transform: `translateX(${translateX}px)`,
            transition: 'transform 0.9s ease-out',
          }}
        >
          {[...images, ...images.slice(0, 2)].map((image, index) =>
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
        </Flex>
      </div>
      <Flex className={styles.sliderControls}>
        <span
          onClick={() => handleTranslateChange('left')}
          className={styles.directionButton}
        >
          <PiArrowLeftFill />
        </span>
        <span onClick={togglePlay} className={styles.pausePlayButton}>
          {isPlaying ? <PiPauseFill /> : <PiPlayFill />}
        </span>
        <span
          onClick={() => handleTranslateChange('right')}
          className={styles.directionButton}
        >
          <PiArrowRightFill />
        </span>
      </Flex>
    </section>
  )
}
