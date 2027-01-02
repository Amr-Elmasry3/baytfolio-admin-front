import { Badge } from "@/shared/components/ui";
import { ImageIcon } from "lucide-react";

interface RoomPreviewHeaderProps {
  title: string;
  image?: string;
  categoryLabel?: string;
  code?: string;
  name?: string;
}

export const RoomPreviewHeader = ({
  title,
  image,
  categoryLabel,
  code,
  name,
}: RoomPreviewHeaderProps) => (
  <>
    <div className="flex items-center justify-between gap-3">
      <h2 className="text-sm font-bold text-text-primary">{title}</h2>
      <Badge className="bg-primary/10 text-primary">مباشر</Badge>
    </div>
    {image ? (
      <img
        src={image}
        alt={name || title}
        className="mt-4 aspect-4/3 w-full rounded-xl object-cover"
      />
    ) : (
      <span className="mt-4 flex aspect-4/3 w-full items-center justify-center rounded-xl border border-border text-text-secondary">
        <ImageIcon className="size-8" />
      </span>
    )}
    <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-[11px]">
      <span className="rounded-md bg-background px-2 py-1 font-medium text-text-secondary">
        {categoryLabel || "—"}
      </span>
      <span className="text-text-secondary">{code || "—"}</span>
    </div>
    <h3 className="mt-2 font-bold text-text-primary">{name || "—"}</h3>
  </>
);
