const socialProfiles = {
  linkedin: { hosts: ['linkedin.com', 'www.linkedin.com'], path: /^\/in\/[a-z\d_-]+\/?$/i },
  github: { hosts: ['github.com', 'www.github.com'], path: /^\/[a-z\d][a-z\d-]{0,38}\/?$/i },
}

export function socialProfileHref(value, service) {
  const rules = socialProfiles[service]
  if (!value || !rules?.hosts) return ''
  try {
    const url = new URL(value)
    if (url.protocol !== 'https:' || url.username || url.password || url.port ||
        !rules.hosts.includes(url.hostname) || !rules.path.test(url.pathname)) return ''
    return `${url.origin}${url.pathname}`
  } catch {
    return ''
  }
}

export function emailHref(value) {
  const parts = value?.trim().match(/^([\w.+-]+)@([a-z\d-]+(?:\.[a-z\d-]+)+)$/i)
  return parts ? `mailto:${encodeURIComponent(parts[1])}@${parts[2]}` : ''
}

export function phoneHref(value) {
  const number = value?.replace(/[\s().-]/g, '')
  return /^\+[1-9]\d{6,14}$/.test(number ?? '') ? `tel:${number}` : ''
}

export function localPdfHref(value) {
  const path = value?.trim()
  return /^\/(?:[a-z\d_-]+\/)*[a-z\d_-]+\.pdf$/i.test(path ?? '') ? path : ''
}
