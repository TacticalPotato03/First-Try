// Single source of truth for the career profile.
// Used by /profile/ (human page), /profile.md (plain markdown for AI tools)
// and /llms.txt (the index AI tools look for). Edit here, and all three update.

export const profile = {
  name: 'Travis Damgaard Campbell',
  url: 'https://travis-campbell.com',
  photo: '/travis-damgaard-campbell.jpg',
  linkedin: 'https://www.linkedin.com/in/travisdcampbell/',
  github: 'https://github.com/TacticalPotato03',
  location: 'Aarhus, Denmark',
  languages: ['English (native)', 'German (fluent)', 'Danish (fluent)'],
  currentTitle: 'VP of Global Channel Sales',
  currentCompany: 'Zensai',
  headline:
    'I build and scale revenue engines for B2B SaaS companies, direct and through partners, and make them run lean with AI. 15+ years in the Microsoft ecosystem.',
  summary: [
    'Travis Damgaard Campbell is an American commercial leader based in Aarhus, Denmark. He joins software companies once product-market fit is proven and makes the revenue scale: new business, expansion and partner channels, ideally with the whole number in his hands.',
    'He has done this for more than 15 years in the Microsoft ecosystem. At Add-on Products he opened international markets through resellers and direct sales, and reworked licensing and pricing to raise annual revenue 55%. At Zensai he joined as one of four sellers covering the world, when the company had under $4M in annual recurring revenue, and was part of the team that scaled it to a $50M business. He also co-founded Audit Applications, which was acquired by Revisorgruppen Danmark.',
    'He uses AI to keep teams small and focused on the customer conversation, and documents his experiments on this site.',
  ],
  focus: [
    'Scaling revenue after product-market fit: new business, expansion and partner channels',
    'Partner channel strategy: partner types, delivery models, pricing governance and partner self-service',
    'Pricing and licensing strategy',
    'Lean, AI-native sales and channel operations',
    'Selling into the Microsoft ecosystem (Microsoft 365, Teams, Copilot)',
  ],
  keywords: [
    'B2B SaaS sales leadership',
    'Go-to-market strategy',
    'Channel sales and partner ecosystems',
    'Partner recruitment and enablement',
    'New business and enterprise sales',
    'Account management and expansion',
    'Pricing and licensing strategy',
    'Sales team building and coaching',
    'AI-enabled sales operations',
  ],
  markets: 'EMEA: UK and Ireland, DACH, Nordics, Benelux, Middle East and Africa',
  ecosystem:
    'Microsoft 365, Teams, Copilot, Dynamics 365 · HR tech, learning and talent development (HCM / L&D)',
  experience: [
    {
      company: 'Zensai',
      companyNote:
        'Learning, performance and engagement software built into Microsoft 365 and Teams. Grew from under $4M in annual recurring revenue to a $50M business (Microsoft customer story, 2026).',
      roles: [
        {
          title: 'VP of Global Channel Sales',
          period: 'Oct 2026 to present',
          description:
            'Brought in to rebuild and grow the global partner channel. Unifying partner models that were built region by region into one standardized channel: partner types, delivery models, pricing governance and partner self-service, designed for a small team using AI.',
        },
        {
          title: 'Regional Vice President of Sales',
          period: 'Jan 2025 to Sep 2026',
          description:
            'Led account executives across the UK and Ireland, DACH, the Nordics and Benelux, scaling direct new business in core markets.',
        },
        {
          title: 'Sales Director',
          period: 'Jan 2024 to Dec 2024',
          description:
            'Led the UK and Ireland team through a reorganization while staying hands-on in key deals.',
        },
        {
          title: 'Senior Business Manager',
          period: 'Feb 2019 to Jan 2024',
          description:
            'Joined as one of four sellers covering the world, with full ownership of the UK and Ireland, Middle East and Africa, selling direct and through Microsoft partners. Grew the region from a solo contributor to a team of five. Won the Global Growth Accelerator Award (2023) as top revenue contributor company-wide.',
        },
      ],
    },
    {
      company: 'Audit Applications',
      companyNote:
        'SaaS platform that modernized audit confirmations for accounting firms in Denmark. Acquired by Revisorgruppen Danmark.',
      roles: [
        {
          title: 'Co-founder, Sales and Marketing Director',
          period: 'Mar 2015 to Mar 2020',
          description:
            'Co-founded with a developer and an accountant. Owned sales and go-to-market, found product-market fit, won the first regional audit firms, and led the company through its acquisition.',
        },
      ],
    },
    {
      company: 'Add-on Products',
      companyNote:
        'Microsoft ISV providing enterprise Outlook and Exchange solutions, including meeting room booking.',
      roles: [
        {
          title: 'Area Account Executive, Partner and Reseller Manager',
          period: 'Nov 2007 to Jan 2019',
          description:
            'Drove international expansion across EMEA and APAC, starting with the UK and later DACH and France. Recruited and developed resellers and distributors while selling direct to large enterprises and the public sector. Reworked licensing and pricing for the flagship product, raising annual revenue 55%. Hit target consistently, including through the financial crisis.',
        },
      ],
    },
  ],
  openTo:
    'Happy to talk with founders about scaling revenue after product-market fit, direct and through partners.',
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
    `- Photo: ${p.url}${p.photo}`,
    '',
    '## Summary',
    '',
    ...p.summary.flatMap((s) => [s, '']),
    '## Focus areas',
    '',
    ...p.focus.map((f) => `- ${f}`),
    '',
    '## Keywords',
    '',
    `- Focus areas: ${p.keywords.join(' · ')}`,
    `- Markets: ${p.markets}`,
    `- Ecosystem: ${p.ecosystem}`,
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
    image: `${p.url}${p.photo}`,
    description: p.headline,
    jobTitle: p.currentTitle,
    worksFor: { '@type': 'Organization', name: p.currentCompany },
    address: { '@type': 'PostalAddress', addressCountry: 'DK' },
    knowsLanguage: ['en', 'de', 'da'],
    knowsAbout: [...p.focus, ...p.keywords],
    sameAs: [p.linkedin, p.github],
  };
}
