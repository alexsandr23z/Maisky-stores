import { MenuItem } from "@/types/menu";

export interface DesktopMenuState {
  activeItemId: string | null;
  activeSubItemId: string | null;
  activeShopId: string | null;
  isDropdownVisible: boolean;
  isOverlayVisible: boolean;
  activeItem: MenuItem | undefined;
  activeSubItem: MenuItem | undefined;
  activeShop: MenuItem | undefined;
  setActiveItemId: (id: string | null) => void;
  setActiveSubItemId: (id: string | null) => void;
  setActiveShopId: (id: string | null) => void;
  setIsDropdownVisible: (visible: boolean) => void;
  setIsOverlayVisible: (visible: boolean) => void;
  closeMenu: () => void;
  handleItemEnter: (id: string) => void;
  handleItemLeave: () => void;
  handleMenuEnter: () => void;
  handleMenuLeave: () => void;
  clearTimeoutFn: () => void;
  setTimeoutFn: (callback: () => void, delay: number) => void;
  clearOpenTimeout: () => void; 
}