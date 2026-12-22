import { test } from 'node:test'
import assert from 'node:assert/strict'
import { emailHref, localPdfHref, phoneHref, socialProfileHref } from '../src/safeLinks.js'

test('social profile links use the expected HTTPS service and omit tracking parameters', () => {
  assert.equal(socialProfileHref('https://www.linkedin.com/in/sample-name/?trk=share#top', 'linkedin'), 'https://www.linkedin.com/in/sample-name/')
  assert.equal(socialProfileHref('https://github.com/sample-name', 'github'), 'https://github.com/sample-name')
  for (const url of ['http://github.com/sample-name', 'https://github.example/sample-name', 'https://github.com:444/sample-name', 'https://github.com/sample-name/project', 'https://user@github.com/sample-name']) {
    assert.equal(socialProfileHref(url, 'github'), '')
  }
})

test('contact links activate only for supported addresses and international numbers', () => {
  assert.equal(emailHref('demo+work@example.com'), 'mailto:demo%2Bwork@example.com')
  assert.equal(emailHref('not an email'), '')
  assert.equal(phoneHref('+1 (202) 555-0147'), 'tel:+12025550147')
  assert.equal(phoneHref('202-555-0147'), '')
})

test('résumé downloads are limited to local PDF paths', () => {
  assert.equal(localPdfHref('/resume.pdf'), '/resume.pdf')
  assert.equal(localPdfHref('/files/my-resume.pdf'), '/files/my-resume.pdf')
  for (const path of ['https://example.com/resume.pdf', '//example.com/resume.pdf', '/files/../resume.pdf', '/resume.html']) {
    assert.equal(localPdfHref(path), '')
  }
})
