import assert from 'node:assert/strict'
import { existsSync, readFileSync } from 'node:fs'
import { selectedProjects } from '../src/data/selected.js'
const expected = ['seriesweave','aegis','vendorproof-ai','is-copilot','jarvis','h2s-dosimeter']
assert.deepEqual(selectedProjects.map(p => p.id), expected)
assert.equal(new Set(selectedProjects.map(p => p.id)).size, 6)
for (const project of selectedProjects) {
  assert.ok(project.repo.startsWith('https://github.com/'))
  assert.ok(project.name && project.tagline && project.tech.length && project.disclaimer)
  if (project.demo) assert.ok(project.demo.startsWith('https://'))
  for (const image of [project.image, ...(project.gallery || []).map(item => item.src)].filter(Boolean)) {
    assert.ok(existsSync('public'+image), 'Missing project asset: '+image)
  }
}
const byId = id => selectedProjects.find(p => p.id === id)
assert.match(byId('h2s-dosimeter').disclaimer, /synthetic evaluation data.*not safety-certified/i)
assert.match(byId('vendorproof-ai').badge, /Completed project/)
assert.match(byId('vendorproof-ai').disclaimer, /hosted supplier intake remains disabled/i)
assert.match(byId('seriesweave').disclaimer, /recorded AI traces/)
assert.equal(byId('aegis').demo, undefined)
const app = readFileSync('src/App.jsx','utf8')
const resume = readFileSync('public/resume.html','utf8')
const html = readFileSync('index.html','utf8')
const css = readFileSync('src/styles/index.css','utf8')
assert.match(app, /selectedProjects\.map\(/)
assert.match(app, /project\.disclaimer/)
assert.match(app, /Switch to light mode/)
assert.match(app, /Switch to dark mode/)
assert.match(css, /data-theme="light"/)
assert.match(css, /grid-template-columns:1fr/)
assert.match(html, /name="theme-color" content="#171717"/)
assert.equal((resume.match(/<div class="project">/g) || []).length, 6)
for (const project of selectedProjects) assert.ok(resume.includes(project.name.replace(' Ultimate',' Ultimate')) || project.id === 'h2s-dosimeter')
assert.match(resume, /synthetic-data results only.*not safety-certified/i)
console.log('Portfolio checks passed: exactly six selected projects, six résumé entries, HTTPS links, local assets, safety disclosures and monochrome theme.')
