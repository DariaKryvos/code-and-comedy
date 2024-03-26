import styles from './slider-button.module.scss'
import { SlArrowLeft, SlArrowRight } from 'react-icons/sl'

const previous = 'previous'

type Props = {
  navigateImage: (direction: number) => void
  align: 'previous' | 'next'
}

export default function SliderButton(props: Props) {
  const { navigateImage, align } = props

  return (
    <button
      onClick={() => navigateImage(-1)}
      className={`${styles.sliderArrowButton} ${align === previous ? styles.left : styles.right}`}
      aria-label={`View ${align === previous ? 'Previous' : 'Next'} Image`}
    >
      {align === previous ? (
        <SlArrowLeft aria-hidden />
      ) : (
        <SlArrowRight aria-hidden />
      )}
    </button>
  )
}
