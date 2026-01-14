'use client';

import Link from 'next/link';
import { MenuItem } from '@/types/menu';
import styles from '../DesktopMenu/DesktopMenu.module.scss';

interface DesktopMenuNavProps {
  items: MenuItem[];
  onItemEnter: (id: string) => void;
  activeItemId: string | null;
  onItemLeave: () => void;
}

export default function DesktopMenuNav({
  items,
  onItemEnter,
  activeItemId,
  onItemLeave,
}: DesktopMenuNavProps) {
  return (
    <ul className={styles.menuList}>
      {items.map((item) => (
        <li
          key={item.id}
          className={`${styles.menuItem} ${activeItemId === item.id ? styles.active : ''}`}
          onMouseEnter={() => onItemEnter(item.id)}
          onMouseLeave={onItemLeave}
        >
          <Link href={item.href} className={styles.menuLink}>
            {item.title}
          </Link>
        </li>
      ))}
    </ul>
  );
}