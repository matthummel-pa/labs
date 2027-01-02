// Everything listed on the hub. The page, its structured data and llms.txt all read from here,
// so adding a project in one place updates all three.

// Card status: change an entry's status to 'sale', 'free', 'published', 'soon' or 'archived'.
export const STATUS = { sale: ['On sale', 'pill-sale'], free: ['Free', 'pill-free'], published: ['Published', 'pill-published'], soon: ['Coming soon', 'pill-soon'], archived: ['Archived', 'pill-archived'] };

export const TOOLS = [
  { title: 'Website handover checklist', stack: ['Agencies', 'Print view'], text: 'Four questions, then a handover list for that client, with five tasks they should do alone.', url: '/handover-checklist/', category: 'BusinessApplication' },
  { title: 'Restaurant website cost calculator', stack: ['Restaurants', 'Dated prices'], text: 'Three-year totals for Popmenu, Squarespace, a WordPress theme and a custom site.', url: '/restaurant-website-cost/', category: 'BusinessApplication' },
  { title: 'Bot-Reality Auditor', stack: ['robots.txt', 'llms.txt'], text: 'Free check of what AI crawlers really get from your site.', url: 'https://bot-drift-auditor.netlify.app/' },
  { title: 'Contrast and Readability Checker', stack: ['WCAG 2.2'], text: 'Check color contrast, hard-to-read copy and weak link labels. Text stays in your browser.', url: 'https://readability-contrast-sim.netlify.app/' },
  { title: 'Blade to Block Playground', stack: ['Sage 11', 'Gutenberg', 'Tailwind CSS'], text: 'Common page sections as Blade, core block markup and Tailwind HTML.', url: 'https://blade-block-playground.netlify.app/' },
  { title: 'Customer Friction Receipt', stack: ['Audit', 'Print view'], text: 'Ten plain questions, then a ranked list of fixes for your website.', url: 'https://friction-receipt-audit.netlify.app/' },
];

export const PRODUCTS = [
  { title: 'Anti-Slop Skill Pack', stack: ['AI coding', 'Writing rules'], text: 'Editorial and code rules for your AI coding assistant.', url: 'https://anti-slop-skill-pack.netlify.app/' },
  { title: 'Retainer Client Vault', stack: ['Self-hosted', 'Supabase'], text: 'A client portal for monthly retainers.', url: 'https://retainer-client-vault.netlify.app/' },
  { title: 'Handover and Care-Plan Kit', stack: ['WordPress', 'PHP'], text: 'A handover and maintenance plugin your client can read in WP Admin.', url: 'https://handover-care-kit.netlify.app/' },
  { title: 'Proof-of-Work n8n Suite', stack: ['n8n'], text: 'Three workflows that draft updates after the work is done.', url: 'https://proof-of-work-n8n-suite.netlify.app/' },
];

export const FEATURED = [
  { name: 'wp-cobbleandcandle', status: 'sale', title: 'Cobble & Candle', kind: 'Block theme · restaurants, taverns, inns · free edition', page: 'https://matthummel.com/wordpress/restaurants/cobble-candle/', cta: 'See the theme', demo: 'https://cobbleandcandle.matthummel.com/', docs: 'https://github.com/matthummel-pa/wp-cobbleandcandle-docs' },
  { name: 'wp-acreline', status: 'sale', title: 'Acreline', kind: 'Theme · real estate agents · free edition', page: 'https://matthummel.com/themes/acreline/', cta: 'See the theme', demo: 'https://acreline.matthummel.com/', docs: 'https://github.com/matthummel-pa/wp-acreline-docs' },
  { name: 'wp-walkridge', status: 'soon', title: 'WalkRidge', kind: 'Theme · tour operators and guides', page: 'https://matthummel.com/themes/walkridge/', cta: 'See the theme', demo: 'https://walkridge.matthummel.com/', docs: 'https://github.com/matthummel-pa/wp-walkridge/blob/main/SUPPORT.md' },
  { name: 'tocguide', status: 'free', title: 'TOCguide', kind: 'Plugin · table of contents block', page: 'https://wordpress.org/plugins/tocguide/', cta: 'Get it on WordPress.org', demo: 'https://matthummel-pa.github.io/tocguide/', docs: 'https://github.com/matthummel-pa/tocguide#readme' },
  { name: 'matthummel-theme', status: 'published', title: 'matthummel.com theme', kind: 'Theme · Sage 11, Tailwind v4', page: 'https://matthummel.com/', cta: 'See the live site', docs: 'https://github.com/matthummel-pa/matthummel-theme/blob/main/docs/INSTALL.md' },
  { name: 'skills', status: 'free', title: 'Claude Code skills', kind: 'Five skills for WordPress and web work', text: 'SEO, docs checks, credit use, code review and content rules. Copy one at a time.', docs: 'https://github.com/matthummel-pa/skills#readme' },
  { name: 'ai-dev-standards-playbook', status: 'free', title: 'AI dev standards playbook', kind: 'Claude Code rules, skills and deploy kit', docs: 'https://github.com/matthummel-pa/ai-dev-standards-playbook#readme' },
  { name: 'labs', status: 'published', title: 'Hummel dev hub', kind: 'This site · Astro learning lab', text: 'Astro learning lab built with Claude Code. Fork it to build your own.', docs: 'https://github.com/matthummel-pa/labs#readme' },
];

