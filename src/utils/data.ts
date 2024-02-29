import programItems from '../data/program.json'
import speakers from '../data/speakers.json'
import workshops from '../data/workshops.json'
import { ProgramItem } from '../types/program-item'
import { Speaker } from '../types/speaker'
import { Workshop } from '../types/workshop'

const isValidArray = <T>(data: unknown): data is T[] =>
  Array.isArray(data) && data.length > 0

export const getProgram = (): ProgramItem[] => {
  if (!isValidArray<ProgramItem>(programItems))
    throw new Error('Invalid data format')

  return programItems
}

export const getWorkshops = (): Workshop[] => {
  if (!isValidArray<Workshop>(workshops)) throw new Error('Invalid data format')

  return workshops
}

export const getWorkshopById = (id: number) =>
  workshops.find((workshop) => workshop.id === id)

export const getSpeakers = (): Speaker[] => {
  if (!isValidArray<Speaker>(speakers)) throw new Error('Invalid data format')

  return speakers
}

export const getSpeakerById = (id: number) =>
  speakers.find((speaker) => speaker.id === id)
