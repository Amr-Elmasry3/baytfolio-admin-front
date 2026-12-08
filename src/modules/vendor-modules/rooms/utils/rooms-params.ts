import { parseAsInteger, parseAsStringEnum } from "nuqs";

import { createRoomSteps } from "../constants/rooms.constants";

import type { CreateRoomStepKey } from "../types/rooms.types";

const urlOptions = { clearOnDefault: false };

export const roomsListParams = {
  page: parseAsInteger.withDefault(1).withOptions(urlOptions),
};

export const createRoomParams = {
  step: parseAsStringEnum<CreateRoomStepKey>(
    createRoomSteps.map((step) => step.value),
  )
    .withDefault("basic")
    .withOptions(urlOptions),
};
