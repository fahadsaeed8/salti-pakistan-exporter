import { brand } from '@/app/lib/brand'

export function gmailComposeUrl(subject = '', body = '') {
  const params = [
    'view=cm',
    'fs=1',
    `to=${encodeURIComponent(brand.email)}`,
  ]
  if (subject) params.push(`su=${encodeURIComponent(subject)}`)
  if (body) params.push(`body=${encodeURIComponent(body)}`)
  return `https://mail.google.com/mail/?${params.join('&')}`
}

export function openGmailCompose(subject: string, body: string) {
  const url = gmailComposeUrl(subject, body)
  const mail = document.createElement('a')
  mail.href = url
  mail.target = '_blank'
  mail.rel = 'noopener noreferrer'
  document.body.appendChild(mail)
  mail.click()
  mail.remove()
  return url
}
