import { useState, type ReactNode } from "react";

import { BtnV2, SearchInputGroup } from "@/shared/components/common";
import {
  Badge,
  Checkbox,
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/shared/components/ui";
import { FilterSelect } from "../../../atoms/packages/filter-select";
import { StatusBadge } from "../../../atoms/packages/package-badges";

import { Plus } from "lucide-react";

import { packageRoomCategoryOptions } from "../../../constants/packages.constants";
import { availablePackageRooms } from "../../../data/package-rooms.data";

interface AddRoomsDialogProps {
  children: ReactNode;
}

export const AddRoomsDialog = ({ children }: AddRoomsDialogProps) => {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");

  return (
    <Dialog>
      <DialogTrigger asChild>{children}</DialogTrigger>

      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle>إضافة غرف إلى الباقة</DialogTitle>
          <DialogDescription>
            اختر الغرف التي تريد تضمينها في هذه الباقة.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          <div className="grid gap-3 sm:grid-cols-[1fr_auto]">
            <SearchInputGroup
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="ابحث باسم الغرفة أو الكود"
            />
            <div className="sm:w-56">
              <FilterSelect
                label="التصنيف:"
                value={category}
                options={packageRoomCategoryOptions}
                onChange={setCategory}
              />
            </div>
          </div>

          <p className="text-xs font-medium text-text-secondary">4 نتائج</p>

          <div className="space-y-3">
            {availablePackageRooms.map((room) => (
              <div
                key={room.id}
                className={`flex flex-wrap items-center gap-3 rounded-xl border border-border-divider bg-background px-4 py-3 ${
                  room.isAlreadyAdded ? "opacity-60" : ""
                }`}
              >
                {room.isAlreadyAdded ? (
                  <Badge className="bg-white text-text-secondary">
                    مضافة بالفعل
                  </Badge>
                ) : (
                  <Checkbox
                    defaultChecked={room.isSelected}
                    aria-label={`اختيار ${room.name}`}
                    className="size-5"
                  />
                )}

                <img
                  src={room.image}
                  alt={room.name}
                  className="size-12 shrink-0 rounded-lg object-cover"
                />

                <div className="min-w-0 flex-1">
                  <p className="font-bold text-text-primary">{room.name}</p>
                  <p className="mt-0.5 text-[11px] text-text-secondary">
                    SKU: {room.sku}
                  </p>
                </div>

                {room.category && (
                  <Badge className="bg-white text-text-secondary">
                    {room.category}
                  </Badge>
                )}

                <p className="font-bold text-text-primary">
                  {room.price}{" "}
                  <span className="text-[11px] font-medium">ج.م</span>
                </p>

                <StatusBadge status={room.status} />
              </div>
            ))}
          </div>
        </div>

        <DialogFooter>
          <DialogClose asChild>
            <BtnV2 type="button" variant="white">
              إلغاء
            </BtnV2>
          </DialogClose>
          <DialogClose asChild>
            <BtnV2 type="button">
              <Plus className="size-4" />
              إضافة المحدد (2)
            </BtnV2>
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};
