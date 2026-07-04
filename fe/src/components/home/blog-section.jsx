import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { BlogCard } from '@/components/shared/blog-card';
import { Button } from '@/components/ui/button';
import { DEVELOPER_TAGS } from '@/data/home-data';

export function BlogSection({ posts = [] }) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="blog" aria-labelledby="blog-heading" className="relative overflow-hidden bg-white py-16 lg:py-28">
      <div className="pointer-events-none absolute select-none" aria-hidden="true">
        <div
          className="absolute h-[600px] w-[600px] rounded-full opacity-50 lg:h-[932px] lg:w-[931px]"
            style={{ background: 'var(--blob-pink)', filter: 'blur(200px)', top: '292px', left: '1225px', transform: 'translateX(-50%)' }}
        />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={prefersReducedMotion ? undefined : 'hidden'}
          whileInView={prefersReducedMotion ? undefined : 'visible'}
          viewport={{ once: true, margin: '-80px' }}
          variants={{
            visible: { transition: { staggerChildren: 0.15 } },
          }}
        >
          <motion.div
            variants={{
              hidden: { opacity: 0, y: 24 },
              visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.21, 0.47, 0.32, 0.98] } },
            }}
            className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between"
          >
            <div>
              <span
                className="mb-3 inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1 text-[15px] font-medium uppercase leading-none tracking-wider text-primary"
              >
                <span className="h-[6px] w-[6px] rounded-full bg-primary" />
                BLOG & PENGUMUMAN
              </span>
              <h2 id="blog-heading" className="text-3xl font-bold leading-tight text-card-foreground sm:text-[40px]">
                Terbaru dari IGRS
              </h2>
            </div>
            <Link
              to="/blog"
              className="inline-flex shrink-0 items-center gap-2 text-lg font-semibold text-accent transition-all duration-200 hover:gap-3 sm:text-xl"
            >
              Lihat semua
              <ArrowRight className="h-4 w-4 text-accent sm:h-5 sm:w-5" />
            </Link>
          </motion.div>

          <motion.div
            variants={{
              visible: { transition: { staggerChildren: 0.1 } },
            }}
            className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
          >
            {posts.map((post) => (
              <motion.div
                key={post.id}
                variants={{
                  hidden: { opacity: 0, y: 16, scale: 0.98 },
                  visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.4, ease: [0.21, 0.47, 0.32, 0.98] } },
                }}
              >
                <BlogCard post={post} thumbnailSrc={post.thumbnail} />
              </motion.div>
            ))}
          </motion.div>

          <motion.div
            variants={{
              hidden: { opacity: 0, y: 32 },
              visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.21, 0.47, 0.32, 0.98] } },
            }}
            className="mt-16 rounded-[40px] bg-background shadow-[0_4px_4px_0px_rgba(7,110,35,0.07)] lg:mt-20"
          >
            <div className="flex flex-col lg:flex-row">
              <div className="flex-1 px-6 py-8 sm:px-10 sm:py-10 lg:px-14 lg:py-16">
                <div className="flex flex-col gap-6 sm:gap-8">
                  <span
                    className="inline-flex w-fit items-center rounded-[6px] bg-primary/20 px-3 py-1.5 text-xs font-semibold uppercase leading-none tracking-[0.08em] sm:px-4 sm:text-sm text-primary"
                  >
                    UNTUK DEVELOPER & PUBLISHER
                  </span>

                  <div className="flex flex-col gap-2">
                    <h3 className="text-4xl font-bold leading-tight text-muted-foreground sm:text-5xl lg:text-6xl">
                      Punya game?<br />
                      <span className="text-primary">Daftarkan</span> sekarang.
                    </h3>
                    <p className="max-w-lg text-base font-medium leading-relaxed text-muted-foreground sm:text-lg lg:text-xl">
                      Dapatkan rating resmi IGRS agar game Anda dapat didistribusikan secara legal di seluruh platform digital di Indonesia.
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-x-[18px] gap-y-3">
                    {DEVELOPER_TAGS.map((tag, i) => (
                      <span
                        key={tag}
                        className="inline-flex items-center gap-2 rounded-full border border-muted-foreground bg-white/5 px-3 py-1.5 text-xs text-muted-foreground sm:px-4 sm:py-2 sm:text-sm"
                        style={{ fontSize: i === 0 ? 12 : 11, lineHeight: '16px' }}
                      >
                        <svg width="12" height="12" viewBox="0 0 12 12" fill="none" className="text-accent">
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
                  className="w-full rounded-xl bg-primary px-8 py-5 text-base font-bold text-primary-foreground hover:brightness-90"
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
                  className="w-full rounded-xl border border-muted-foreground/20 bg-muted-foreground/5 px-8 py-5 text-base font-bold text-muted-foreground hover:bg-muted-foreground/10"
                >
                  <Link to="/rating" className="flex items-center justify-center gap-2">
                    <svg width="16" height="20" viewBox="0 0 16 20" fill="none">
                      <path d="M8 10V14M8 6.00999L8.01 6M15 10C15 14.9706 10.9706 19 6 19C3.5 19 1.24 17.91 0 16.17C0.999997 14.5 2 12.5 2 10C2 7.5 1 5.5 0 3.83C1.24 2.09 3.5 1 6 1C10.9706 1 15 5.02944 15 10Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    Lihat panduan pendaftaran
                  </Link>
                </Button>
                <p className="text-center text-xs text-muted-foreground/40 sm:text-sm">
                  Sudah punya akun?{' '}
                  <Link to="/login" className="font-medium text-primary underline underline-offset-2">
                    Masuk ke dashboard
                  </Link>
                </p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
