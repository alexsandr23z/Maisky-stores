'use client';

import { MenuItem } from '@/types/menu';
import styles from '../DesktopMenu/DesktopMenu.module.scss';
import Image from 'next/image';

interface ImagesPanelProps {
  activeShop?: MenuItem;
}

export default function ImagesPanel({ activeShop }: ImagesPanelProps) {
  if (!activeShop) return null;

  return (
    <div className={styles.imagesPanel}>
      {activeShop.images && activeShop.images.length > 0 ? (
        <>
          <div className={styles.imagesGrid}>
            {activeShop.images.map((image, index) => (
              <div
                key={index}
                className={`${styles.imageContainer} ${image.type === 'main' ? styles.mainImage : styles.additionalImage}`}
              >
                <div className={styles.imageWrapper}>                
                  <Image
                    src={image.url}
                    alt={image.alt}
                    width={400}
                    height={300}
                    className={styles.shopImage}
                    onError={(e) => {
                      const target = e.target as HTMLImageElement;
                      target.style.display = 'none';
                      const placeholder = document.createElement('div');
                      placeholder.className = styles.imagePlaceholder;
                      placeholder.textContent = 'Изображение не загружено';
                      target.parentElement!.appendChild(placeholder);
                    }}
                  />
                </div>
                <div className={styles.imageCaption}>
                  {image.alt}
                </div>
              </div>
            ))}
          </div>

          <ShopDetails shop={activeShop} />
        </>
      ) : (
        <div className={styles.noImages}>
          <p>Фотографии магазина отсутствуют</p>
        </div>
      )}
    </div>
  );
}

interface ShopDetailsProps {
  shop: MenuItem;
}

function ShopDetails({ shop }: ShopDetailsProps) {
  return (
    <div className={styles.shopDetails}>
      <h4 className={styles.shopDetailsTitle}>Информация о магазине</h4>
      <div className={styles.shopDetailsContent}>
        {shop.address && <DetailItem label="Адрес:" value={shop.address} />}
        {shop.schedule && <DetailItem label="Режим работы:" value={shop.schedule} />}
        {shop.description && <DetailItem label="Описание:" value={shop.description} />}
      </div>
    </div>
  );
}

interface DetailItemProps {
  label: string;
  value: string;
}

function DetailItem({ label, value }: DetailItemProps) {
  return (
    <div className={styles.detailItem}>
      <span className={styles.detailLabel}>{label}</span>
      <span className={styles.detailValue}>{value}</span>
    </div>
  );
}