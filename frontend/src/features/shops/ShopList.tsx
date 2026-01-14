"use client";
import { useState } from "react";
import styles from "./ShopList.module.scss";

type Shop = {
  id: string;
  name: string;
  short: string;
  categories: string[];
  address?: string;
};

const MOCK: Shop[] = [
  { id: "1", name: "Детский мир — Малышок", short: "Одежда и игрушки", categories: ["Детские товары", "Одежда"] },
  { id: "2", name: "Магазин «Радуга»", short: "Игрушки и аксессуары", categories: ["Игрушки"] },
  { id: "3", name: "FamilyKids", short: "Одежда для детей", categories: ["Детские товары", "Одежда"] },
];

export default function ShopList() {
  const [hoverId, setHoverId] = useState<string | null>(null);

  return (
    <div className={styles.grid}>
      {MOCK.map((s) => (
        <div
          key={s.id}
          className={styles.card}
          onMouseEnter={() => setHoverId(s.id)}
          onMouseLeave={() => setHoverId(null)}
          onClick={() => {
          }}
          role="button"
        >
          <div className={styles.header}>
            <div className={styles.name}>{s.name}</div>
            <div className={styles.short}>{s.short}</div>
          </div>

          {hoverId === s.id && (
            <div className={styles.preview}>
              <div className={styles.previewTitle}>Категории</div>
              <ul>
                {s.categories.map((c) => <li key={c}>{c}</li>)}
              </ul>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
