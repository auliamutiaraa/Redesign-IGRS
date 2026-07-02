import { Link } from 'react-router-dom';
import { Clock, ArrowRight } from 'lucide-react';
import { formatDate } from '@/lib/utils';

const CATEGORY_STYLES = {
  Panduan: { bg: '#E8EAF6', text: '#1A365D' },
  Rekomendasi: { bg: '#E6F7EF', text: 'var(--accent)' },
  Edukasi: { bg: '#F3E5F5', text: '#4A148C' },
  Pengumuman: { bg: '#E6F7EF', text: 'var(--accent)' },
};

const AUTHOR_BADGE_COLORS = {
  'Tim IGRS': 'var(--accent)',
  'Redaksi IGRS': 'var(--accent)',
  'Panel IGRS': '#4A148C',
};

function getInitials(name) {
  return name
    .split(' ')
    .map((w) => w[0])
    .join('')
    .slice(0, 2);
}

export function BlogCard({ post, thumbnailSrc }) {
  const catStyle = CATEGORY_STYLES[post.category] ?? CATEGORY_STYLES.Panduan;
  const badgeColor = AUTHOR_BADGE_COLORS[post.author] ?? 'var(--accent)';
  const formattedDate = formatDate(post.date, { month: 'short' });

  return (
    <Link
      to={`/blog/${post.slug}`}
      aria-label={`Baca artikel: ${post.title}`}
      className="group block h-full"
    >
      <article
        className="flex h-full flex-col overflow-hidden rounded-2xl border bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
        style={{ borderColor: 'rgba(191, 202, 186, 0.3)' }}
      >
        <div className="relative shrink-0 overflow-hidden bg-[#EEEEF0] aspect-16/10 sm:aspect-video">
          {thumbnailSrc ? (
            <img
              src={thumbnailSrc}
              alt=""
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              loading="lazy"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center bg-linear-to-br from-[#144f57] to-[#00bfa5]/50">
              <span className="text-4xl font-bold text-white/30">{post.category[0]}</span>
            </div>
          )}

          <div className="absolute inset-0 bg-black/15" />

          <div
            className="absolute bottom-3 left-3 flex items-center gap-1.5 rounded px-2 py-1"
            style={{ background: 'rgba(0,0,0,0.4)', backdropFilter: 'blur(6px)' }}
          >
            <Clock className="h-2.5 w-2.5 text-white" />
            <span className="text-xs font-bold leading-none text-white">{post.readTime}</span>
          </div>
        </div>

        <div className="flex flex-1 flex-col px-6 pb-6 pt-6 sm:px-8 sm:pb-8 sm:pt-8">
          <div className="mb-4 flex items-center gap-3">
            <span
              className="inline-block px-3 py-1 font-bold uppercase"
              style={{ background: catStyle.bg, color: catStyle.text, borderRadius: 4, fontSize: 13, lineHeight: '15px', letterSpacing: '0.0385em' }}
            >
              {post.category}
            </span>
            <span style={{ color: 'rgba(63, 73, 61, 0.6)', fontSize: 13, lineHeight: '16px' }}>
              {formattedDate}
            </span>
          </div>

          <h3
            className="mb-8 text-xl font-bold line-clamp-2 transition-colors duration-200 group-hover:text-accent sm:text-2xl"
            style={{ color: 'var(--card-foreground)', lineHeight: '25px' }}
          >
            {post.title}
          </h3>

          <div className="mt-auto border-t pt-6" style={{ borderColor: 'rgba(191, 202, 186, 0.3)' }}>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span
                  className="flex h-7 w-7 items-center justify-center rounded-full text-xs font-bold text-white sm:h-8 sm:w-8"
                  style={{ background: badgeColor }}
                >
                  {getInitials(post.author)}
                </span>
                <span className="text-xs font-bold sm:text-sm" style={{ color: 'var(--card-foreground)', lineHeight: '16px' }}>
                  {post.author}
                </span>
              </div>
              <span
                className="flex items-center gap-1 text-sm font-normal transition-all duration-200 group-hover:gap-1.5 sm:text-[15px]"
                style={{ color: 'var(--accent)', lineHeight: '20px' }}
              >
                Baca selengkapnya
                <ArrowRight className="h-2.5 w-2.5" style={{ color: 'var(--accent)' }} />
              </span>
            </div>
          </div>
        </div>
      </article>
    </Link>
  );
}
