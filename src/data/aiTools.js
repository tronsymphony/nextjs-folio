// AI tools for business (/ai/tools/, asked 2026-12-03: "a list of tools for business"; previewed on the /ai/ hub).
// Well-known tools grouped by the job a business does with them. Only lasting facts: who makes it, what kind of tool
// it is, where it lives. No prices, plan names or usage statistics, and the makers' sub-brands are avoided where they
// keep changing (Zoom's assistant was renamed ZoomMate, HubSpot's AI is now "Agent Hub"; checked 2026-12-03).
// `url` is the maker's own page, each checked to answer on CHECKED (claude.ai, canva.com, adobe.com and lovable.dev
// refuse scripts with 403 but load in a browser). `link` is the Casa Dev page that covers it, where there is one.
// Recheck now and then: tools are renamed and merged often.

export const CHECKED = '2026-12-03';

// The short answer to "which AI tools should a business use?", in order.
export const STARTER_KIT = [
  {
    title: 'One assistant, ideally the one you already pay for',
    body: 'On Google Workspace that’s Gemini, on Microsoft 365 it’s Copilot; otherwise ChatGPT or Claude. One is enough. Use a business plan and check its data settings before pasting customer details in.',
  },
  {
    title: 'The AI already inside your other tools',
    body: 'Shopify, HubSpot, QuickBooks, Canva and your support desk have AI built in. Turning it on is usually easier than adding something new.',
  },
  {
    title: 'Meeting notes',
    body: 'Zoom, Teams and Google Meet can write recaps and action items. Switch it on and tell the people in the meeting.',
  },
  {
    title: 'A check of what AI says about you',
    body: 'Ask ChatGPT, Perplexity and Google “who does what you do in your city?” It’s free, and it shows whether people asking AI will find you.',
  },
  {
    title: 'Automation, once something is repetitive',
    body: 'Zapier, Make or n8n for the jobs you do the same way every day, like sending form leads to your CRM.',
  },
];

