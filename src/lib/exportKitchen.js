import { db } from './db'
import { download } from './photos'
import { current } from './releases'

// "Download my kitchen" in Settings: every recipe, ingredient, step, note,
// cook log entry, rating and meal photo this phone can reach, as one JSON
// file. Photos not saved on this phone are fetched first when online.
// The file stays on the phone; nothing is sent anywhere.
const TABLES = ['kitchens', 'members', 'recipes', 'ingredients', 'steps', 'notes', 'note_likes', 'recipe_versions', 'cook_log', 'ratings', 'meal_photos']

function asDataUrl(blob) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => resolve(reader.result)
    reader.onerror = () => reject(reader.error)
    reader.readAsDataURL(blob)
  })
}

export async function buildKitchenExport(onProgress = () => {}) {
  const tables = {}
  for (const name of TABLES) tables[name] = await db.table(name).toArray()
  const photos = {}
  let missing = 0
  const list = tables.meal_photos
  for (let i = 0; i < list.length; i++) {
    onProgress(i + 1, list.length)
    const photo = list[i]
    const saved = await db.photo_files.get(photo.id)
    const blob = saved?.blob ?? (navigator.onLine ? await download(photo) : null)
    if (blob) photos[photo.id] = await asDataUrl(blob)
    else missing++
  }
  return { format: 'our-kitchen-export', version: 1, app_version: current.version, exported_at: new Date().toISOString(), tables, photos, missing_photos: missing }
}

export async function downloadKitchen(onProgress) {
  const data = await buildKitchenExport(onProgress)
  const blob = new Blob([JSON.stringify(data)], { type: 'application/json' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = `our-kitchen-${data.exported_at.slice(0, 10)}.json`
  document.body.append(a)
  a.click()
  a.remove()
  setTimeout(() => URL.revokeObjectURL(url), 10000)
  return data
}
