import assert from 'node:assert/strict'
import { test } from 'node:test'
import { legacyDestination } from '../src/app/legacy-location.ts'

const origin = 'https://example.test'

test('legacy links migrate under both root and repository base paths', () => {
  assert.equal(legacyDestination(new URL(origin + '/#/exam'), '/'), origin + '/exam/')
  assert.equal(legacyDestination(new URL(origin + '/itis-quiz/#/statistics/'), '/itis-quiz/'),
    origin + '/itis-quiz/statistics/')
  assert.equal(legacyDestination(new URL(origin + '/itis-quiz?lang=en#/lectures/lecture-2'), '/itis-quiz/'),
    origin + '/itis-quiz/lectures/lecture-2/?lang=en')
  assert.equal(legacyDestination(new URL(origin + '/itis-quiz/#/exam?item=1'), '/itis-quiz/'),
    origin + '/itis-quiz/exam/?item=1')
  assert.equal(legacyDestination(new URL(origin + '/itis-quiz/#/'), '/itis-quiz/'), origin + '/itis-quiz/')
})

test('ordinary anchors and legacy paths outside the application are ignored', () => {
  for (const path of [
    '/itis-quiz/#review', '/itis-quiz/exam/#/statistics', '/itis-quiz/#//example.org',
    '/itis-quiz/#/../other', '/itis-quiz/#/%2e%2e/other',
  ]) {
    assert.equal(legacyDestination(new URL(origin + path), '/itis-quiz/'), undefined)
  }
})
