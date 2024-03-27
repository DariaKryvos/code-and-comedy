import { ReactNode } from 'react'
import { motion } from 'framer-motion'

type Props = {
  children: ReactNode
}

const routeVariants = {
  initial: {
    opacity: 0, // Start as invisible
  },
  final: {
    opacity: 1, // Fade in to fully visible
    transition: {
      duration: 0.5, // Duration of the fade-in effect, you can adjust this value
      ease: 'easeInOut', // This eases both the entering and exiting animations
    },
  },
  exit: {
    opacity: 0, // Fade out to invisible
    transition: {
      duration: 0.5, // Duration of the fade-out effect, should ideally be the same as the fade-in for consistency
      ease: 'easeOut',
    },
  },
}

export default function RouteAnimation({ children }: Props) {
  return (
    <motion.div
      variants={routeVariants}
      initial="initial"
      animate="final"
      exit="exit" // Add this property to control how the component exits
    >
      {children}
    </motion.div>
  )
}
