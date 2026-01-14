'use client';

import { useDesktopMenu } from '../hooks/useDesktopMenu';
import DesktopMenuNav from '../components/DesktopMenuNav';
import MegaDropdown from '../components/MegaDropdown';
import { MenuItem } from '@/types/menu';
import styles from './DesktopMenu.module.scss';

interface DesktopMenuProps {
  items: MenuItem[];
}

export default function DesktopMenu({ items }: DesktopMenuProps) {
  const menu = useDesktopMenu(items);

  return (
    <>
      <div className={styles.desktopMenu}>
        <DesktopMenuNav
          items={items}
          onItemEnter={menu.handleItemEnter}
          activeItemId={menu.activeItemId}
          onItemLeave={menu.handleItemLeave}
        />

        <MegaDropdown menu={menu} />
      </div>
    </>
  );
}
