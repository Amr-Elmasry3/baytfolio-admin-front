import {
  fetchCommercialAccounts,
  type CommercialAccount,
} from "./business-accounts.api";

export const fetchCommercialAccountById = async (
  id: string,
): Promise<CommercialAccount | null> => {
  let page = 1;
  let seen = 0;
  for (;;) {
    const result = await fetchCommercialAccounts({
      search: "",
      contractStatus: "",
      limitStatus: "",
      page,
      perPage: 100,
    });
    const found = result.items.find((item) => String(item.id) === id);
    if (found) return found;
    seen += result.items.length;
    if (result.items.length === 0 || seen >= result.total) return null;
    page += 1;
  }
};
