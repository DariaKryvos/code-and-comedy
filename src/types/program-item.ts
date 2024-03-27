import { Images, Time } from './common'
import { Speaker } from './speaker'

// TODO:LR - Merge Workshop and ProgramItem into a single type, as these share a lot of overlap
export type ProgramItem = {
  title: string
  type: string
  location: string
  time: Time
  images: Images
  url?: string
  slug?: string
  description?: string
  details?: string
  speakerId?: Speaker['id']
}
