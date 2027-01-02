import { useState } from "react";
import {
  BtnV2,
  PagesHeading,
  SharedPagination,
} from "@/shared/components/common";
import {
  AlertDialog,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/shared/components/ui";
import { RoomsFilters } from "../components/rooms/rooms-filters";
import { RoomsHeaderActions } from "../components/rooms/rooms-header-actions";
import { RoomsTable } from "../components/rooms/rooms-table";
import { useQueryStates } from "nuqs";
import { roomsListParams } from "../utils/rooms-params";
import { useRooms } from "../hooks/use-rooms";
import type { RoomListItem } from "../types/rooms.types";

export const RoomsPage = () => {
  const [params, setParams] = useQueryStates(roomsListParams);
  const { roomsQuery, categoriesQuery, statusMutation, deleteMutation } =
    useRooms();
  const data = roomsQuery.data;
  const [roomToDelete, setRoomToDelete] = useState<RoomListItem | null>(null);

  const confirmDelete = () => {
    if (!roomToDelete) return;
    deleteMutation.mutate(roomToDelete.id, {
      onSuccess: () => setRoomToDelete(null),
    });
  };

  return (
    <div>
      <PagesHeading
        title="الغرف"
        description="إدارة الغرف التي تظهر للعملاء على BaytFolio."
      >
        <RoomsHeaderActions
          used={data?.capacityUsed ?? null}
          total={data?.capacityTotal ?? null}
        />
      </PagesHeading>

      <div className="space-y-4">
        <RoomsFilters
          categories={categoriesQuery.data ?? []}
          total={data?.total ?? 0}
        />
        <RoomsTable
          rooms={data?.rooms ?? []}
          isLoading={roomsQuery.isLoading}
          isError={roomsQuery.isError}
          onRetry={() => void roomsQuery.refetch()}
          onToggleStatus={(room) =>
            statusMutation.mutate({
              id: room.id,
              published: room.status !== "published",
            })
          }
          onDelete={setRoomToDelete}
        />
      </div>

      <SharedPagination
        paginationLabel="غرفة"
        currentPage={params.page}
        totalItems={data?.total ?? 0}
        pageSize={10}
        onPageChange={(page) => {
          void setParams({ page });
        }}
        className="pt-4"
      />

      <AlertDialog
        open={roomToDelete !== null}
        onOpenChange={(open) => {
          if (!open) setRoomToDelete(null);
        }}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>حذف الغرفة</AlertDialogTitle>
            <AlertDialogDescription>
              هل أنت متأكد أنك تريد حذف غرفة «{roomToDelete?.name}»؟ لا يمكن
              التراجع عن هذا الإجراء.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <BtnV2
              type="button"
              variant="outline"
              disabled={deleteMutation.isPending}
              onClick={() => setRoomToDelete(null)}
            >
              إلغاء
            </BtnV2>
            <BtnV2
              type="button"
              variant="destructive"
              disabled={deleteMutation.isPending}
              onClick={confirmDelete}
            >
              {deleteMutation.isPending ? "جاري الحذف..." : "حذف الغرفة"}
            </BtnV2>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
};
