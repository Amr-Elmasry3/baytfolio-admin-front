import { TableCell, TableRow } from "@/shared/components/common";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/shared/components/ui";
import { AvailabilityBadge, StatusBadge } from "../../atoms/rooms/room-badges";

import { ImageIcon, MoreVertical } from "lucide-react";
import { Link } from "react-router";

import type { RoomListItem } from "../../types/rooms.types";

interface RoomsTableRowProps {
  room: RoomListItem;
  onToggleStatus: (room: RoomListItem) => void;
  onDelete: (room: RoomListItem) => void;
}

export const RoomsTableRow = ({
  room,
  onToggleStatus,
  onDelete,
}: RoomsTableRowProps) => {
  return (
    <TableRow>
      <TableCell>
        <div className="flex items-center gap-3">
          {room.image ? (
            <img
              src={room.image}
              alt={room.name}
              className="size-12 shrink-0 rounded-lg object-cover"
            />
          ) : (
            <span className="flex size-12 shrink-0 items-center justify-center rounded-lg border border-border text-text-secondary">
              <ImageIcon className="size-5" />
            </span>
          )}
          <div className="min-w-0">
            <p className="font-bold text-text-primary">{room.name}</p>
            <p className="mt-0.5 text-[11px] text-text-secondary">
              {room.code}
            </p>
          </div>
        </div>
      </TableCell>

      <TableCell>
        <p className="font-medium text-text-primary">{room.category}</p>
        {room.subcategory && (
          <p className="mt-0.5 text-[11px] text-text-secondary">
            {room.subcategory}
          </p>
        )}
      </TableCell>

      <TableCell className="font-bold text-text-primary">
        {room.price} <span className="text-[11px] font-medium">ج.م</span>
      </TableCell>

      <TableCell>
        <AvailabilityBadge availability={room.availability} />
      </TableCell>

      <TableCell>
        <StatusBadge status={room.status} />
      </TableCell>

      <TableCell className="text-text-secondary">{room.updatedAt}</TableCell>

      <TableCell>
        <DropdownMenu>
          <DropdownMenuTrigger
            aria-label={`إجراءات ${room.name}`}
            className="flex size-9 items-center justify-center rounded-lg text-text-secondary transition-colors hover:bg-background"
          >
            <MoreVertical className="size-5" />
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem asChild>
              <Link to={`/vendor/rooms/create?edit=${room.id}`}>تعديل</Link>
            </DropdownMenuItem>
            <DropdownMenuItem onSelect={() => onToggleStatus(room)}>
              {room.status === "published" ? "إلغاء النشر" : "نشر"}
            </DropdownMenuItem>
            <DropdownMenuItem
              variant="destructive"
              onSelect={() => onDelete(room)}
            >
              حذف
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </TableCell>
    </TableRow>
  );
};
