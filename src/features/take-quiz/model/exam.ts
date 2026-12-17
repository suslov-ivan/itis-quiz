import type { Lecture, Question } from '#entities/lecture'
import { shuffle } from '#shared/lib/shuffle'

export const examHistoryKey = 'exam:itis'
export const examRules = { questions: 60, maxScore: 100, passScore: 40 }

function examLectures(lectures: Lecture[]) {
  return lectures.filter(lecture => !lecture.demo)
}

export function canBuildExam(lectures: Lecture[]) {
  const included = examLectures(lectures)
  return included.length > 0 && included.length <= examRules.questions &&
    included.every(lecture => lecture.questions.length > 0) &&
    included.reduce((total, lecture) => total + lecture.questions.length, 0) >= examRules.questions
}

export function buildExam(lectures: Lecture[]): Question[] {
  if (!canBuildExam(lectures)) return []

  const banks = shuffle(examLectures(lectures)).map(lecture =>
    shuffle(lecture.questions).map(question => ({ ...question, id: lecture.id + '/' + question.id })),
  )

  const selection: Question[] = []
  for (let round = 0; selection.length < examRules.questions; round++) {
    for (const bank of banks) {
      if (bank[round]) selection.push(bank[round])
      if (selection.length === examRules.questions) break
    }
  }

  return shuffle(selection)
}

export function examGrade(correct: number) {
  return {
    points: correct * examRules.maxScore / examRules.questions,
    passed: correct * examRules.maxScore >= examRules.passScore * examRules.questions,
  }
}
