import { AnimatePresence } from 'framer-motion'
import { ReactNode } from 'react'

type Props = {
  children: ReactNode
}

export default function LocationProvider({ children }: Props) {
  return <AnimatePresence>{children}</AnimatePresence>
}
