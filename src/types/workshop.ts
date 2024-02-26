import { Images, Time } from './common'
import { Speaker } from './speaker'

export type Workshop = {
  id: number
  images: Images
  time: Time
  title: string
  description: string
  speakerId: Pick<Speaker, 'id'>
  slug: string
  url: string
  preparationSteps: string[]
}
