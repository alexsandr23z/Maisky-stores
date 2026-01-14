'use client';

import Link from 'next/link';
import { MenuItem } from '@/types/menu';
import styles from '../DesktopMenu/DesktopMenu.module.scss';

interface SubcategoriesPanelProps {
  activeItem?: MenuItem;
  activeSubItemId: string | null;
  setActiveSubItemId: (id: string | null) => void;
  setActiveShopId: (id: string | null) => void;
}

export default function SubcategoriesPanel({ 
  activeItem, 
  activeSubItemId, 
  setActiveSubItemId, 
  setActiveShopId 
}: SubcategoriesPanelProps) {
  if (!activeItem?.sub) return null;

  return (
    <div className={styles.subcategories}>
      {activeItem.sub.map((subItem) => (
        <div
          key={subItem.id}
          className={`${styles.subcategoryItem} ${activeSubItemId === subItem.id ? styles.active : ''}`}
          onMouseEnter={() => {
            setActiveSubItemId(subItem.id);
            setActiveShopId(null);
          }}
        >
          <Link href={subItem.href} className={styles.subcategoryLink}>
            {subItem.title}
            {subItem.sub && <div className={styles.arrow}>→</div>}
          </Link>
        </div>
      ))}
    </div>
  );
}