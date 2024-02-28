import { Images, Time } from './common'
import { Speaker } from './speaker'

export type ProgramItem = {
  title: string
  type: string
  location: string
  time: Time
  image: Images
  url: string
  slug?: string
  description?: string
  speakerId?: Speaker['id']
}
