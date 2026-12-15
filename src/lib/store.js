// Shared storage. With Supabase configured (see .env.example) everything is shared between devices.
// Without it, data is kept in this browser only (IndexedDB), which is fine for trying things out.
const U = import.meta.env.VITE_SUPABASE_URL, K = import.meta.env.VITE_SUPABASE_ANON_KEY
export const online = !!(U && K)
const H = { apikey: K, Authorization: 'Bearer ' + K }
const J = async r => { if (!r.ok) throw new Error(await r.text()); return r.status === 204 ? null : r.json() }
const idb = () => new Promise((ok, no) => { const r = indexedDB.open('us', 1); r.onupgradeneeded = () => r.result.createObjectStore('items', { keyPath: 'id' }); r.onsuccess = () => ok(r.result); r.onerror = no })
const tx = async (mode, fn) => { const d = await idb(); return new Promise((ok, no) => { const t = d.transaction('items', mode); const q = fn(t.objectStore('items')); t.oncomplete = () => ok(q.result); t.onerror = no }) }

export async function listItems(kind) {
  if (online) return J(await fetch(`${U}/rest/v1/items?kind=eq.${kind}&order=created_at.asc`, { headers: H }))
  return (await tx('readonly', s => s.getAll())).filter(i => i.kind === kind).sort((a, b) => a.created_at.localeCompare(b.created_at))
}
export async function addItem(kind, data) {
  if (online) return J(await fetch(`${U}/rest/v1/items`, { method: 'POST', headers: { ...H, 'Content-Type': 'application/json', Prefer: 'return=representation' }, body: JSON.stringify({ kind, data }) }))
  await tx('readwrite', s => s.put({ id: crypto.randomUUID(), kind, data, created_at: new Date().toISOString() }))
}
export async function updateItem(id, data) {
  if (online) return J(await fetch(`${U}/rest/v1/items?id=eq.${id}`, { method: 'PATCH', headers: { ...H, 'Content-Type': 'application/json' }, body: JSON.stringify({ data }) }))
  const all = await tx('readonly', s => s.getAll()); const it = all.find(i => i.id === id)
  await tx('readwrite', s => s.put({ ...it, data }))
}
export async function removeItem(id) {
  if (online) return J(await fetch(`${U}/rest/v1/items?id=eq.${id}`, { method: 'DELETE', headers: H }))
  await tx('readwrite', s => s.delete(id))
}
async function shrink(file) {
  const bm = await createImageBitmap(file), s = Math.min(1, 1600 / Math.max(bm.width, bm.height))
  const c = document.createElement('canvas'); c.width = bm.width * s; c.height = bm.height * s
  c.getContext('2d').drawImage(bm, 0, 0, c.width, c.height)
  return new Promise(r => c.toBlob(r, 'image/jpeg', 0.85))
}
export async function uploadImage(file) {
  const blob = await shrink(file)
  if (online) {
    const path = crypto.randomUUID() + '.jpg'
    const r = await fetch(`${U}/storage/v1/object/photos/${path}`, { method: 'POST', headers: { ...H, 'Content-Type': 'image/jpeg' }, body: blob })
    if (!r.ok) throw new Error(await r.text())
    return `${U}/storage/v1/object/public/photos/${path}`
  }
  return new Promise(r => { const f = new FileReader(); f.onload = () => r(f.result); f.readAsDataURL(blob) })
}
