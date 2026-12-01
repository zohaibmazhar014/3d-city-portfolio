export interface ContactPayload {
  name: string
  email: string
  projectType: string
  message: string
}

export interface ContactResult {
  ok: boolean
  message: string
}

/**
 * Service abstraction for a future backend.
 * Currently validates and stages the payload locally — no fake network.
 */
export async function submitContact(payload: ContactPayload): Promise<ContactResult> {
  const name = payload.name.trim()
  const email = payload.email.trim()
  const message = payload.message.trim()

  if (name.length < 2) {
    return { ok: false, message: 'Please add your name.' }
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return { ok: false, message: 'Please add a valid email.' }
  }
  if (!payload.projectType) {
    return { ok: false, message: 'Choose a project type.' }
  }
  if (message.length < 12) {
    return { ok: false, message: 'Tell me a little more about the project.' }
  }

  if (typeof window !== 'undefined') {
    const drafts = JSON.parse(sessionStorage.getItem('city-contact-drafts') || '[]') as ContactPayload[]
    drafts.push(payload)
    sessionStorage.setItem('city-contact-drafts', JSON.stringify(drafts))
  }

  return {
    ok: true,
    message: 'Message staged locally. Connect this service to your backend when ready.'
  }
}
