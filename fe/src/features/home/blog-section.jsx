import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useInView } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { BLOG_POSTS } from '@/data/home-data';
import { BlogCard } from '@/components/shared/blog-card';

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
    <section id="blog" aria-labelledby="blog-heading" className="relative overflow-hidden bg-white py-20 lg:py-28" ref={ref}>
      <div className="pointer-events-none absolute select-none" aria-hidden="true">
        <div
          className="absolute h-[932px] w-[931px] rounded-full opacity-50"
          style={{ background: '#FF8D87', filter: 'blur(387.8px)', top: '292px', left: '1225px', transform: 'translateX(-50%)' }}
        />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="mb-12 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between"
        >
          <div>
            <span
              className="mb-3 inline-flex items-center gap-2 rounded-full px-3 py-1 font-medium uppercase leading-none tracking-wider"
              style={{ background: 'rgba(35, 144, 139, 0.1)', color: '#23908B', fontSize: 15 }}
            >
              <span className="h-[6px] w-[6px] rounded-full" style={{ background: '#23908B' }} />
              BLOG & PENGUMUMAN
            </span>
            <h2 id="blog-heading" className="text-[40px] font-bold leading-tight" style={{ color: '#1A1C1E' }}>
              Terbaru dari IGRS
            </h2>
          </div>
          <Link
            to="/blog"
            className="inline-flex shrink-0 items-center gap-2 text-xl font-semibold transition-all duration-200 hover:gap-3"
            style={{ color: '#076E23' }}
          >
            Lihat semua
            <ArrowRight className="h-5 w-5" style={{ color: '#076E23' }} />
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
          style={{ borderRadius: 40, background: '#FDF8F1', boxShadow: '0px 4px 4px 0px rgba(7, 110, 35, 0.07)' }}
        >
          <div className="flex flex-col lg:flex-row">
            <div className="px-10 py-10 lg:px-16 lg:py-16" style={{ width: 1085, maxWidth: '100%' }}>
              <div className="flex flex-col gap-8">
                <span
                  className="inline-flex w-fit items-center px-4 py-1.5 text-sm font-semibold uppercase leading-none tracking-wider"
                  style={{ background: 'rgba(35, 144, 139, 0.2)', color: '#23908B', borderRadius: 6, letterSpacing: '0.08em' }}
                >
                  UNTUK DEVELOPER & PUBLISHER
                </span>

                <div className="flex flex-col gap-2">
                  <h3 className="text-5xl font-bold leading-tight sm:text-6xl" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", lineHeight: '60px', color: '#3F493D' }}>
                    Punya game?<br />
                    <span style={{ color: '#23908B' }}>Daftarkan</span> sekarang.
                  </h3>
                  <p className="max-w-lg text-xl font-medium leading-relaxed" style={{ color: '#3F493D' }}>
                    Dapatkan rating resmi IGRS agar game Anda dapat didistribusikan secara legal di seluruh platform digital di Indonesia.
                  </p>
                </div>

                <div className="flex flex-wrap gap-x-[18px] gap-y-3">
                  {DEVELOPER_TAGS.map((tag, i) => (
                    <span
                      key={tag}
                      className="inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm"
                      style={{
                        background: 'rgba(255, 255, 255, 0.05)',
                        borderColor: '#3F493D',
                        color: '#3F493D',
                        fontSize: i === 0 ? 13 : 12,
                        lineHeight: '16px',
                      }}
                    >
                      <svg width="12" height="12" viewBox="0 0 12 12" fill="none" style={{ color: '#076E23' }}>
                        <path d="M10 3L4.5 8.5L2 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex shrink-0 flex-col items-center justify-center gap-5 px-8 py-12" style={{ width: 370, borderLeft: '1px solid rgba(255,255,255,0.1)' }}>
              <Link
                to="/login"
                className="flex w-full items-center justify-center gap-2 rounded-xl px-6 py-4 text-xl font-bold text-white transition-all duration-200 hover:opacity-90"
                style={{ background: '#23908B' }}
              >
                <svg width="22" height="20" viewBox="0 0 22 20" fill="none">
                  <path d="M21 10H11M11 10L15 6M11 10L15 14M11 19C6.02944 19 2 14.9706 2 10C2 5.02944 6.02944 1 11 1" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                Daftarkan game saya
              </Link>
              <Link
                to="/rating-info"
                className="flex w-full items-center justify-center gap-2 rounded-xl border px-6 py-4 text-xl font-bold transition-all duration-200 hover:opacity-80"
                style={{
                  background: 'rgba(63, 73, 61, 0.05)',
                  borderColor: 'rgba(63, 73, 61, 0.1)',
                  color: 'rgba(63, 73, 61, 0.8)',
                }}
              >
                <svg width="16" height="20" viewBox="0 0 16 20" fill="none">
                  <path d="M8 10V14M8 6.00999L8.01 6M15 10C15 14.9706 10.9706 19 6 19C3.5 19 1.24 17.91 0 16.17C0.999997 14.5 2 12.5 2 10C2 7.5 1 5.5 0 3.83C1.24 2.09 3.5 1 6 1C10.9706 1 15 5.02944 15 10Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                Lihat panduan pendaftaran
              </Link>
              <p className="text-center text-sm" style={{ color: 'rgba(63, 73, 61, 0.4)' }}>
                Sudah punya akun?{' '}
                <Link to="/login" className="font-medium underline underline-offset-2" style={{ color: '#23908B' }}>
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
