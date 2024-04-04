import partners from '~/data/partners.json'
import speakers from '~/data/speakers.json'
import program from '~/data/program.json'
import workshops from '~/data/workshops.json'
import talks from '~/data/talks.json'
import eventImages from '~/data/past-event-images.json'

import { Partner } from '~/types/partner'
import { Program } from '~/types/program'
import { Speaker } from '~/types/speaker'
import { Workshop } from '~/types/workshop'
import { PastEventImage } from '~/types/past-event-image.ts'
import { Talk } from '~/types/talk.ts'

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

export const getTalks = (): Talk[] => {
  if (!isValidArray<Talk>(talks)) throw new Error('Invalid data format')

  return talks
}

export const getTalksById = (id: number) => talks.find((talk) => talk.id === id)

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

export const getPastEventImages = (): PastEventImage[] => {
  if (!isValidArray(eventImages)) throw new Error('Invalid data format')

  return eventImages
}
