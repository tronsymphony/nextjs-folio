import { Blocks, Tile, VARIANTS } from '../../../components/LogoVariants';

// Logo directions side by side: in a header bar, large, on dark, and at favicon size. Not linked, kept out of search.

export const metadata = {
  title: 'Lab: logo',
  robots: { index: false, follow: false },
};

const ICONS = { cursor: null, slash: null, tile: Tile, blocks: Blocks };

export default function LabLogo() {
  return (
    <main className="bg-canvas pt-28 pb-24">
      <div className="mx-auto max-w-[1100px] px-5 sm:px-8">
        <h1 className="text-3xl font-semibold tracking-[-0.03em]">Logo directions</h1>
        <p className="mt-2 text-muted">Each in a header bar, large, on dark, and as a favicon.</p>
        <div className="mt-10 space-y-6">
          {VARIANTS.map(({ id, name, note, Logo }) => {
            const Icon = ICONS[id];
            return (
              <section key={id} className="overflow-hidden rounded-3xl border border-line bg-surface">
                <div className="flex items-baseline justify-between gap-4 border-b border-line px-6 py-4">
                  <h2 className="font-semibold">{name}</h2>
                  <p className="text-sm text-muted">{note}</p>
                </div>
                <div className="flex h-[72px] items-center justify-between border-b border-line bg-canvas px-6">
                  <Logo size={21} />
                  <span className="flex gap-6 text-[15px] text-muted">
                    <span>Work</span>
                    <span>Pricing</span>
                    <span className="rounded-full bg-ink px-4 py-1.5 text-canvas">Book a call</span>
                  </span>
                </div>
                <div className="grid md:grid-cols-[1.4fr_1fr_auto]">
                  <div className="flex items-center px-6 py-12">
                    <Logo size={56} />
                  </div>
                  <div className="flex items-center bg-ink px-6 py-12 text-canvas">
                    <Logo size={34} dark />
                  </div>
                  <div className="flex items-center gap-3 px-6 py-12">
                    {Icon ? (
                      <>
                        <Icon size={32} />
                        <Icon size={16} />
                      </>
                    ) : (
                      <span className="text-sm text-faint">Favicon stays the “c” tile</span>
                    )}
                  </div>
                </div>
              </section>
            );
          })}
        </div>
      </div>
    </main>
  );
}