export const AI_TOOL_GROUPS = [
  {
    id: 'assistants',
    title: 'Assistants',
    blurb: 'Chat apps for writing, reading and thinking things through. Most businesses start here, with one of them.',
    tools: [
      {
        name: 'ChatGPT',
        maker: 'OpenAI',
        url: 'https://chatgpt.com',
        what: 'The best-known AI assistant: write, summarize, analyze files and search the web in a chat.',
        uses: ['Draft emails and product descriptions', 'Summarize a long document', 'Make sense of a spreadsheet'],
        link: ['/ai-integration/', 'Connect it to your tools'],
      },
      {
        name: 'Claude',
        maker: 'Anthropic',
        url: 'https://claude.ai',
        what: 'An assistant known for long documents, careful writing and code, and for connecting to other tools through MCP.',
        uses: ['Read contracts and reports', 'Write and edit', 'Look things up in your systems once connected'],
        link: ['/mcp-server-development/', 'Connect it through MCP'],
      },
      {
        name: 'Gemini',
        maker: 'Google',
        url: 'https://gemini.google.com',
        what: 'Google’s assistant, on the web and in the Google app.',
        uses: ['Questions and research', 'Writing help', 'Planning and brainstorming'],
      },
      {
        name: 'Microsoft Copilot',
        maker: 'Microsoft',
        url: 'https://copilot.microsoft.com',
        what: 'Microsoft’s assistant, on the web, in Windows and in Edge.',
        uses: ['Questions and research', 'Writing help', 'Summarizing web pages'],
      },
    ],
  },
  {
    id: 'office',
    title: 'Email, documents and meetings',
    blurb: 'AI inside the office tools you already use, so the work stays where it is.',
    tools: [
      {
        name: 'Gemini in Google Workspace',
        maker: 'Google',
        url: 'https://workspace.google.com/solutions/ai/',
        what: 'Gemini built into Gmail, Docs, Sheets and Meet for businesses on Google Workspace.',
        uses: ['Summarize an email thread', 'Draft in Docs', 'Notes from a Meet call'],
      },
      {
        name: 'Microsoft 365 Copilot',
        maker: 'Microsoft',
        url: 'https://www.microsoft.com/en-us/microsoft-365/copilot',
        what: 'Copilot built into Word, Excel, Outlook and Teams for businesses on Microsoft 365.',
        uses: ['Recap a Teams meeting', 'Draft replies in Outlook', 'Analyze data in Excel'],
      },
      {
        name: 'Zoom’s AI assistant',
        maker: 'Zoom',
        url: 'https://www.zoom.com/en/products/ai-assistant/',
        what: 'The AI built into Zoom: meeting summaries, recaps and questions about what was said.',
        uses: ['Meeting summaries', 'Catch up on a meeting you missed'],
      },
      {
        name: 'Otter',
        maker: 'Otter.ai',
        url: 'https://otter.ai',
        what: 'A note-taker that joins meetings, transcribes them and writes the summary and action items.',
        uses: ['Transcripts of sales calls', 'Action items after a meeting'],
      },
      {
        name: 'Notion AI',
        maker: 'Notion',
        url: 'https://www.notion.com/product/ai',
        what: 'AI inside Notion for writing, summarizing and finding answers in your team’s pages.',
        uses: ['Answers from your own docs', 'Meeting notes', 'First drafts'],
      },
      {
        name: 'Grammarly',
        maker: 'Grammarly',
        url: 'https://www.grammarly.com',
        what: 'A writing assistant that checks and rewrites text in email, documents and the browser.',
        uses: ['Cleaner customer emails', 'Tone and clarity checks'],
      },
    ],
  },
  {
    id: 'marketing',
    title: 'Marketing, design and video',
    blurb: 'Images, layouts and edits that used to need a designer or an editor for every change.',
    tools: [
      {
        name: 'Canva',
        maker: 'Canva',
        url: 'https://www.canva.com/magic/',
        what: 'The design tool, with AI to generate images and text and to resize a design for each channel.',
        uses: ['Social posts', 'Flyers and menus', 'One design in every size'],
      },
      {
        name: 'Adobe Firefly',
        maker: 'Adobe',
        url: 'https://www.adobe.com/products/firefly.html',
        what: 'Adobe’s AI for generating and editing images, also built into Photoshop and Adobe Express.',
        uses: ['Product and ad images', 'Extend or clean up a photo'],
      },
      {
        name: 'Descript',
        maker: 'Descript',
        url: 'https://www.descript.com',
        what: 'Edit video and podcasts by editing the transcript, with AI to remove filler words and clean up audio.',
        uses: ['Short videos for social', 'Podcast and webinar edits'],
      },
    ],
  },
  {
    id: 'customers',
    title: 'Sales and customer service',
    blurb: 'AI in the CRM and the support desk: drafts, summaries and agents that answer customers.',
    tools: [
      {
        name: 'HubSpot',
        maker: 'HubSpot',
        url: 'https://www.hubspot.com/products/artificial-intelligence',
        what: 'AI features and agents inside the HubSpot CRM, for drafting emails, summarizing contacts and answering customers.',
        uses: ['Follow-up emails', 'Contact summaries before a call'],
        link: ['/netsuite/netsuite-hubspot-integration/', 'HubSpot and NetSuite'],
      },
      {
        name: 'Salesforce Agentforce',
        maker: 'Salesforce',
        url: 'https://www.salesforce.com/agentforce/',
        what: 'Salesforce’s platform for AI agents that work inside its CRM, for service and sales.',
        uses: ['Answer service cases', 'Qualify leads'],
        link: ['/netsuite/netsuite-salesforce-integration/', 'Salesforce and NetSuite'],
      },
      {
        name: 'Fin',
        maker: 'Intercom',
        url: 'https://fin.ai',
        what: 'An AI agent that answers customer questions from your help content and passes the rest to your team.',
        uses: ['Answer common questions any hour', 'Fewer tickets for the team'],
      },
      {
        name: 'Zendesk AI',
        maker: 'Zendesk',
        url: 'https://www.zendesk.com/service/ai/',
        what: 'AI in the Zendesk support desk: agents that answer customers, and help for your team with replies.',
        uses: ['Sort and route tickets', 'Suggested replies'],
      },
    ],
  },
  {
    id: 'store',
    title: 'Online store and bookkeeping',
    blurb: 'The AI built into the systems that hold your products, orders and money.',
    tools: [
      {
        name: 'Shopify',
        maker: 'Shopify',
        url: 'https://www.shopify.com/magic',
        what: 'Shopify’s built-in AI, including the Sidekick assistant, for store setup, product copy and questions about your sales.',
        uses: ['Product descriptions', '“How did last week compare?”'],
        link: ['/netsuite/netsuite-shopify-integration/', 'Shopify and NetSuite'],
      },
      {
        name: 'QuickBooks',
        maker: 'Intuit',
        url: 'https://quickbooks.intuit.com/',
        what: 'AI features inside QuickBooks that help with bookkeeping, like sorting transactions and chasing unpaid invoices.',
        uses: ['Categorize transactions', 'Invoice reminders'],
        link: ['/ai-document-processing/', 'Emailed invoices into your books'],
      },
    ],
  },
  {
    id: 'search',
    title: 'Where customers search now',
    blurb: 'AI that answers a question instead of listing links. Your pages are what it reads, so check what it says about you.',
    tools: [
      {
        name: 'Google AI Overviews',
        maker: 'Google',
        what: 'The AI-written summary at the top of many Google results, with links to the pages it drew on.',
        uses: ['Customers get an answer before they scroll', 'Your page can be one of the linked sources'],
        link: ['/seo/ai-search-optimization/', 'Be a source it cites'],
      },
      {
        name: 'Perplexity',
        maker: 'Perplexity',
        url: 'https://www.perplexity.ai',
        what: 'An answer engine that searches the web and cites its sources beside each answer.',
        uses: ['Research before buying', 'Comparing suppliers'],
        link: ['/seo/ai-search-optimization/', 'Be a source it cites'],
      },
      {
        name: 'Google Search Console',
        maker: 'Google',
        url: 'https://search.google.com/search-console/about',
        what: 'Not AI, but free and essential: which Google searches show your site, how often, and where you rank.',
        uses: ['See what people search to find you', 'Spot pages that dropped'],
        link: ['/seo/technical-seo-audit/', 'Technical SEO audit'],
      },
    ],
  },
  {
    id: 'automation',
    title: 'Automation and connections',
    blurb: 'The plumbing that moves data between apps, and lets AI act on your real data instead of what someone pasted in.',
    tools: [
      {
        name: 'Zapier',
        maker: 'Zapier',
        url: 'https://zapier.com/ai',
        what: 'Connects thousands of apps so something happening in one starts work in another, with AI steps in between.',
        uses: ['Send form leads to your CRM', 'Post new orders to Slack'],
        link: ['/api-integration-services/', 'When it outgrows Zapier'],
      },
      {
        name: 'Make',
        maker: 'Make',
        url: 'https://www.make.com',
        what: 'A visual automation builder for workflows with many steps and branches, AI steps included.',
        uses: ['Multi-step workflows', 'Sort incoming email'],
      },
      {
        name: 'n8n',
        maker: 'n8n',
        url: 'https://n8n.io',
        what: 'Workflow automation you can run on your own server, popular for AI workflows.',
        uses: ['Automations on your own server', 'AI steps on private data'],
      },
      {
        name: 'MCP',
        maker: 'Open standard, started by Anthropic',
        url: 'https://modelcontextprotocol.io',
        what: 'The Model Context Protocol: a common way to connect assistants like Claude and ChatGPT to business systems.',
        uses: ['Let an assistant look up orders or customers', 'Limit it to what each person may see'],
        link: ['/mcp-server-development/', 'Custom MCP servers'],
      },
    ],
  },
  {
    id: 'building',
    title: 'Building websites and apps',
    blurb: 'Tools that write code from a description. Fast to a first version; launching it still needs an engineer’s check.',
    tools: [
      {
        name: 'Lovable',
        maker: 'Lovable',
        url: 'https://lovable.dev',
        what: 'Describe an app and get a working first version in the browser, with a database behind it.',
        uses: ['Prototypes', 'Simple internal tools'],
        link: ['/ai-app-audit/lovable-app-security/', 'Is my Lovable app secure?'],
      },
      {
        name: 'Bolt',
        maker: 'StackBlitz',
        url: 'https://bolt.new',
        what: 'An AI builder for websites, apps and prototypes in the browser.',
        uses: ['Landing pages', 'A first version to test an idea'],
        link: ['/ai-app-audit/', 'Check it before launch'],
      },
      {
        name: 'v0',
        maker: 'Vercel',
        url: 'https://v0.app',
        what: 'Vercel’s AI builder for web apps and interfaces, built on Next.js.',
        uses: ['Page and component designs', 'Full-stack prototypes'],
        link: ['/ai-app-audit/', 'Check it before launch'],
      },
      {
        name: 'Cursor',
        maker: 'Anysphere',
        url: 'https://cursor.com',
        what: 'A code editor with AI built in, for developers.',
        uses: ['Building features faster', 'Reading an unfamiliar codebase'],
        link: ['/ai-app-audit/ai-built-app-launch-checklist/', 'The launch checklist'],
      },
      {
        name: 'Claude Code',
        maker: 'Anthropic',
        url: 'https://www.anthropic.com/claude-code',
        what: 'An AI coding tool that works in a developer’s terminal and editor. What I build with, with every change reviewed.',
        uses: ['Features and fixes', 'Tests and refactors'],
        link: ['/ai-app-audit/ai-built-app-launch-checklist/', 'The launch checklist'],
      },
      {
        name: 'GitHub Copilot',
        maker: 'GitHub',
        url: 'https://github.com/features/copilot',
        what: 'An AI coding assistant inside code editors and on GitHub.',
        uses: ['Code suggestions', 'Pull request reviews'],
      },
    ],
  },
];

export const toolCount = () => AI_TOOL_GROUPS.reduce((n, g) => n + g.tools.length, 0);
