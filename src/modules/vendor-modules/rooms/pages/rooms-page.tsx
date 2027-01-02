import { PagesHeading, SharedPagination } from "@/shared/components/common";
import { RoomsFilters } from "../components/rooms/rooms-filters";
import { RoomsHeaderActions } from "../components/rooms/rooms-header-actions";
import { RoomsTable } from "../components/rooms/rooms-table";
import { useQueryStates } from "nuqs";
import { roomsListParams } from "../utils/rooms-params";
import { useRooms } from "../hooks/use-rooms";

export const RoomsPage = () => {
  const [params, setParams] = useQueryStates(roomsListParams);
  const { roomsQuery, categoriesQuery, statusMutation, deleteMutation } =
    useRooms();
  const data = roomsQuery.data;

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
          onDelete={(room) => deleteMutation.mutate(room.id)}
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
    </div>
  );
};
