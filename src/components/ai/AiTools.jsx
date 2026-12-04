import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { WRAP } from '../home-product/ProductHero';
import { SectionTitle } from '../home-product/ProductSections';
import { AI_TOOL_GROUPS, toolCount } from '../../data/aiTools';

// AI tools for business (data/aiTools.js): the full list on /ai/tools/ (ToolGroups) and a short preview on the /ai/ hub
// (AiToolsPreview). Names sit in a plain monogram tile rather than the makers' logos.

export const TONES = {
  assistants: 'bg-accent text-canvas',
  office: 'bg-sky-600 text-canvas',
  marketing: 'bg-rose-500 text-canvas',
  customers: 'bg-violet-600 text-canvas',
  store: 'bg-lime-600 text-canvas',
  search: 'bg-emerald-600 text-canvas',
  automation: 'bg-ink text-canvas',
  building: 'bg-amber-500 text-ink',
};

const dot = (id) => TONES[id].split(' ')[0];

const monogram = (name) =>
  name
    .split(/\s+/)
    .filter((w) => /^[A-Z0-9]/i.test(w) && !['in', 'and', 'of'].includes(w))
    .slice(0, 2)
    .map((w) => w[0].toUpperCase())
    .join('');

function Tool({ tool, tone }) {
  return (
    <li className="flex flex-col rounded-2xl border border-line bg-surface p-5">
      <div className="flex items-center gap-3">
        <span className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl text-sm font-semibold ${tone}`} aria-hidden="true">
          {monogram(tool.name)}
        </span>
        <div className="min-w-0">
          <h3 className="font-semibold leading-tight tracking-[-0.02em]">{tool.name}</h3>
          <p className="text-[13px] leading-snug text-faint">{tool.maker}</p>
        </div>
      </div>
      <p className="mt-4 text-[15px] leading-relaxed text-muted">{tool.what}</p>
      <p className="mt-4 text-[12px] font-medium uppercase tracking-[0.08em] text-faint">Used for</p>
      <ul className="mt-2 flex flex-wrap gap-1.5">
        {tool.uses.map((u) => (
          <li key={u} className="rounded-full bg-canvas px-2.5 py-1 text-[13px] text-ink/80 ring-1 ring-line">
            {u}
          </li>
        ))}
      </ul>
      {(tool.link || tool.url) && (
        <div className="mt-auto flex flex-wrap items-center justify-between gap-x-4 gap-y-1 pt-5 text-[14px]">
          {tool.link ? (
            <Link href={tool.link[0]} className="font-medium !text-accent underline-offset-4 hover:underline">
              {tool.link[1]} →
            </Link>
          ) : (
            <span />
          )}
          {tool.url && (
            <a
              href={tool.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 !text-muted hover:!text-ink"
              aria-label={`${tool.name} website (opens in a new tab)`}
            >
              Website <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          )}
        </div>
      )}
    </li>
  );
}

export function ToolGroups() {
  return (
    <div className="space-y-10 md:space-y-14">
      {AI_TOOL_GROUPS.map((g) => (
        <section key={g.id} id={g.id} aria-labelledby={`${g.id}-title`} className="scroll-mt-28 border-t border-line pt-6">
          <div className="grid gap-5 lg:grid-cols-[260px_1fr] lg:gap-10">
            <div>
              <h2 id={`${g.id}-title`} className="flex items-center gap-2 text-xl font-semibold tracking-[-0.02em]">
                <span className={`h-2.5 w-2.5 rounded-full ${dot(g.id)}`} aria-hidden="true" />
                {g.title}
              </h2>
              <p className="mt-2 text-[15px] leading-relaxed text-muted">{g.blurb}</p>
            </div>
            <ul className={`grid gap-3 sm:grid-cols-2 ${g.tools.length % 2 ? 'xl:grid-cols-3' : ''}`}>
              {g.tools.map((t) => (
                <Tool key={t.name} tool={t} tone={TONES[g.id]} />
              ))}
            </ul>
          </div>
        </section>
      ))}
    </div>
  );
}

// The hub's preview: each group with its tools' names, leading to the full list.
export default function AiToolsPreview() {
  return (
    <section id="ai-tools" className="scroll-mt-28 py-14 md:py-24">
      <div className={WRAP}>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionTitle eyebrow="Popular AI tools" title="The AI tools you hear about, and what they’re for.">
            {toolCount()} well-known tools sorted by the job they do in a business, from the assistant you start with to the AI inside your store and
            books.
          </SectionTitle>
          <Link
            href="/ai/tools/"
            className="inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 font-medium !text-canvas hover:bg-accent transition-colors"
          >
            See the full list →
          </Link>
        </div>
        <ul className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {AI_TOOL_GROUPS.map((g) => (
            <li key={g.id}>
              <Link href={`/ai/tools/#${g.id}`} className="group flex h-full flex-col rounded-2xl border border-line bg-surface p-5 !text-ink hover:border-accent">
                <span className="flex items-center gap-2 font-semibold tracking-[-0.02em] group-hover:text-accent">
                  <span className={`h-2.5 w-2.5 rounded-full ${dot(g.id)}`} aria-hidden="true" />
                  {g.title}
                </span>
                <span className="mt-2 text-[14px] leading-relaxed text-muted">{g.tools.map((t) => t.name).join(' · ')}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
