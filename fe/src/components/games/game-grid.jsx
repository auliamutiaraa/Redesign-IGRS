import { motion } from 'motion/react';
import { GridGameCard } from '@/components/shared/game-card';
import { EmptyState } from '@/components/shared/empty-state';
import { SearchX } from 'lucide-react';

export function GameGrid({ games }) {
  if (games.length === 0) {
    return (
      <EmptyState
        icon={SearchX}
        title="Tidak ada game ditemukan"
        description="Coba ubah filter rating atau platform yang kamu pilih"
      />
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="grid grid-cols-1 gap-4 md:grid-cols-3 md:gap-6"
    >
      {games.map((game, i) => (
        <motion.div
          key={game.id}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: i * 0.05 }}
        >
          <GridGameCard game={game} />
        </motion.div>
      ))}
    </motion.div>
  );
}
