import { RATING_DISPLAY } from "@/data/ratings-data";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

const SIZE_CLASSES = {
  xs: "text-[9px] h-auto px-1 py-0.5",
  sm: "text-xs h-auto px-2 py-1",
  md: "text-sm h-auto px-2.5 py-1",
};

export function RatingBadge({ rating, className, size = "sm" }) {
  const info = RATING_DISPLAY.find((r) => r.rating === rating);
  if (!info) return null;

  return (
    <Badge
      variant={rating}
      className={cn(
        "font-mono font-bold shrink-0",
        SIZE_CLASSES[size] || SIZE_CLASSES.sm,
        className
      )}
    >
      {rating}
    </Badge>
  );
}