export const BEYOND = [
  { name: 'keepary', status: 'published', title: 'Keepary', stack: ['React', 'Supabase', 'Netlify'], text: 'A full-stack experiment built end to end with Claude: React front end, Supabase for data and auth.', url: 'https://github.com/matthummel-pa/keepary' },
  { name: 'branchborne-gem-quest-game', status: 'published', title: 'Branchborne Gem Quest', stack: ['JavaScript', 'Canvas', 'Supabase', 'Netlify'], text: 'A match-3 game with a web development learning twist.', url: 'https://github.com/matthummel-pa/branchborne-gem-quest-game' },
  { name: 'tech-book-club-landing-page', status: 'published', title: 'Tech book club landing page', stack: ['Vite', 'Bootstrap 5', 'Netlify'], text: 'A Frontend Mentor challenge, built and shipped with Vite.', url: 'https://github.com/matthummel-pa/tech-book-club-landing-page' },
  { name: 'repofolio', status: 'soon', title: 'Repofolio', stack: ['PHP', 'GitHub API', 'OAuth', 'Gutenberg'], text: 'Turn your GitHub repos and website projects into a living portfolio, with an OAuth login and a live repo grid block.', url: 'https://github.com/matthummel-pa/repofolio' },
  { name: 'gettysburg-tour-map', status: 'soon', title: 'Gettysburg self-guided tour map', stack: ['JavaScript', 'Maps'], text: 'A self-guided tour map of Gettysburg.', url: 'https://github.com/matthummel-pa/gettysburg-tour-map' },
  { name: 'resume', status: 'published', title: 'Resume', stack: ['JavaScript'], text: 'My resume as code.', url: 'https://github.com/matthummel-pa/resume' },
];

export const DOCS = [
  ['labs README', 'https://github.com/matthummel-pa/labs#readme', 'What this hub is and how to run it'],
  ['Features', 'https://github.com/matthummel-pa/labs/blob/main/docs/FEATURES.md', 'Everything the hub shows'],
  ['Deployment', 'https://github.com/matthummel-pa/labs/blob/main/docs/DEPLOYMENT.md', 'Netlify builds, secrets and rollbacks'],
  ['Changelog', 'https://github.com/matthummel-pa/labs/blob/main/CHANGELOG.md', 'Release notes'],
  ['Support site', 'https://matthummel-pa.github.io/labs/', 'Setup help and troubleshooting'],
  ['Cobble & Candle docs', 'https://github.com/matthummel-pa/wp-cobbleandcandle-docs', 'Install, menus, hours, bookings'],
  ['Acreline docs', 'https://github.com/matthummel-pa/wp-acreline-docs', 'Install, listings, agents, showings'],
  ['WalkRidge support', 'https://github.com/matthummel-pa/wp-walkridge/blob/main/SUPPORT.md', 'Tours, guides and bookings'],
  ['Theme install guide', 'https://github.com/matthummel-pa/matthummel-theme/blob/main/docs/INSTALL.md', 'Deploying the matthummel.com theme'],
];

// Short answers shown in "Questions". `a` is trusted HTML written here, never fetched.
export const QUESTIONS = [
  { q: 'What is Matt Hummel Labs?', a: 'Labs is the public workspace of Matt Hummel, a web and software developer in Gettysburg, PA. It holds free website tools, WordPress themes and plugins, setup guides, and the Claude Code skills and rules behind them.' },
  { q: 'Are the tools free?', a: 'Yes. The <a href="#tools">free tools</a> cost nothing and need no sign-up. The TOCguide plugin, the Claude Code skills and the AI dev standards playbook are free too.' },
  { q: 'How do I check what AI crawlers see on my website?', a: 'Enter a page address in the <a href="https://bot-drift-auditor.netlify.app/">Bot-Reality Auditor</a>. It reads that page, your robots.txt and your AI files, then lists what to fix first and what is mostly hype.' },
  { q: 'How do I check color contrast and readability?', a: 'Use the <a href="https://readability-contrast-sim.netlify.app/">Contrast and Readability Checker</a>. It tests two colors against WCAG 2.2 and flags long sentences, walls of text and weak link labels. Your text stays in your browser.' },
  { q: 'Can I use the code?', a: 'The source for each tool and for this site is on <a href="https://github.com/matthummel-pa">GitHub</a>. Check the license in each repo before you reuse it.' },
  { q: 'Can I hire Matt?', a: 'Yes. I take freelance, contract and agency overflow work. <a href="https://matthummel.com/hire/">See how to hire me</a>.' },
];
