export const homePath = '/'
export const examPath = '/exam/'
export const statisticsPath = '/statistics/'
export const lectureRoute = '/lectures/:lectureId'
export const sectionRoute = '/sections/:sectionId'

export function lecturePath(lectureId: string) {
  return '/lectures/' + encodeURIComponent(lectureId) + '/'
}

export function sectionPath(sectionId: string) {
  return '/sections/' + encodeURIComponent(sectionId) + '/'
}
