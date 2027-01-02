import { parseAsInteger, parseAsString } from "nuqs";

const urlOptions = { clearOnDefault: false };

export const businessAccountsParams = {
  page: parseAsInteger.withDefault(1).withOptions(urlOptions),
  search: parseAsString.withDefault(""),
  contractStatus: parseAsString.withDefault(""),
  limitStatus: parseAsString.withDefault(""),
  accountId: parseAsString.withDefault(""),
};
