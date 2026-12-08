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
  it("opens inside the dialog, searches, multi-selects and marks selected", async () => {
    render(<Harness />);

    fireEvent.click(screen.getByText(/اختر غرفة من غرف معرضك/));

    const search = await screen.findByPlaceholderText(
      "ابحث باسم العنصر أو الكود...",
    );
    expect(search).toBeInTheDocument();
    expect(screen.getByText("غرفة نوم ميلانو كونسويت")).toBeInTheDocument();

    // Popup must live inside the Radix dialog content (focus trap +
    // pointer-events) and stack above it, otherwise it opens unusable.
    expect(search.closest('[data-slot="dialog-content"]')).not.toBeNull();
    expect(search.closest(".isolate")?.className).toContain("z-[120]");

    // Search filters the list.
    fireEvent.change(search, { target: { value: "نورديك" } });
    expect(
      await screen.findByText("غرفة معيشة نورديك المعمارية"),
    ).toBeInTheDocument();
    expect(
      screen.queryByText("غرفة نوم ميلانو كونسويت"),
    ).not.toBeInTheDocument();

    fireEvent.change(search, { target: { value: "" } });
    expect(
      await screen.findByText("غرفة نوم ميلانو كونسويت"),
    ).toBeInTheDocument();

    // Multi-select: popup stays open, selected rows are marked.
    fireEvent.click(screen.getByText("غرفة نوم ميلانو كونسويت"));
    expect(await screen.findByText("تم الاختيار")).toBeInTheDocument();
    expect(
      screen
        .getAllByText("غرفة نوم ميلانو كونسويت")
        .some((element) => element.closest("[data-selected]")),
    ).toBe(true);

    fireEvent.click(screen.getByText("غرفة معيشة نورديك المعمارية"));
    expect(await screen.findAllByText("تم الاختيار")).toHaveLength(2);
    expect(
      screen.getByText(/غرفة نوم ميلانو كونسويت، غرفة معيشة نورديك/),
    ).toBeInTheDocument();
  });
});
