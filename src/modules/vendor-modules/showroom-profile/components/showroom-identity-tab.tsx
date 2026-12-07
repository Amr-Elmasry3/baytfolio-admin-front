import type { UseFormReturn } from "react-hook-form";

import { showroomIdentityFormId } from "../constants/showroom-profile.constants";
import { ContactCard } from "../atoms/contact-card";
import { DetailsCard } from "../atoms/details-card";
import { MediaCard } from "../atoms/media-card";

import type { ShowroomIdentityValues } from "../types/showroom-profile.types";

interface ShowroomIdentityTabProps {
  form: UseFormReturn<ShowroomIdentityValues>;
  onSubmit: () => void;
}

export const ShowroomIdentityTab = ({
  form,
  onSubmit,
}: ShowroomIdentityTabProps) => {
  return (
    <form
      id={showroomIdentityFormId}
      onSubmit={form.handleSubmit(onSubmit)}
      className="flex flex-col gap-4"
    >
      <MediaCard />

      <DetailsCard control={form.control} />

      <ContactCard control={form.control} />
    </form>
  );
};
