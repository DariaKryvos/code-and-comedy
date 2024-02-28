import { Social } from './common'

export type Speaker = {
  id: number
  name: string
  description: string
  image: string
  socials?: Social[]
}
