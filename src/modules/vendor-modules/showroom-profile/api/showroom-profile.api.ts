import { httpClient } from "@/shared/api/http-client";
import { rec, text } from "../utils/api-helpers";
import type {
  ShowroomIdentityValues,
  ShowroomProfile,
} from "../types/showroom-profile.types";

export const fetchShowroomProfile = async (): Promise<ShowroomProfile> => {
  const { data } = await httpClient.get("/v1/vendor/showroom");
  const item = rec(rec(data).data);
  const showroom = Object.keys(rec(item.showroom)).length
    ? rec(item.showroom)
    : item;
  const business = rec(showroom.businessType);
  const activityLabel = text(business.name) || text(showroom.activityType);
  return {
    values: {
      showroomName: text(showroom.name),
      activityType: activityLabel,
      about: text(showroom.bio) || text(showroom.about),
      phone: text(showroom.phone),
      whatsapp: text(showroom.whatsapp),
    },
    activityLabel,
    logo: text(showroom.logo) || null,
    coverImage: text(showroom.coverImage) || text(showroom.cover) || null,
  };
};

export const updateShowroomProfile = async (values: ShowroomIdentityValues) => {
  await httpClient.post("/v1/vendor/showroom/update", {
    name: values.showroomName,
    phone: values.phone,
    whatsapp: values.whatsapp,
    bio: values.about,
  });
};
