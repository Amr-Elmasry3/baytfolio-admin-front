import { MediaCard } from "./media-card";
import { DetailsCard } from "./details-card";
import { ContactCard } from "./contact-card";

import type { UseFormReturn } from "react-hook-form";

import { showroomIdentityFormId } from "../../constants/showroom-profile.constants";

import type { ShowroomIdentityValues } from "../../types/showroom-profile.types";

interface ShowroomIdentityProps {
  form: UseFormReturn<ShowroomIdentityValues>;
  onSubmit: (values: ShowroomIdentityValues) => void;
  activityLabel: string;
  logo: string | null;
  coverImage: string | null;
}

export const ShowroomIdentity = ({
  form,
  onSubmit,
  activityLabel,
  logo,
  coverImage,
}: ShowroomIdentityProps) => {
  return (
    <form
      id={showroomIdentityFormId}
      onSubmit={form.handleSubmit(onSubmit)}
      className="flex flex-col gap-4"
    >
      <MediaCard
        logo={logo}
        coverImage={coverImage}
        showroomName={form.getValues("showroomName")}
      />

      <DetailsCard control={form.control} activityLabel={activityLabel} />

      <ContactCard control={form.control} />
    </form>
  );
};
