import { ProgramItem } from './program-item'

export type Track = {
  id: number
  name: string
  programItems: ProgramItem[]
}

export type Program = {
  tracks: Track[]
  timeSlots: string[]
}
