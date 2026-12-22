// Single source of truth for the career profile.
// Used by /profile/ (human page), /profile.md (plain markdown for AI tools)
// and /llms.txt (the index AI tools look for). Edit here, and all three update.

export const profile = {
  name: 'Travis Damgaard Campbell',
  url: 'https://travis-campbell.com',
  linkedin: 'https://www.linkedin.com/in/travisdcampbell/',
  github: 'https://github.com/TacticalPotato03',
  location: 'Denmark',
  languages: ['English (native)', 'German (fluent)', 'Danish (fluent)'],
  currentTitle: 'VP Global Channel',
  currentCompany: 'Zensai',
  headline:
    'Channel and go-to-market leader for Microsoft-ecosystem SaaS. 15+ years building partner channels across Europe.',
  summary: [
    'Travis Damgaard Campbell is an American commercial leader based in Denmark. For more than 15 years he has sold software that fills functional gaps in the Microsoft ecosystem, mostly through partners: first meeting room booking and calendaring at Add-on Products, then learning, performance and engagement inside Microsoft 365 and Teams at Zensai.',
    'His work combines partner recruitment and enablement with direct enterprise selling. He has built sales teams from scratch, co-founded and sold a software company, and builds AI-native systems for sales and channel work, documented on this site.',
  ],
  focus: [
    'Partner channel strategy: partner types, delivery models, pricing governance and partner self-service',
    'Go-to-market for Microsoft ISVs (Microsoft 365, Teams, Copilot)',
    'Building small, high-leverage sales teams',
    'AI-native sales and channel operations',
  ],
  experience: [
    {
      company: 'Zensai',
      companyNote:
        'Learning, performance and engagement software built into Microsoft 365 and Teams.',
      roles: [
        {
          title: 'VP Global Channel',
          period: 'Oct 2026 to present',
          description:
            'Brought in to rebuild and grow the global partner channel, which accounts for a significant share of revenue. Unifying partner models that were built region by region into one standardized channel: partner types, delivery models, pricing governance and partner self-service, designed for a small team using AI.',
        },
        {
          title: 'Sales leader, new business, Northern Europe',
          period: '',
          description:
            'Led a team of five account executives winning new customers across the UK and Ireland, Benelux, DACH and the Nordics.',
        },
        {
          title: 'Sales leader, UK and Ireland',
          period: '',
          description:
            'Built the UK and Ireland team from a single seller to five people, owning enterprise deals and partner management.',
        },
        {
          title: 'Regional sales and partner lead, UK and Ireland, Middle East and Africa',
          period: '',
          description:
            'Joined as one of four salespeople covering the world during an investor-backed growth phase, each running their own territory end to end. Recruited and enabled partners and sold direct, bringing established Microsoft partners from previous work. Part of the team that grew Zensai from under $4M to over $40M in annual recurring revenue, and its sales organization from 4 to 25+ people.',
        },
      ],
    },
    {
      company: 'Audit Applications',
      companyNote: 'Software that automates confirmation requests in the audit process.',
      roles: [
        {
          title: 'Co-founder',
          period: 'about 5 years',
          description:
            'Co-founded with a developer and an accountant. Owned sales and go-to-market, found product-market fit, won the first customers, and sold the company and product to a regional organization of accountants for use across its member firms.',
        },
      ],
    },
    {
      company: 'Add-on Products',
      companyNote:
        'Microsoft ISV filling calendaring gaps in the Microsoft ecosystem, best known for meeting room booking.',
      roles: [
        {
          title: 'Sales and partner lead, UK, later DACH and France',
          period: '12 years',
          description:
            'Opened the UK market from Denmark, recruiting partners and closing direct deals, later adding DACH and France. Partner-led, with roughly a third of revenue sold direct to large enterprises and public sector organizations. Hit target consistently for 12 years.',
        },
      ],
    },
  ],
  openTo:
    'Happy to talk with founders and channel leaders about partner-led go-to-market in the Microsoft ecosystem, and about building AI-native channel operations with small teams.',
};

// Plain-markdown version of the profile, served at /profile.md for AI tools.
export function profileMarkdown(): string {
  const p = profile;
  const lines: string[] = [
    `# ${p.name}`,
    '',
    `> ${p.headline}`,
    '',
    `- Current role: ${p.currentTitle}, ${p.currentCompany}`,
    `- Location: ${p.location}`,
    `- Languages: ${p.languages.join(', ')}`,
    `- LinkedIn: ${p.linkedin}`,
    `- Website: ${p.url}`,
    '',
    '## Summary',
    '',
    ...p.summary.flatMap((s) => [s, '']),
    '## Focus areas',
    '',
    ...p.focus.map((f) => `- ${f}`),
    '',
    '## Experience',
    '',
  ];
  for (const e of p.experience) {
    lines.push(`### ${e.company}`, '', e.companyNote, '');
    for (const r of e.roles) {
      lines.push(`- **${r.title}**${r.period ? ` (${r.period})` : ''}: ${r.description}`);
    }
    lines.push('');
  }
  lines.push('## Open to', '', p.openTo, '');
  lines.push('## More', '');
  lines.push(`- Capabilities: ${p.url}/projects/capability-map/`);
  lines.push(`- Writing: ${p.url}/`);
  return lines.join('\n');
}

// JSON-LD (schema.org Person) for search engines and AI crawlers.
export function profileJsonLd() {
  const p = profile;
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: p.name,
    url: p.url,
    description: p.headline,
    jobTitle: p.currentTitle,
    worksFor: { '@type': 'Organization', name: p.currentCompany },
    address: { '@type': 'PostalAddress', addressCountry: 'DK' },
    knowsLanguage: ['en', 'de', 'da'],
    knowsAbout: p.focus,
    sameAs: [p.linkedin, p.github],
  };
}
