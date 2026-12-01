import Link from 'next/link'

interface Props {
  lang: string
  title: string
  subtitle: string
  cta: string
}

export default function NotFoundView({ lang, title, subtitle, cta }: Props) {
  return (
    <section className="min-h-screen flex items-center justify-center px-6 pt-32 pb-24 bg-primary text-ink">
      <div className="max-w-xl text-center">
        <p className="text-gold text-xs tracking-[0.3em] uppercase font-sans mb-6">404</p>
        <h1 className="font-serif text-4xl md:text-5xl leading-tight mb-4">{title}</h1>
        <p className="text-ink/75 text-base leading-relaxed mb-10">{subtitle}</p>
        <Link
          href={`/${lang}`}
          className="inline-block bg-btn text-btn-text px-8 py-4 text-sm tracking-wider hover:bg-btn-hover transition-colors duration-300 cursor-pointer"
        >
          {cta}
        </Link>
      </div>
    </section>
  )
}
