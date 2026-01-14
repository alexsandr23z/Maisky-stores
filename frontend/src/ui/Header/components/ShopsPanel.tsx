'use client';

import Link from 'next/link';
import { MenuItem } from '@/types/menu';
import styles from '../DesktopMenu/DesktopMenu.module.scss';

interface ShopsPanelProps {
  activeSubItem?: MenuItem;
  activeShopId: string | null;
  setActiveShopId: (id: string | null) => void;
}

export default function ShopsPanel({
  activeSubItem,
  activeShopId,
  setActiveShopId
}: ShopsPanelProps) {
  if (!activeSubItem?.sub) return null;

  return (
    <div className={styles.subsubcategories}>
      <h3 className={styles.subsubcategoryTitle}>
        {activeSubItem.title}
      </h3>
      <ul className={styles.subsubcategoryList}>
        {activeSubItem.sub.map((shop) => (
          <li
            key={shop.id}
            className={`${styles.shopItem} ${activeShopId === shop.id ? styles.activeShop : ''}`}
            onMouseEnter={() => setActiveShopId(shop.id)}
          >
            <Link href={shop.href} className={styles.shopLink}>
              {shop.title}
              {(shop.address || shop.schedule) && (
                <div className={styles.shopInfo}>
                  {shop.address && <p className={styles.shopAddress}>{shop.address}</p>}
                  {shop.schedule && <p className={styles.shopSchedule}>{shop.schedule}</p>}
                </div>
              )}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}