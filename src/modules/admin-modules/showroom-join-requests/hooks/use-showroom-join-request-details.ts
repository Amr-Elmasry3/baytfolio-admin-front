import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "react-router";

import { parseApiError } from "@/shared/api/api-error";
import { toast } from "@/shared/lib/toast";

import { copyRequestReference } from "../utils/copy-reference";

import {
  fetchJoinRequest,
  updateJoinRequestStatus,
} from "../api/join-requests.api";
import {
  DEFAULT_REJECTION_REASON,
  REQUEST_DETAILS_ACTIVITY_CONFIG,
  REQUEST_DETAILS_STATUS_CONFIG,
} from "../constants/showroom-join-request-details.constants";
import type { ShowroomJoinRequestStatus } from "../types/showroom-join-requests.types";
import {
  buildSortedHistoryEvents,
  getProgressIndex,
  getStatusDescription,
} from "../utils/showroom-join-request-details.utils";

const isApiConfigured = Boolean(import.meta.env.VITE_API_URL);
export function useShowroomJoinRequestDetails(requestId?: string) {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const [statusOverride, setStatusOverride] =
    useState<ShowroomJoinRequestStatus | null>(null);
  const [internalNote, setInternalNote] = useState("");

  const {
    data: request,
    isPending,
    isError,
  } = useQuery({
    queryKey: ["showroom-join-request", requestId],
    queryFn: () => fetchJoinRequest(requestId!),
    enabled: Boolean(requestId) && isApiConfigured,
    retry: false,
  });

  const isDecided =
    request?.status === "approved" || request?.status === "rejected";
  const selectedStatus = isDecided
    ? request.status
    : (statusOverride ?? request?.status ?? "new");

  const mutation = useMutation({
    mutationFn: () => {
      const note =
        selectedStatus === "rejected" && !internalNote.trim()
          ? DEFAULT_REJECTION_REASON
          : internalNote.trim();
      return updateJoinRequestStatus(request!.id, selectedStatus, note);
    },
    onSuccess: async () => {
      toast.success("تم تحديث حالة الطلب بنجاح");
      await queryClient.invalidateQueries({
        queryKey: ["showroom-join-request", requestId],
      });
      await queryClient.invalidateQueries({
        queryKey: ["showroom-join-requests"],
      });
    },
    onError: (error) => toast.error(parseApiError(error).message),
  });

  const saveStatus = () => {
    if (!request || mutation.isPending) return;
    if (isDecided) {
      toast.info("لا يمكن تعديل حالة طلب تم حسمه مسبقًا");
      return;
    }
    if (!isApiConfigured) {
      toast.info("الخدمة غير متاحة حاليًا، حاول مرة أخرى لاحقًا");
      return;
    }
    mutation.mutate();
  };

  const isRejected = selectedStatus === "rejected";
  const isApproved = selectedStatus === "approved";
  const historyEvents = request ? buildSortedHistoryEvents(request) : [];
  const progressSteps = [
    { title: "طلب جديد", description: "تم استلامه عبر بوابة الانضمام" },
    { title: "قيد المراجعة", description: "قيد تدقيق الأهلية والمستندات" },
    {
      title: isRejected ? "مسار متوقف (مرفوض)" : "القرار النهائي",
      description: isRejected
        ? "لم يستوفِ الطلب الشروط المعتمدة"
        : isApproved
          ? "تم اعتماد الطلب بنجاح والانتقال لبدء التجهيز"
          : getStatusDescription(selectedStatus),
    },
  ];

  return {
    request,
    isPending,
    isError,
    selectedStatus,
    setStatusOverride,
    internalNote,
    setInternalNote,
    saveStatus,
    isDecided,
    isSavingStatus: mutation.isPending,
    isRejected,
    isApproved,
    statusConfig: REQUEST_DETAILS_STATUS_CONFIG[selectedStatus],
    activityConfig: request
      ? {
          ...REQUEST_DETAILS_ACTIVITY_CONFIG[request.activityType],
          label:
            request.activityLabel ??
            REQUEST_DETAILS_ACTIVITY_CONFIG[request.activityType].label,
        }
      : undefined,
    progressIndex: getProgressIndex(selectedStatus),
    progressSteps,
    historyEvents,
    rejectionEvent: historyEvents.find((e) => e.status === "rejected"),
    selectedStatusEvent: historyEvents.find((e) => e.status === selectedStatus),
    copyReference: () => request && copyRequestReference(request.reference),
    printRequest: () => window.print(),
    goBack: () => navigate("/admin/showroom-join-requests"),
    goToSetup: () =>
      request && navigate(`/admin/showroom-join-requests/${request.id}/setup`),
  };
}
