import { BtnV2, PagesHeading, WizardStepper } from "@/shared/components/common";
import { BasicRoomStep } from "../components/create-room/basic-step/basic-room-step";
import { ImagesRoomStep } from "../components/create-room/images-step/images-room-step";
import { PriceRoomStep } from "../components/create-room/price-step/price-room-step";
import { ReviewRoomStep } from "../components/create-room/review-step/review-room-step";
import { CreateRoomBottomBar } from "../components/create-room/create-room-bottom-bar";
import { Save } from "lucide-react";
import { useCreateRoom } from "../hooks/use-create-room";
import { createRoomSteps } from "../constants/rooms.constants";

export const CreateRoomPage = () => {
  const room = useCreateRoom();
  const values = room.form.watch();
  const cover = room.images.find((i) => i.isCover) ?? room.images[0];
  const categoryLabel =
    room.categories.find((c) => c.value === values.category)?.label ?? "—";

  return (
    <div>
      <PagesHeading
        title={room.editId ? "تعديل الغرفة" : "إضافة غرفة جديدة"}
        description="أضف بيانات الغرفة التي ستظهر للعملاء على BaytFolio."
      >
        {room.activeStep === "review" && (
          <BtnV2
            type="button"
            variant="white"
            onClick={room.onSaveDraft}
            disabled={room.saving}
            className={room.saving ? "opacity-50" : ""}
          >
            <Save />
            {room.saving ? "جاري حفظ التعديلات..." : "حفظ والخروج"}
          </BtnV2>
        )}
      </PagesHeading>

      {room.isLoading ? (
        <p className="py-10 text-center">جاري تحميل الغرفة...</p>
      ) : room.isError ? (
        <div className="py-10 text-center">
          <p className="mb-3">تعذر تحميل الغرفة حاليًا</p>
          <BtnV2
            type="button"
            variant="white"
            onClick={() => void room.refetch()}
          >
            إعادة المحاولة
          </BtnV2>
        </div>
      ) : (
        <form onSubmit={room.form.handleSubmit(room.onSubmit)}>
          <WizardStepper
            steps={createRoomSteps}
            activeStep={room.activeStep}
            onStepChange={room.onStepChange}
            ariaLabel="خطوات إضافة غرفة"
          />
          <div className="mt-4">
            {room.activeStep === "basic" && (
              <BasicRoomStep
                form={room.form}
                categories={room.categories}
                image={cover?.image}
              />
            )}
            {room.activeStep === "images" && (
              <ImagesRoomStep
                images={room.images}
                components={room.components}
                onAddImages={room.addImages}
                onDeleteImage={(i) => void room.removeImage(i)}
                onMakePrimary={(i) => void room.makePrimary(i)}
                onAddComponent={room.addComponent}
                onDeleteComponent={(c) => void room.removeComponent(c)}
              />
            )}
            {room.activeStep === "price" && (
              <PriceRoomStep
                form={room.form}
                image={cover?.image}
                categoryLabel={categoryLabel}
              />
            )}
            {room.activeStep === "review" && (
              <ReviewRoomStep
                onStepChange={room.onStepChange}
                values={values}
                categoryLabel={categoryLabel}
                images={room.images}
                components={room.components}
              />
            )}
          </div>
          <CreateRoomBottomBar
            activeStepIndex={room.activeStepIndex}
            onPreviousStep={room.onPreviousStep}
            onNextStep={room.onNextStep}
            onSaveDraft={room.onSaveDraft}
            onPublish={room.onPublish}
            saving={room.saving}
            isEdit={Boolean(room.editId)}
          />
        </form>
      )}
    </div>
  );
};
