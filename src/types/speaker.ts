import { Social } from './common'

export type Speaker =
  | {
      id: number
      subtext: string
      name: string
      description: string
      notes?: string
      image: string
      socials?: Social[]
    }
  // TODO:LR - this should be removed
  | {
      id: number
      subtext: string
      image: string
    }
