import { Badge } from "@/shared/components/ui";

import { Pencil, Trash2 } from "lucide-react";

import type { RoomComponentItem } from "../types/rooms.types";

interface RoomComponentRowProps {
  component: RoomComponentItem;
}

export const RoomComponentRow = ({ component }: RoomComponentRowProps) => {
  return (
    <article className="rounded-xl border border-border-subtle bg-background/60 p-4">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h3 className="font-bold text-text-primary">{component.name}</h3>
          <p className="mt-0.5 text-[11px] font-medium text-primary">
            الكمية: {component.quantity}
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            aria-label={`تعديل ${component.name}`}
            className="flex size-8 items-center justify-center rounded-lg border border-border bg-white text-text-secondary"
          >
            <Pencil className="size-4" />
          </button>
          <button
            type="button"
            aria-label={`حذف ${component.name}`}
            className="flex size-8 items-center justify-center rounded-lg border border-border bg-white text-destructive"
          >
            <Trash2 className="size-4" />
          </button>
        </div>
      </div>

      <p className="mt-2 text-xs leading-5 text-text-secondary">
        {component.description}
      </p>

      <div className="mt-3 flex flex-wrap gap-2">
        {component.attributes.map((attribute) => (
          <Badge
            key={attribute}
            className="bg-white px-2.5 py-1 text-[11px] font-medium text-text-secondary"
          >
            {attribute}
          </Badge>
        ))}
      </div>
    </article>
  );
};
