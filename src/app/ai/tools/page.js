import Link from 'next/link';
import HomeFollow from '../../../components/home-follow';
import Footer from '../../../components/footer';
import JsonLd from '../../../components/JsonLd';
import ClosingCall from '../../../components/ClosingCall';
import { Button, WRAP } from '../../../components/home-product/ProductHero';
import { SectionTitle } from '../../../components/home-product/ProductSections';
import { ToolGroups, TONES } from '../../../components/ai/AiTools';
import { formatDay } from '../../../components/ui/Page';
import { AI_TOOL_GROUPS, CHECKED, STARTER_KIT, toolCount } from '../../../data/aiTools';
import { breadcrumbNode, faqNode, graph, url } from '../../../lib/schema';

// AI tools for business (asked 2026-12-03: "a list of tools for business"): a starter kit, then well-known tools
// grouped by the job they do, each with everyday uses, the maker's site and the Casa Dev page that covers it.
// Not a ranking; the data and its rules are in data/aiTools.js.

const N = toolCount();
const TITLE = `AI Tools for Business: ${N} Tools and What Each One Is For`;
const DESCRIPTION =
  'A plain-words list of AI tools for business, sorted by job: assistants like ChatGPT, Claude, Gemini and Copilot, AI in email and meetings, marketing and design, customer service, your store and books, AI search, automation, and building apps. Where to start, and what each one is for.';

export const metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: '/ai/tools/' },
  openGraph: { title: TITLE, description: DESCRIPTION, url: '/ai/tools/' },
};

const FAQS = [
  {
    q: 'Which AI tools should a small business start with?',
    a: 'One assistant, preferably the one built into what you already pay for (Gemini on Google Workspace, Copilot on Microsoft 365, otherwise ChatGPT or Claude); the AI already inside your store, CRM, books and design tools; meeting notes; a check of what AI search says about you; and automation once a job repeats every day.',
  },
  {
    q: 'Do I need ChatGPT, Claude and Gemini?',
    a: 'No. They overlap for everyday writing, reading and research. Pick one, usually the one inside the office tools you already use, and add another only for something it does noticeably better for your work.',
  },
  {
    q: 'Is it safe to put customer information into an AI tool?',
    a: 'Check the plan before you do. Each maker publishes, per plan, whether your conversations are used to train its models and who can see them; business plans give the company control over that. Keep passwords, card numbers and anything you wouldn’t email out of a chat either way.',
  },
  {
    q: 'How do I find out what ChatGPT says about my business?',
    a: 'Ask it the question a customer would, such as “who does what you do in your city?”, and ask Perplexity and Google the same. If you don’t show up, or the answer is wrong, the fix is on your own site: pages that AI crawlers can read and that answer those questions plainly.',
  },
  {
    q: 'Can these tools work with NetSuite, QuickBooks or our own database?',
    a: 'Some connect directly. Others go through an automation tool like Zapier, Make or n8n, or a custom connection such as an MCP server, which lets an assistant read your systems with only the access you allow.',
  },
  {
    q: 'Is this a ranking?',
    a: `No. It’s a list of well-known tools, sorted by the job they do, with no paid placements. Tools are renamed and merged often; the list was last checked on ${formatDay(CHECKED)}.`,
  },
];

export default function AiToolsPage() {
  const tools = AI_TOOL_GROUPS.flatMap((g) => g.tools);
  return (
    <>
      <JsonLd
        data={graph(
          {
            '@type': 'CollectionPage',
            '@id': url('/ai/tools/#page'),
            name: TITLE,
            description: DESCRIPTION,
            url: url('/ai/tools/'),
            dateModified: CHECKED,
            mainEntity: {
              '@type': 'ItemList',
              itemListElement: tools.map((t, i) => ({ '@type': 'ListItem', position: i + 1, name: t.name, ...(t.url ? { url: t.url } : {}) })),
            },
          },
          breadcrumbNode([
            ['Home', '/'],
            ['AI for business', '/ai/'],
            ['AI tools', '/ai/tools/'],
          ]),
          faqNode(FAQS)
        )}
      />
      <HomeFollow />
      <main className="bg-canvas">
        <section className="pt-28 pb-10 md:pt-36 md:pb-14">
          <div className={WRAP}>
            <p className="text-sm">
              <Link href="/ai/" className="!text-muted hover:!text-ink">
                ← AI for business
              </Link>
            </p>
            <h1 className="mt-5 max-w-4xl text-[clamp(2.3rem,5vw,4.2rem)] font-semibold leading-[1.0] tracking-[-0.045em] [text-wrap:balance]">
              AI tools for business, <span className="text-accent">and what each one is for.</span>
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted">
              {N} well-known tools sorted by the job they do, from the assistant most businesses start with to the AI already inside your store, books
              and support desk. Not a ranking, no paid placements; last checked {formatDay(CHECKED)}.
            </p>
            <nav aria-label="Jump to" className="mt-8 flex flex-wrap gap-2">
              <a href="#start" className="rounded-full bg-ink px-4 py-2 text-sm font-medium !text-canvas hover:bg-accent">
                Where to start
              </a>
              {AI_TOOL_GROUPS.map((g) => (
                <a
                  key={g.id}
                  href={`#${g.id}`}
                  className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-4 py-2 text-sm font-medium !text-ink hover:border-accent hover:!text-accent"
                >
                  <span className={`h-2 w-2 rounded-full ${TONES[g.id].split(' ')[0]}`} aria-hidden="true" />
                  {g.title}
                </a>
              ))}
            </nav>
          </div>
        </section>

        <section id="start" className="scroll-mt-28 border-y border-line bg-surface py-14 md:py-20">
          <div className={WRAP}>
            <SectionTitle eyebrow="Where to start" title="Most businesses need five things, not fifty tools.">
              The short answer to “which AI tools should we use?”, in the order that pays off.
            </SectionTitle>
            <ol className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
              {STARTER_KIT.map((s, i) => (
                <li key={s.title} className="rounded-2xl border border-line bg-canvas p-5">
                  <span className="grid h-7 w-7 place-items-center rounded-full bg-accent text-[12px] font-semibold text-canvas">{i + 1}</span>
                  <p className="mt-4 font-semibold leading-snug tracking-[-0.02em]">{s.title}</p>
                  <p className="mt-2 text-[14px] leading-relaxed text-muted">{s.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="py-14 md:py-20">
          <div className={WRAP}>
            <ToolGroups />
          </div>
        </section>

        <section className="border-y border-line bg-surface py-14 md:py-20">
          <div className={`${WRAP} grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:gap-16`}>
            <div>
              <SectionTitle eyebrow="Questions" title="Before you sign up for anything." />
              <div className="mt-8 flex flex-wrap gap-3">
                <Button href="/call/">Book a free 30-min call</Button>
                <Button href="/ai/" quiet>
                  AI for business
                </Button>
              </div>
            </div>
            <div className="divide-y divide-line border-y border-line">
              {FAQS.map(({ q, a }) => (
                <details key={q} className="group py-5">
                  <summary className="flex cursor-pointer list-none items-start justify-between gap-4 text-lg font-medium">
                    {q}
                    <span className="mt-1 text-faint transition-transform group-open:rotate-45" aria-hidden="true">
                      +
                    </span>
                  </summary>
                  <p className="mt-3 leading-relaxed text-muted">{a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <div className="pt-14 md:pt-20">
          <ClosingCall />
        </div>
      </main>
      <Footer cta={false} />
    </>
  );
}
