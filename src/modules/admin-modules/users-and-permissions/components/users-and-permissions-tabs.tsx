import { Tabs, TabsList, TabsTrigger } from "@/shared/components/ui";
import { TabCount } from "@/shared/components/common";

import { useQueryStates } from "nuqs";
import { usersAndPermissionsParams } from "../utils/users-and-permissions-params";

import { usersAndPermissionsTabs } from "../constants/users-and-permissions-tabs.constants";
import { useQuery } from "@tanstack/react-query";
import { fetchRoles } from "../api/roles.api";

export const UsersAndPermissionsTabs = () => {
  const [{ tab }, setParams] = useQueryStates(usersAndPermissionsParams);
  const rolesQuery = useQuery({
    queryKey: ["admin-staff-roles"],
    queryFn: fetchRoles,
  });
  const counts: Record<string, number | null> = {
    users: null,
    permissions: rolesQuery.data?.length ?? 0,
  };

  return (
    <Tabs value={tab} className="pb-5">
      <TabsList className="sm:grid-cols-2">
        {usersAndPermissionsTabs.map(({ value, label, icon: Icon }) => (
          <TabsTrigger
            key={value}
            value={value}
            className="justify-center gap-2"
            onClick={() => {
              setParams({
                tab: value,
                page: 1,
                search: "",
                role: "all",
                status: "all",
              });
            }}
          >
            <Icon className="size-4" />
            {label}
            {counts[value] === null ? (
              <span className="flex size-5 items-center justify-center rounded-full bg-white font-inter text-[10px] text-primary">
                —
              </span>
            ) : (
              <TabCount count={counts[value]} />
            )}
          </TabsTrigger>
        ))}
      </TabsList>
    </Tabs>
  );
};
