'use client';

import { useState } from 'react';
import { MenuItem } from '@/types/menu';
import styles from './MobileMenu.module.scss';
import Link from 'next/link';

interface MobileMenuProps {
  items: MenuItem[];
  isOpen: boolean;
  onClose: () => void;
}

type MenuLevel = {
  items: MenuItem[];
  title: string;
  parent?: MenuItem;
};

export default function MobileMenu({ items, isOpen, onClose }: MobileMenuProps) {
  const [menuHistory, setMenuHistory] = useState<MenuLevel[]>([
    { items, title: 'Меню' }
  ]);
  const currentLevel = menuHistory[menuHistory.length - 1];

  const handleItemClick = (item: MenuItem) => {
    if (item.sub && item.sub.length > 0) {
      setMenuHistory(prev => [...prev, {
        items: item.sub!,
        title: item.title,
        parent: item
      }]);
    }
  };

  const handleBack = () => {
    if (menuHistory.length > 1) {
      setMenuHistory(prev => prev.slice(0, -1));
    }
  };

  const handleClose = () => {
    setMenuHistory([{ items, title: 'Меню' }]);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className={`${styles.mobileMenu} ${isOpen ? styles.open : ''}`}>
      <div className={styles.overlay} onClick={handleClose} />
      
      <div className={styles.menuContainer}>
        <div className={styles.menuHeader}>
          {menuHistory.length > 1 ? (
            <button 
              className={styles.backButton}
              onClick={handleBack}
              aria-label="Назад"
              type="button"
            >
              ←
            </button>
          ) : (
            <div className={styles.backButtonPlaceholder} />
          )}
          
          <h3 className={styles.menuTitle}>{currentLevel.title}</h3>
          
          <button 
            className={styles.closeButton}
            onClick={handleClose}
            aria-label="Закрыть меню"
            type="button"
          >
            ×
          </button>
        </div>

        <nav className={styles.menuContent}>
          <ul className={styles.menuList}>
            {currentLevel.items.map((item) => (
              <li key={item.id} className={styles.menuItem}>
                {item.sub && item.sub.length > 0 ? (
                  <button
                    className={styles.menuButton}
                    onClick={() => handleItemClick(item)}
                    type="button"
                  >
                    <span className={styles.buttonText}>{item.title}</span>
                    <span className={styles.arrow}>→</span>
                  </button>
                ) : (
                  <Link
                    href={item.href}
                    className={styles.menuLink}
                    onClick={handleClose}
                  >
                    <span className={styles.linkText}>{item.title}</span>
                    {item.address && (
                      <span className={styles.address}>{item.address}</span>
                    )}
                  </Link>
                )}
              </li>
            ))}
          </ul>
        </nav>

        <div className={styles.levelIndicator}>
          {menuHistory.map((_, index) => (
            <div 
              key={index} 
              className={`${styles.levelDot} ${index === menuHistory.length - 1 ? styles.active : ''}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}