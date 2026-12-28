import { useState } from "react";
import { useLocation, useNavigate } from "react-router";

import {
  AlertDialog,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from "../../ui";
import { BtnV2 } from "../../common";
import { logoutRequest } from "@/shared/api/auth.api";
import { useAuthStore } from "@/shared/store/auth-store";

import type { HeaderUserData } from "../../../types/dashboard-header.types";

interface ProfileMenuProps {
  user: HeaderUserData;
}

export const ProfileMenu = ({ user }: ProfileMenuProps) => {
  const navigate = useNavigate();
  const location = useLocation();
  const session = useAuthStore((state) => state.session);
  const clearSession = useAuthStore((state) => state.clearSession);
  const avatar = session?.user.avatar ?? null;
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  const handleLogout = async () => {
    const scope = session?.user.scope ?? "admin";
    // Return to this same page after the next login.
    const params = new URLSearchParams({
      role: scope,
      redirect: `${location.pathname}${location.search}`,
    });
    setIsLoggingOut(true);
    try {
      await logoutRequest(scope);
    } catch {
      // Session is cleared locally even if the request fails.
    }
    clearSession();
    setConfirmOpen(false);
    navigate(`/login?${params.toString()}`, { replace: true });
  };

  return (
    <>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <div className="flex items-center gap-3 cursor-pointer">
            <div className="user-image bg-primary overflow-hidden size-10 rounded-full flex items-center justify-center">
              {avatar ? (
                <img
                  src={avatar}
                  alt=""
                  width={32}
                  height={32}
                  loading="lazy"
                  className="size-full object-cover"
                />
              ) : (
                <span className="text-[14px] font-semibold text-primary-foreground">
                  {user.initials}
                </span>
              )}
            </div>

            <div className="hidden flex-col items-start gap-1 sm:flex">
              <p className="whitespace-nowrap text-xs font-semibold leading-5 text-text-primary sm:text-sm">
                {user.name}
              </p>
              <p className="whitespace-nowrap text-[10px] leading-5 text-text-muted sm:text-xs">
                {user.role}
              </p>
            </div>
          </div>
        </DropdownMenuTrigger>

        <DropdownMenuContent>
          <BtnV2
            type="button"
            variant={"destructive"}
            className="w-full"
            onClick={() => setConfirmOpen(true)}
          >
            تسجيل الخروج
          </BtnV2>
        </DropdownMenuContent>
      </DropdownMenu>

      <AlertDialog open={confirmOpen} onOpenChange={setConfirmOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>تسجيل الخروج</AlertDialogTitle>
            <AlertDialogDescription>
              هل أنت متأكد أنك تريد تسجيل الخروج من حسابك؟
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <BtnV2
              type="button"
              variant="outline"
              disabled={isLoggingOut}
              onClick={() => setConfirmOpen(false)}
            >
              إلغاء
            </BtnV2>
            <BtnV2
              type="button"
              variant="destructive"
              disabled={isLoggingOut}
              onClick={() => void handleLogout()}
            >
              {isLoggingOut ? "جاري تسجيل الخروج..." : "تسجيل الخروج"}
            </BtnV2>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
};
