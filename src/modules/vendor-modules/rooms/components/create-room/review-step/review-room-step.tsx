import { ReviewBasicCard } from "./review-basic-card";
import { ReviewImagesCard } from "./review-images-card";
import { ReviewPriceCard } from "./review-price-card";
import type {
  CreateRoomStepKey,
  CreateRoomValues,
  RoomComponentItem,
  RoomImage,
} from "../../../types/rooms.types";

interface ReviewRoomStepProps {
  onStepChange: (step: CreateRoomStepKey) => void;
  values: CreateRoomValues;
  categoryLabel: string;
  images: RoomImage[];
  components: RoomComponentItem[];
}

export const ReviewRoomStep = (props: ReviewRoomStepProps) => (
  <div className="grid items-start gap-4 lg:grid-cols-2">
    <div className="space-y-4">
      <ReviewBasicCard
        onEdit={() => props.onStepChange("basic")}
        values={props.values}
        categoryLabel={props.categoryLabel}
      />
      <ReviewPriceCard
        onEdit={() => props.onStepChange("price")}
        values={props.values}
      />
    </div>
    <ReviewImagesCard
      onEdit={() => props.onStepChange("images")}
      images={props.images}
      components={props.components}
    />
  </div>
);
