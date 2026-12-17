import type { Lecture, Question } from './types.ts'

type LectureGroup = {
  id?: string
  title: string
  lectures: Lecture[]
}

export function groupLectures(lectures: Lecture[]): LectureGroup[] {
  const groups = new Map<string, LectureGroup>()
  for (const lecture of lectures) {
    const title = lecture.topic ?? ''
    const id = /^Раздел (\d+)\./u.exec(title)?.[1]
    const key = id ? sectionHistoryKey(id) : 'topic:' + title
    const group = groups.get(key)
    if (group) group.lectures.push(lecture)
    else groups.set(key, { id, title, lectures: [lecture] })
  }
  return [...groups.values()]
}

export function sectionHistoryKey(sectionId: string) {
  return 'section:' + sectionId
}

export function sectionQuestions(lectures: Lecture[]): Question[] {
  return lectures.flatMap(lecture => lecture.questions.map(question => ({
    ...question,
    id: lecture.id + '/' + question.id,
  })))
}
