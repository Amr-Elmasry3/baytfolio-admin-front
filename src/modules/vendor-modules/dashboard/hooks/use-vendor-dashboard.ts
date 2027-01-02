import { useQuery } from "@tanstack/react-query";
import { fetchVendorDashboard } from "../api/dashboard.api";

export const useVendorDashboard = () =>
  useQuery({
    queryKey: ["vendor-dashboard"],
    queryFn: fetchVendorDashboard,
  });
