import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/shared/components/common";
import { BtnV2 } from "@/shared/components/common";
import { RoomsTableRow } from "./rooms-table-row";
import type { RoomListItem } from "../../types/rooms.types";

const tableHeadings = [
  "الغرفة",
  "التصنيف",
  "السعر",
  "التوفر",
  "الحالة",
  "آخر تحديث",
  "الإجراءات",
];

interface RoomsTableProps {
  rooms: RoomListItem[];
  isLoading: boolean;
  isError: boolean;
  onRetry: () => void;
  onToggleStatus: (room: RoomListItem) => void;
  onDelete: (room: RoomListItem) => void;
}

export const RoomsTable = ({
  rooms,
  isLoading,
  isError,
  onRetry,
  onToggleStatus,
  onDelete,
}: RoomsTableProps) => (
  <Table>
    <TableHeader>
      <TableRow>
        {tableHeadings.map((heading) => (
          <TableHead key={heading}>{heading}</TableHead>
        ))}
      </TableRow>
    </TableHeader>
    <TableBody>
      {isLoading ? (
        <TableRow>
          <TableCell colSpan={7} className="py-10 text-center">
            جاري تحميل الغرف...
          </TableCell>
        </TableRow>
      ) : isError ? (
        <TableRow>
          <TableCell colSpan={7} className="py-10 text-center">
            <p className="mb-3">تعذر تحميل الغرف حاليًا</p>
            <BtnV2 type="button" variant="white" onClick={onRetry}>
              إعادة المحاولة
            </BtnV2>
          </TableCell>
        </TableRow>
      ) : rooms.length === 0 ? (
        <TableRow>
          <TableCell colSpan={7} className="py-10 text-center">
            لا يوجد حاليًا
          </TableCell>
        </TableRow>
      ) : (
        rooms.map((room) => (
          <RoomsTableRow
            key={room.id}
            room={room}
            onToggleStatus={onToggleStatus}
            onDelete={onDelete}
          />
        ))
      )}
    </TableBody>
  </Table>
);
