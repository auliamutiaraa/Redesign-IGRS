import { Button } from "@/components/ui/button";
import { Gamepad2 } from "lucide-react";

export function EmptyState({ icon: Icon = Gamepad2, title, description, action }) {
  return (
    <div className="flex flex-col items-center justify-center py-16 text-center">
      <Icon className="mx-auto mb-4 h-10 w-10 text-muted-foreground" />
      {title && <p className="mb-2 text-sm font-semibold text-card-foreground">{title}</p>}
      {description && (
        <p className="mb-4 text-xs text-muted-foreground">{description}</p>
      )}
      {action && (
        <Button variant="outline" onClick={action.onClick}>
          {action.label}
        </Button>
      )}
    </div>
  );
}
