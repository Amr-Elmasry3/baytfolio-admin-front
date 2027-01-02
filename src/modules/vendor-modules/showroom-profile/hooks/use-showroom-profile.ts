import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { useQueryStates } from "nuqs";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import { parseApiError } from "@/shared/api/api-error";
import { toast } from "@/shared/lib/toast";

import {
  fetchShowroomProfile,
  updateShowroomProfile,
} from "../api/showroom-profile.api";
import { fetchShowroomContract } from "../api/showroom-contract.api";
import {
  applyVerification,
  fetchShowroomVerification,
} from "../api/showroom-verification.api";
import { showroomIdentitySchema } from "../schemas/showroom-identity.schema";
import { showroomProfileParams } from "../utils/showroom-profile-params";

import type {
  ShowroomIdentityValues,
  ShowroomTabKey,
} from "../types/showroom-profile.types";

const emptyValues: ShowroomIdentityValues = {
  showroomName: "",
  activityType: "",
  about: "",
  phone: "",
  whatsapp: "",
};

export const useShowroomProfile = () => {
  const [params, setParams] = useQueryStates(showroomProfileParams);
  const activeTab = params.tab;
  const queryClient = useQueryClient();

  const profileQuery = useQuery({
    queryKey: ["vendor-showroom-profile"],
    queryFn: fetchShowroomProfile,
  });
  const contractQuery = useQuery({
    queryKey: ["vendor-showroom-contract"],
    queryFn: fetchShowroomContract,
    enabled: activeTab === "contract",
  });
  const verificationQuery = useQuery({
    queryKey: ["vendor-showroom-verification"],
    queryFn: fetchShowroomVerification,
    enabled: activeTab === "verification",
  });

  const identityForm = useForm<ShowroomIdentityValues>({
    resolver: zodResolver(showroomIdentitySchema),
    defaultValues: emptyValues,
  });

  useEffect(() => {
    if (profileQuery.data) identityForm.reset(profileQuery.data.values);
    // Reset only when fresh profile data arrives.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [profileQuery.data]);

  const saveMutation = useMutation({
    mutationFn: updateShowroomProfile,
    onSuccess: async () => {
      toast.success("تم حفظ التعديلات بنجاح");
      await queryClient.invalidateQueries({
        queryKey: ["vendor-showroom-profile"],
      });
    },
    onError: (error) => toast.error(parseApiError(error).message),
  });

  const verificationMutation = useMutation({
    mutationFn: applyVerification,
    onSuccess: async () => {
      toast.success("تم إرسال طلب التوثيق بنجاح");
      await queryClient.invalidateQueries({
        queryKey: ["vendor-showroom-verification"],
      });
    },
    onError: (error) => toast.error(parseApiError(error).message),
  });

  return {
    activeTab,
    identityForm,
    profileQuery,
    contractQuery,
    verificationQuery,
    isDirty: identityForm.formState.isDirty,
    isSaving: saveMutation.isPending,
    isApplyingVerification: verificationMutation.isPending,
    onTabChange: (value: string) => {
      void setParams({ tab: value as ShowroomTabKey });
    },
    onCancelChanges: () => identityForm.reset(),
    onIdentitySubmit: (values: ShowroomIdentityValues) =>
      saveMutation.mutate(values),
    onApplyVerification: (month: number) => verificationMutation.mutate(month),
  };
};
