import { Tabs, TabsList, TabsTrigger } from "@/shared/components/ui";
import { TabCount } from "@/shared/components/common";

import { useQueryStates } from "nuqs";

import { promotionsParams } from "../utils/promotions-params";

import { promotionsTabs } from "../constants/promotions.constants";
import { usePromotions } from "../hooks/use-promotions";

export const PromotionsTabs = () => {
  const [{ tab }, setParams] = useQueryStates(promotionsParams);
  const { activeCount, pendingCount } = usePromotions();
  const counts: Record<string, number | null> = {
    current: activeCount,
    requests: pendingCount,
  };

  return (
    <Tabs value={tab} className="pb-5">
      <TabsList className="grid sm:grid-cols-3">
        {promotionsTabs.map(({ value, label, icon: Icon }) => {
          return (
            <TabsTrigger
              key={value}
              value={value}
              onClick={() => {
                setParams({
                  tab: value,
                  page: 1,
                  search: "",
                  type: "all",
                  status: "all",
                });
              }}
            >
              <Icon className="size-4" />

              {label}

              {typeof counts[value] === "number" && (
                <TabCount count={counts[value]} />
              )}
            </TabsTrigger>
          );
        })}
      </TabsList>
    </Tabs>
  );
};
