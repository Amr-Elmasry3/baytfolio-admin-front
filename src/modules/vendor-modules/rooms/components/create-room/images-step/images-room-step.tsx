import { RoomComponentsCard } from "./room-components-card";
import { RoomImagesCard } from "./room-images-card";
import type { RoomComponentItem, RoomImage } from "../../../types/rooms.types";

interface ImagesRoomStepProps {
  images: RoomImage[];
  components: RoomComponentItem[];
  onAddImages: (files: FileList | null) => void;
  onDeleteImage: (image: RoomImage) => void;
  onMakePrimary: (image: RoomImage) => void;
  onAddComponent: (component: RoomComponentItem) => void;
  onDeleteComponent: (component: RoomComponentItem) => void;
}

export const ImagesRoomStep = (props: ImagesRoomStepProps) => (
  <div className="space-y-4">
    <RoomImagesCard
      images={props.images}
      onAdd={props.onAddImages}
      onDelete={props.onDeleteImage}
      onMakePrimary={props.onMakePrimary}
    />
    <RoomComponentsCard
      components={props.components}
      onAdd={props.onAddComponent}
      onDelete={props.onDeleteComponent}
    />
  </div>
);
