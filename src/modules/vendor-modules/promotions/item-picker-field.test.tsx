import { Dialog, DialogContent } from "@/shared/components/ui";
import { fireEvent, render, screen } from "@testing-library/react";
import { useForm } from "react-hook-form";
import { describe, expect, it } from "vitest";

import { ItemPickerField } from "./atoms/create-promotion-dialog/item-picker-field";

import type { CreatePromotionValues } from "./schemas/create-promotion.schema";

const Harness = () => {
  const form = useForm<CreatePromotionValues>({
    defaultValues: {
      itemType: "room",
      itemIds: [],
      promotionType: "banner",
      days: 7,
    },
  });

  return (
    <Dialog open>
      <DialogContent>
        <ItemPickerField control={form.control} itemType="room" />
      </DialogContent>
    </Dialog>
  );
};

describe("ItemPickerField", () => {
  it("opens dropdown with search above the dialog and multi-selects", async () => {
    render(<Harness />);

    fireEvent.click(screen.getByText(/اختر غرفة من غرف معرضك/));

    const search = await screen.findByPlaceholderText(
      "ابحث باسم العنصر أو الكود...",
    );
    expect(search).toBeInTheDocument();
    expect(screen.getByText("غرفة نوم ميلانو كونسويت")).toBeInTheDocument();

    // Popup must stack above the dialog (z-110), otherwise it opens hidden.
    const positioner = search.closest(".isolate");
    expect(positioner?.className).toContain("z-[120]");

    fireEvent.click(screen.getByText("غرفة نوم ميلانو كونسويت"));
    fireEvent.click(screen.getByText("غرفة معيشة نورديك المعمارية"));

    expect(
      screen.getByText(/غرفة نوم ميلانو كونسويت، غرفة معيشة نورديك/),
    ).toBeInTheDocument();
  });
});
