import { Social } from './common'

export type Speaker = {
  id: number
  subtext?: string
  name: string
  description: string
  notes?: string
  image: string
  socials?: Social[]
}
