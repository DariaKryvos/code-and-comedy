import partners from '~/data/partners.json'
import speakers from '~/data/speakers.json'
// TODO:LR - rename to program
import program from '~/data/program.json'
import workshops from '~/data/workshops.json'

import { Partner } from '~/types/partner'
import { Program } from '~/types/program'
import { Speaker } from '~/types/speaker'
import { Workshop } from '~/types/workshop'

const isValidArray = <T>(data: unknown): data is T[] =>
  Array.isArray(data) && data.length > 0

// TODO:LR - create a generic object validator
export const getFullProgram = (): Program => program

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

export const getPartners = (): Partner[] => {
  if (!isValidArray<Partner>(partners)) throw new Error('Invalid data format')

  return partners
}
