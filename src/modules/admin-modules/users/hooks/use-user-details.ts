import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useParams } from "react-router";
import { toast } from "sonner";

import { parseApiError } from "@/shared/api/api-error";

import { blockUser, fetchUserDetails } from "../api/users.api";
import { mockUsers } from "../api/users.mock";
import { USER_STATUS_CONFIG } from "../constants/user-labels";

const isApiConfigured =
  Boolean(import.meta.env.VITE_API_URL) && import.meta.env.MODE !== "test";

export function useUserDetails() {
  const { userId } = useParams();
  const queryClient = useQueryClient();
  const query = useQuery({
    queryKey: ["admin-user", userId],
    queryFn: () => fetchUserDetails(userId ?? ""),
    enabled: isApiConfigured && Boolean(userId),
  });
  const user = isApiConfigured
    ? query.data
    : mockUsers.find((item) => item.id === userId);

  const mutation = useMutation({
    mutationFn: () => blockUser(userId ?? ""),
    onSuccess: async () => {
      toast.success("تم حظر المستخدم بنجاح");
      await queryClient.invalidateQueries({ queryKey: ["admin-user", userId] });
      await queryClient.invalidateQueries({ queryKey: ["admin-users"] });
    },
    onError: (error) => toast.error(parseApiError(error).message),
  });

  const currentStatus = user?.status ?? "active";
  return {
    user,
    isLoading: isApiConfigured && query.isLoading,
    isError: isApiConfigured && query.isError,
    isActive: currentStatus === "active",
    currentStatus,
    statusLabel:
      user?.statusLabel ?? USER_STATUS_CONFIG[currentStatus].shortLabel,
    loginMethodLabel: user?.loginMethodLabel ?? "",
    canBlock: isApiConfigured
      ? Boolean(user?.canBlock) && currentStatus !== "suspended"
      : currentStatus === "active",
    isBlocking: mutation.isPending,
    handleBlockUser: () => {
      if (!isApiConfigured) {
        toast.info("حظر المستخدم غير متاح حاليًا");
        return;
      }
      mutation.mutate();
    },
  };
}
