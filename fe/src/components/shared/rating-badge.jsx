import { RATING_DISPLAY } from "@/data/ratings-data";
import { cn } from "@/lib/utils";

const RATING_STYLES = {
  'SU': 'text-green-700 bg-green-100 border-green-300',
  '7+': 'text-blue-700 bg-blue-100 border-blue-300',
  '13+': 'text-yellow-700 bg-yellow-100 border-yellow-300',
  '15+': 'text-orange-700 bg-orange-100 border-orange-300',
  '18+': 'text-red-700 bg-red-100 border-red-300',
};

export function RatingBadge({ rating, className, size = "sm" }) {
  const info = RATING_DISPLAY.find((r) => r.rating === rating);
  if (!info) return null;

  const sizeClasses = {
    xs: "text-[9px] px-1 py-0.5",
    sm: "text-xs px-2 py-1",
    md: "text-sm px-2.5 py-1",
  };

  return (
    <span
      className={cn(
        "font-mono font-bold border shrink-0",
        sizeClasses[size] || sizeClasses.sm,
        RATING_STYLES[rating] || '',
        className
      )}
    >
      {rating}
    </span>
  );
}
