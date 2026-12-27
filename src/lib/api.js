// The backend shared with the online store (eshop.grandeurbath.com): site content, ERP products and enquiries.
// Set VITE_API_URL to use another backend, e.g. http://localhost:5000 while developing.
export const API_URL = `${(import.meta.env.VITE_API_URL || 'https://eshop.grandeurbath.com').replace(/\/$/, '')}/api`

export async function getJson(path, timeoutMs = 10000) {
  const res = await fetch(`${API_URL}${path}`, { headers: { Accept: 'application/json' }, signal: AbortSignal.timeout(timeoutMs) })
  if (!res.ok) throw new Error(`${path} answered ${res.status}`)
  return res.json()
}

// Returns { ok, message } and never throws, so forms can show the message
export async function postJson(path, body) {
  try {
    const res = await fetch(`${API_URL}${path}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(body),
      signal: AbortSignal.timeout(15000),
    })
    const data = await res.json().catch(() => ({}))
    return res.ok ? { ok: true, ...data } : { ok: false, message: data.message || 'Something went wrong. Please try again.' }
  } catch {
    return { ok: false, message: 'Could not reach our server. Please check your internet, or send the enquiry on WhatsApp.' }
  }
}
