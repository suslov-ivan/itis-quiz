import type { Lecture } from '../model/types.ts'
import { groupLectures } from '../model/sections.ts'

const files = import.meta.glob<Lecture>('../data/*.json', { eager: true, import: 'default' })
export const lectures = Object.values(files).sort((a, b) =>
  (a.order ?? Infinity) - (b.order ?? Infinity) || a.title.localeCompare(b.title, 'ru'),
)

export const lectureGroups = groupLectures(lectures)
