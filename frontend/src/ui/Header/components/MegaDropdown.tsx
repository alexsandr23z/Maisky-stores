'use client';

import SubcategoriesPanel from './SubcategoriesPanel';
import ShopsPanel from './ShopsPanel';
import ImagesPanel from './ImagesPanel';
import styles from '../DesktopMenu/DesktopMenu.module.scss';
import { DesktopMenuState } from '../DesktopMenu/types';

interface MegaDropdownProps {
  menu: DesktopMenuState;
}

export default function MegaDropdown({ menu }: MegaDropdownProps) {
  if (!menu.activeItem?.sub || !(menu.isDropdownVisible)) {
    return null;
  }

  return (
    <div
      className={`${styles.megaDropdown} ${menu.isDropdownVisible ? styles.active : ''}`}
      onMouseEnter={menu.handleMenuEnter}
      onMouseLeave={menu.handleMenuLeave}
    >
      <div className={styles.dropdownContainer}>
        <div className={styles.dropdownContent}>
          <SubcategoriesPanel
            activeItem={menu.activeItem}
            activeSubItemId={menu.activeSubItemId}
            setActiveSubItemId={menu.setActiveSubItemId}
            setActiveShopId={menu.setActiveShopId}
          />
          <ShopsPanel
            activeSubItem={menu.activeSubItem}
            activeShopId={menu.activeShopId}
            setActiveShopId={menu.setActiveShopId}
          />
          <ImagesPanel activeShop={menu.activeShop} />
        </div>
      </div>
    </div>
  );
}