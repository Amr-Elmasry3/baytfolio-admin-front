import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useQueryStates } from "nuqs";
import { toast } from "@/shared/lib/toast";
import { parseApiError } from "@/shared/api/api-error";
import {
  deleteRoom,
  fetchRoomCategories,
  fetchRooms,
  setRoomStatus,
} from "../api/rooms.api";
import { roomsListParams } from "../utils/rooms-params";

export const useRooms = () => {
  const [params] = useQueryStates(roomsListParams);
  const queryClient = useQueryClient();
  const roomsQuery = useQuery({
    queryKey: [
      "vendor-rooms",
      params.page,
      params.search,
      params.category,
      params.status,
    ],
    queryFn: () => fetchRooms(params),
  });
  const categoriesQuery = useQuery({
    queryKey: ["vendor-room-categories"],
    queryFn: fetchRoomCategories,
  });
  const invalidate = () =>
    void queryClient.invalidateQueries({
      queryKey: ["vendor-rooms"],
      refetchType: "all",
    });
  const statusMutation = useMutation({
    mutationFn: ({ id, published }: { id: string; published: boolean }) =>
      setRoomStatus(id, published),
    onSuccess: (_d, v) => {
      toast.success(
        v.published ? "تم نشر الغرفة بنجاح" : "تم إلغاء نشر الغرفة بنجاح",
      );
      invalidate();
    },
    onError: (e) => toast.error(parseApiError(e).message),
  });
  const deleteMutation = useMutation({
    mutationFn: deleteRoom,
    onSuccess: () => {
      toast.success("تم حذف الغرفة بنجاح");
      invalidate();
    },
    onError: (e) => toast.error(parseApiError(e).message),
  });
  return {
    params,
    roomsQuery,
    categoriesQuery,
    statusMutation,
    deleteMutation,
  };
};
