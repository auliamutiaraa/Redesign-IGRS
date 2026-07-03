import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useInView } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { BLOG_POSTS } from '@/data/home-data';
import { BlogCard } from '@/components/shared/blog-card';
import { Button } from '@/components/ui/button';

const BLOG_THUMBNAILS = [
  '/images/icons/Gemini_Generated_Image_1ki8ih1ki8ih1ki8.png',
  '/images/games/Terraria Community Forums.jpeg',
  '/images/games/GENSHIN.jpeg',
];

const DEVELOPER_TAGS = [
  'Proses online, tanpa tatap muka',
  'Sertifikat digital resmi',
  'Diakui Google Play & App Store',
  'Dukungan tim IGRS',
];

export function BlogSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="blog" aria-labelledby="blog-heading" className="relative overflow-hidden bg-white py-16 lg:py-28" ref={ref}>
      <div className="pointer-events-none absolute select-none" aria-hidden="true">
        <div
          className="absolute h-[600px] w-[600px] rounded-full opacity-50 lg:h-[932px] lg:w-[931px]"
          style={{ background: '#FF8D87', filter: 'blur(200px)', top: '292px', left: '1225px', transform: 'translateX(-50%)' }}
        />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between"
        >
          <div>
            <span
              className="mb-3 inline-flex items-center gap-2 rounded-full px-3 py-1 font-medium uppercase leading-none tracking-wider"
              style={{ background: 'color-mix(in srgb, var(--primary) 10%, transparent)', color: 'var(--primary)', fontSize: 15 }}
            >
              <span className="h-[6px] w-[6px] rounded-full" style={{ background: 'var(--primary)' }} />
              BLOG & PENGUMUMAN
            </span>
            <h2 id="blog-heading" className="text-3xl font-bold leading-tight sm:text-[40px]" style={{ color: 'var(--card-foreground)' }}>
              Terbaru dari IGRS
            </h2>
          </div>
          <Link
            to="/blog"
            className="inline-flex shrink-0 items-center gap-2 text-lg font-semibold transition-all duration-200 hover:gap-3 sm:text-xl"
            style={{ color: 'var(--accent)' }}
          >
            Lihat semua
            <ArrowRight className="h-4 w-4 sm:h-5 sm:w-5" style={{ color: 'var(--accent)' }} />
          </Link>
        </motion.div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {BLOG_POSTS.map((post, i) => (
            <motion.div
              key={post.id}
              initial={{ opacity: 0, y: 24 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 + i * 0.1 }}
            >
              <BlogCard post={post} thumbnailSrc={BLOG_THUMBNAILS[i]} />
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 32 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-16 lg:mt-20"
          style={{ borderRadius: 40, background: 'var(--background)', boxShadow: '0px 4px 4px 0px rgba(7, 110, 35, 0.07)' }}
        >
          <div className="flex flex-col lg:flex-row">
            <div className="flex-1 px-6 py-8 sm:px-10 sm:py-10 lg:px-14 lg:py-16">
              <div className="flex flex-col gap-6 sm:gap-8">
                <span
                  className="inline-flex w-fit items-center px-3 py-1.5 text-xs font-semibold uppercase leading-none tracking-wider sm:px-4 sm:text-sm"
                  style={{ background: 'color-mix(in srgb, var(--primary) 20%, transparent)', color: 'var(--primary)', borderRadius: 6, letterSpacing: '0.08em' }}
                >
                  UNTUK DEVELOPER & PUBLISHER
                </span>

                <div className="flex flex-col gap-2">
                  <h3 className="text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl" style={{ color: 'var(--muted-foreground)' }}>
                    Punya game?<br />
                    <span style={{ color: 'var(--primary)' }}>Daftarkan</span> sekarang.
                  </h3>
                  <p className="max-w-lg text-base font-medium leading-relaxed sm:text-lg lg:text-xl" style={{ color: 'var(--muted-foreground)' }}>
                    Dapatkan rating resmi IGRS agar game Anda dapat didistribusikan secara legal di seluruh platform digital di Indonesia.
                  </p>
                </div>

                <div className="flex flex-wrap gap-x-[18px] gap-y-3">
                  {DEVELOPER_TAGS.map((tag, i) => (
                    <span
                      key={tag}
                      className="inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs sm:px-4 sm:py-2 sm:text-sm"
                      style={{
                        background: 'rgba(255, 255, 255, 0.05)',
                        borderColor: 'var(--muted-foreground)',
                        color: 'var(--muted-foreground)',
                        fontSize: i === 0 ? 12 : 11,
                        lineHeight: '16px',
                      }}
                    >
                      <svg width="12" height="12" viewBox="0 0 12 12" fill="none" style={{ color: 'var(--accent)' }}>
                        <path d="M10 3L4.5 8.5L2 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex shrink-0 flex-col items-center justify-center gap-4 border-t border-white/20 px-6 py-10 sm:px-8 sm:py-12 lg:border-t-0 lg:border-l lg:px-10 lg:py-14 lg:w-[340px]">
              <Button
                asChild
                className="w-full rounded-xl bg-[var(--primary)] px-6 py-6 text-lg font-bold text-white hover:brightness-90"
              >
                <Link to="/login" className="flex items-center justify-center gap-2">
                  <svg width="22" height="20" viewBox="0 0 22 20" fill="none">
                    <path d="M21 10H11M11 10L15 6M11 10L15 14M11 19C6.02944 19 2 14.9706 2 10C2 5.02944 6.02944 1 11 1" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  Daftarkan game saya
                </Link>
              </Button>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="w-full rounded-xl border px-6 py-6 text-lg font-bold"
                style={{
                  background: 'color-mix(in srgb, var(--muted-foreground) 5%, transparent)',
                  borderColor: 'color-mix(in srgb, var(--muted-foreground) 10%, transparent)',
                  color: 'color-mix(in srgb, var(--muted-foreground) 80%, transparent)',
                }}
              >
                <Link to="/rating-info" className="flex items-center justify-center gap-2">
                  <svg width="16" height="20" viewBox="0 0 16 20" fill="none">
                    <path d="M8 10V14M8 6.00999L8.01 6M15 10C15 14.9706 10.9706 19 6 19C3.5 19 1.24 17.91 0 16.17C0.999997 14.5 2 12.5 2 10C2 7.5 1 5.5 0 3.83C1.24 2.09 3.5 1 6 1C10.9706 1 15 5.02944 15 10Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  Lihat panduan pendaftaran
                </Link>
              </Button>
              <p className="text-center text-xs sm:text-sm" style={{ color: 'color-mix(in srgb, var(--muted-foreground) 40%, transparent)' }}>
                Sudah punya akun?{' '}
                <Link to="/login" className="font-medium underline underline-offset-2" style={{ color: 'var(--primary)' }}>
                  Masuk ke dashboard
                </Link>
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
