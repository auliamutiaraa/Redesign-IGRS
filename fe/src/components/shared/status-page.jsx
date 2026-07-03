import { Link } from 'react-router-dom';

/**
 * Reusable layout untuk halaman status (404, under development, dll.)
 * Konsisten dengan design system IGRS.
 */
export default function StatusPage({ icon: Icon, title, descriptions, footnote, buttonText, buttonTo = '/' }) {
  return (
    <div className="relative flex min-h-screen flex-col overflow-x-hidden bg-white">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(35,144,139,0.06)_0%,transparent_70%)]" />

      <main className="relative z-10 grid flex-1 place-items-center px-4 pt-[76px] pb-12 sm:px-6 lg:pt-[100px]">
        <div className="w-full max-w-5xl rounded-[32px] bg-white px-10 py-5 text-center shadow-[0_10px_64px_rgba(0,0,0,0.12)] ring-1 ring-foreground/5 sm:px-14 sm:py-7">
          <div className="mx-auto mb-8 h-[3px] w-16 rounded-full bg-gradient-to-r from-[#23908B] to-[#7CD1B9]" />

          <div className="mx-auto mb-8 flex h-24 w-24 items-center justify-center rounded-full bg-gradient-to-br from-[rgba(35,144,139,0.12)] to-[rgba(35,144,139,0.05)] ring-1 ring-inset ring-[rgba(35,144,139,0.15)]">
            <Icon className="h-12 w-12 text-[#23908B]" />
          </div>

          <h1 className="mb-5 text-3xl font-bold leading-tight text-[#1A1C1E] sm:text-4xl">
            {title}
          </h1>

          <div className="mx-auto max-w-2xl space-y-3">
            {descriptions.map((text, i) => (
              <p key={i} className="text-base leading-relaxed text-[#3F493D] sm:text-lg">
                {text}
              </p>
            ))}
          </div>

          {footnote && (
            <p className="mx-auto mt-8 text-base leading-relaxed text-[#6F7A6C]">
              {footnote}
            </p>
          )}

          <Link
            to={buttonTo}
            className="mt-8 inline-flex h-12 items-center justify-center rounded-full bg-[#23908B] px-8 text-base font-bold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md hover:opacity-90 active:translate-y-0 sm:text-lg"
          >
            {buttonText}
          </Link>
        </div>
      </main>
    </div>
  );
}
