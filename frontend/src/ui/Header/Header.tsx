"use client";

import styles from "./Header.module.scss";
import Logo from "../Logo";
import Container from "../Container";
import { useState } from "react";
import { useResize } from "@/hooks/useResize";
import { useScrollLock } from "@/hooks/useScrollLock";
import DesktopMenu from "./DesktopMenu/DesktopMenu";
import { menuData } from "@/types/menu";
import MobileMenu from "./MobileMenu/MobileMenu";

export default function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { isMobile } = useResize();

  useScrollLock(isMobileMenuOpen);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  return (
    <header className={styles.header}>
      <Container>
        <nav className={styles.nav}>
          {!isMobile ? (
            <DesktopMenu items={menuData} />
          ) : (
            <button
              className={styles.burgerButton}
              onClick={toggleMobileMenu}
              aria-label={isMobileMenuOpen ? "Закрыть меню" : "Открыть меню"}
              aria-expanded={isMobileMenuOpen}
            >
              <span className={`${styles.burgerLine} ${isMobileMenuOpen ? styles.active : ''}`} />
              <span className={`${styles.burgerLine} ${isMobileMenuOpen ? styles.active : ''}`} />
              <span className={`${styles.burgerLine} ${isMobileMenuOpen ? styles.active : ''}`} />
            </button>
          )}
        </nav>
        <Logo />

        {isMobile && (
          <MobileMenu
            items={menuData}
            isOpen={isMobileMenuOpen}
            onClose={closeMobileMenu}
          />
        )}
      </Container>
    </header>
  );
}