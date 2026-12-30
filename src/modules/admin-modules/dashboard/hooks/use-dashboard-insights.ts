import { useNavigate } from "react-router";
import { toast } from "@/shared/lib/toast";

export function useDashboardInsights() {
  const navigate = useNavigate();

  return {
    onShowAllShowrooms: () => void navigate("/admin/showrooms"),
    onShowAllActivities: () => toast.info("سجل العمليات الكامل قيد التطوير"),
    onShowAllContracts: () => void navigate("/admin/showrooms"),
  };
}
