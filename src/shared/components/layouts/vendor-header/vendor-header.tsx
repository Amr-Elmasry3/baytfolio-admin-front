import { MenuIcon } from "../admin-header/menu-icon";
import { Button } from "../../ui";

import { Building2, ChevronDown, Globe, User } from "lucide-react";

export const VendorHeader = () => {
  return (
    <header className="sticky top-0 z-40 flex h-22 items-center justify-between gap-3 border-b border-border-subtle bg-card px-6">
      <div className="flex items-center gap-3">
        <div className="block xl:hidden">
          <MenuIcon />
        </div>

        <div className="flex items-center gap-3">
          <span className="flex size-10 items-center justify-center rounded-lg bg-brand-navy text-primary-foreground">
            <Building2 className="size-5" />
          </span>

          <span className="flex items-center gap-2">
            <span className="text-sm font-bold text-text-primary">
              أثاث تراك
            </span>

            <span className="rounded-full bg-success/10 px-2 py-0.5 text-[11px] font-semibold text-success">
              معرض نشط
            </span>
          </span>
        </div>
      </div>

      <div className="flex items-center justify-end gap-4">
        <Button
          type="button"
          variant="outline"
          size="sm"
          className="gap-1.5 rounded-md"
        >
          <Globe className="size-4" />
          EN
        </Button>

        <div className="relative flex items-center gap-3 border-r border-border-divider pr-2 sm:pr-4 lg:pr-5">
          <span className="flex size-10 items-center justify-center rounded-full bg-brand-navy text-primary-foreground">
            <User className="size-5" />
          </span>

          <span className="hidden flex-col sm:flex">
            <span className="text-sm font-bold leading-5 text-text-primary">
              أحمد الخالد
            </span>

            <span className="text-[11px] leading-4 text-text-muted">
              المالك / Owner
            </span>
          </span>

          <ChevronDown className="size-4 text-text-muted" />
        </div>
      </div>
    </header>
  );
};
