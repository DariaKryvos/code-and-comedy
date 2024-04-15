import { Images, Time } from './common'
import { Speaker } from './speaker'

// TODO:LR - Merge Workshop and ProgramItem into a single type, as these share a lot of overlap
export type Workshop = {
  id: number
  images: Images
  time: Time
  title: string
  description: string
  details: string
  speakerId: Speaker['id']
  slug: string
  url: string
  location: string
  preparationSteps?: string[]
}
