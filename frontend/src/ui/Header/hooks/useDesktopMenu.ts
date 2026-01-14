"use client";

import { useState, useCallback, useRef } from "react";
import { MenuItem } from "@/types/menu";
import { useTimeout } from "@/hooks/useTimeout";
import { DesktopMenuState } from "../DesktopMenu/types";

export function useDesktopMenu(items: MenuItem[]) {
  const [activeItemId, setActiveItemId] = useState<string | null>(null);
  const [activeSubItemId, setActiveSubItemId] = useState<string | null>(null);
  const [activeShopId, setActiveShopId] = useState<string | null>(null);
  const [isDropdownVisible, setIsDropdownVisible] = useState(false);
  const [isOverlayVisible, setIsOverlayVisible] = useState(false);

  const { set: setTimeoutFn, clear: clearTimeoutFn } = useTimeout();
  const openTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  const closeMenu = useCallback(() => {
    setActiveItemId(null);
    setActiveSubItemId(null);
    setActiveShopId(null);
    setIsDropdownVisible(false);
    setIsOverlayVisible(false);
  }, []);

  const clearOpenTimeout = useCallback(() => {
    if (openTimeoutRef.current) {
      clearTimeout(openTimeoutRef.current);
      openTimeoutRef.current = null;
    }
  }, []);

  const handleItemEnter = useCallback(
    (itemId: string) => {
      clearOpenTimeout();
      clearTimeoutFn();
      if (itemId) {
        openTimeoutRef.current = setTimeout(() => {
          setActiveItemId(itemId);
          setIsDropdownVisible(true);
          setIsOverlayVisible(true);
          setActiveShopId(null);
        }, 300);
      }
    },
    [clearTimeoutFn, clearOpenTimeout]
  );

  const handleItemLeave = useCallback(() => {
    clearOpenTimeout();
    clearTimeoutFn();
    setTimeoutFn(() => {
      closeMenu();
    }, 300);
  }, [clearOpenTimeout, clearTimeoutFn, setTimeoutFn, closeMenu]);

  const handleMenuEnter = useCallback(() => {
    clearTimeoutFn();
  }, [clearTimeoutFn]);

  const handleMenuLeave = useCallback(() => {
    clearTimeoutFn();
    setTimeoutFn(() => {
      closeMenu();
    }, 300);
  }, [clearTimeoutFn, setTimeoutFn, closeMenu]);

  const activeItem = items.find((item) => item.id === activeItemId);
  const activeSubItem = activeItem?.sub?.find(
    (sub) => sub.id === activeSubItemId
  );
  const activeShop = activeShopId
    ? activeSubItem?.sub?.find((shop) => shop.id === activeShopId)
    : activeSubItem?.sub?.[0];

  return {
    activeItemId,
    activeSubItemId,
    activeShopId,
    isDropdownVisible,
    isOverlayVisible,
    activeItem,
    activeSubItem,
    activeShop,
    setActiveItemId,
    setActiveSubItemId,
    setActiveShopId,
    setIsDropdownVisible,
    setIsOverlayVisible,
    closeMenu,
    handleItemEnter,
    handleItemLeave,
    handleMenuEnter,
    handleMenuLeave,
    clearTimeoutFn,
    setTimeoutFn,
    clearOpenTimeout, 
  } as DesktopMenuState;
}
