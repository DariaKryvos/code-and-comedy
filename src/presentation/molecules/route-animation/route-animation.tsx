import { ReactNode } from 'react'
import { motion } from 'framer-motion'

type Props = {
  children: ReactNode
}

const routeVariants = {
  initial: {
    opacity: 0,
  },
  final: {
    opacity: 1,
    transition: {
      duration: 0.7,
      ease: 'easeInOut',
    },
  },
}

export default function RouteAnimation({ children }: Props) {
  return (
    <motion.div variants={routeVariants} initial="initial" animate="final">
      {children}
    </motion.div>
  )
}
