import { copyFile, mkdir, readdir, readFile } from 'node:fs/promises'
import { examPath, lecturePath, statisticsPath } from '#shared/routes'

const dist = new URL('../dist/', import.meta.url)
const lectureData = new URL('../src/entities/lecture/data/', import.meta.url)
const index = new URL('index.html', dist)
const routes = new Set([examPath, statisticsPath])

for (const file of await readdir(lectureData)) {
  if (!file.endsWith('.json')) continue
  const { id } = JSON.parse(await readFile(new URL(encodeURIComponent(file), lectureData), 'utf8'))
  if (typeof id !== 'string' || !/^[a-z0-9-]+$/.test(id)) {
    throw new Error('Invalid lecture ID in ' + file)
  }
  routes.add(lecturePath(id))
}

await Promise.all([...routes].map(async route => {
  const directory = new URL('.' + route, dist)
  await mkdir(directory, { recursive: true })
  await copyFile(index, new URL('index.html', directory))
}))

await copyFile(index, new URL('404.html', dist))
