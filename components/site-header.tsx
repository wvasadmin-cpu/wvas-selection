import Image from "next/image";

/** The official society website, linked from the public forms' headers. */
export const WVAS_HOME = "https://www.wellandvalleyartsociety.co.uk/";

export default function SiteHeader({ title, homeLink = false }: { title: string; homeLink?: boolean }) {
  return (
    <header className="site-header bg-primary border-b-[3px] border-secondary print:hidden">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-5 flex flex-wrap sm:flex-nowrap items-center gap-x-4 gap-y-3 sm:gap-5">
        <Image
          src="/wvas-mark.jpg"
          alt="Welland Valley Art Society"
          width={64}
          height={64}
          className="flex-shrink-0 bg-white object-contain p-1"
          priority
        />
        <div className="flex-1 min-w-0">
          <p className="site-header-kicker text-secondary text-[11px] tracking-[0.18em] uppercase mb-1">Welland Valley Art Society</p>
          <h1 className="site-header-title font-display text-xl sm:text-2xl text-primary-content font-normal leading-tight">
            {title}
          </h1>
        </div>
        {homeLink && (
          <a
            href={WVAS_HOME}
            className="order-first w-full text-right -mb-1 sm:order-none sm:w-auto sm:mb-0 flex-shrink-0 text-sm text-primary-content/85 underline underline-offset-4 decoration-primary-content/40 hover:text-primary-content hover:decoration-primary-content"
          >
            <span aria-hidden="true">←</span> <span className="hidden sm:inline">Back to </span>WVAS homepage
          </a>
        )}
      </div>
    </header>
  );
}
