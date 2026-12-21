import { projects } from './projects.js'
import { vendorproofProject } from './vendorproof.js'

const original = id => {
  const project = projects.find(item => item.id === id)
  if (!project) throw new Error('Unknown project: ' + id)
  return project
}

export const selectedProjects = [
  {
    id: 'seriesweave', name: 'SeriesWeave Ultimate', category: 'Applied AI · Statistical engineering',
    subtitle: 'Evidence-grounded statistical intelligence',
    tagline: 'Investigate revisions to official statistical releases, retrieve supporting evidence, verify calculations and export a human-reviewed report.',
    tech: ['Python', 'Qwen', 'Hybrid RAG', 'SQLite', 'JavaScript'],
    demo: 'https://seriesweave-ultimate.vercel.app/',
    repo: 'https://github.com/rajaryan1111/seriesweave/tree/deployment/ultimate-public',
    evaluation: ['151 applicable deployment tests passed', '44 real-world revision comparisons across 10 official series'],
    contribution: ['Integrated pretrained model tool selection, hybrid retrieval and evidence validation.', 'Built persistent investigation memory, statistical verification, review and export workflows.'],
    architecture: ['Question → constrained routing → evidence retrieval → verified arithmetic → human review'],
    disclaimer: 'Public demo runs live statistical calculations with recorded AI traces. Live Qwen inference is local and supervised; independent routing remains below its qualification threshold.',
    status: 'Public workbench'
  },
  {
    id: 'aegis', name: 'AEGIS AI Reliability', category: 'Backend · AI reliability',
    subtitle: 'Evidence-led incident investigation',
    tagline: 'Investigate service latency, rank affected components and inspect the evidence behind proposed next checks in a read-only reliability workbench.',
    tech: ['Python', 'FastAPI', 'OpenTelemetry', 'Prometheus', 'Grafana'],
    repo: 'https://github.com/rajaryan1111/aegis-ai-reliability',
    guide: 'https://github.com/rajaryan1111/aegis-ai-reliability/blob/main/docs/PROTECTED_REPLAY.md',
    evaluation: ['Controlled deployment and replay comparisons', '298 tests at the documented December engineering checkpoint'],
    contribution: ['Integrated monitoring evidence, incident diagnostics and human-reviewed recovery workflows.', 'Built controlled experiments and documented limitations instead of treating rankings as causal proof.'],
    architecture: ['Telemetry → detection → candidate ranking → evidence → reviewed next action'],
    disclaimer: 'The hosted replay requires authorized access. No public live monitoring or independent production certification is claimed.',
    status: 'Protected replay'
  },
  {
    ...vendorproofProject,
    demo: 'https://vendorproof-ai-frontend.vercel.app/coverage.html',
    status: 'Public frontend',
    evaluation: ['Evidence-linked document findings and human review', 'Interactive insurance coverage and supplier review demonstration']
  },
  {
    ...original('is-copilot'), status: 'Public demo',
    evaluation: ['876 indexed demo standards', '54 automated tests at documented checkpoint']
  },
  {
    ...original('jarvis'), status: 'Local application',
    subtitle: 'Local voice and vision assistant',
    evaluation: ['Shared routing across voice CLI and browser HUD', 'Local retrieval, speech and macOS automation']
  },
  {
    ...original('h2s-dosimeter'), status: 'Team prototype',
    demo: 'https://sih-h2s-dosimeter.vercel.app/',
    demoLabel: 'Team frontend',
    subtitle: 'Colorimetric exposure-sensing prototype',
  }
]
