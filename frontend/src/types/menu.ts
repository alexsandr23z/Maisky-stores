import { IMAGE_PATHS } from "@/constants/image-paths";

export interface ShopImage {
  url: string;
  alt: string;
  type?: "main" | "additional";
}

export interface MenuItem {
  id: string;
  title: string;
  href: string;
  description?: string;
  images?: ShopImage[];
  address?: string;
  schedule?: string;
  sub?: MenuItem[];
}

export interface MenuPosition {
  left: number;
  width: number;
  height?: number;
}

export interface MegaMenuState {
  activeItemId: string | null;
  activeSubItemId: string | null;
  activeSubSubItemId: string | null;
  isOpen: boolean;
  position: MenuPosition;
}

export const menuData: MenuItem[] = [
  {
    id: "shops",
    title: "Магазины",
    href: "/shops",
    sub: [
      {
        id: "animals",
        title: "Животные",
        href: "/shops/animals",

        sub: [
          {
            id: "cats",
            title: "Красивые котики",
            href: "/shops/animals/cats",
            images: [
              {
                url: IMAGE_PATHS.SHOPS.CATS.MAIN,
                alt: "Красивый котик",
                type: "main",
              },
              {
                url: IMAGE_PATHS.SHOPS.CATS.ADDITIONAL,
                alt: "Красивый енотик",
                type: "additional",
              },
              {
                url: IMAGE_PATHS.SHOPS.CATS.THIRD,
                alt: "Котик лижит писю",
                type: "additional",
              },
              {
                url: IMAGE_PATHS.SHOPS.CATS.FOURTH,
                alt: "Маленький котик",
                type: "additional",
              },
            ],
            address: "ул. Космонавтов, 25",
            schedule: "Круглосуточно",
          },
          {
            id: "ugly-cats",
            title: "Не красивые котики",
            href: "/shops/animals/ugly-cats",
            images: [
              {
                url: IMAGE_PATHS.SHOPS.UGLYCATS.MAIN,
                alt: "Енот в попу дает",
                type: "main",
              },
              {
                url: IMAGE_PATHS.SHOPS.UGLYCATS.ADDITIONAL,
                alt: "Опять кот",
                type: "additional",
              },
            ],
            description:
              "ул. Спортивная, 8\nПн-Пт 9:00-20:00, Сб-Вс 10:00-18:00",
            address: "ул. Космонавтов, 25",
          },
        ],
      },
      {
        id: "groceries",
        title: "Продуктовые",
        href: "/shops/groceries",
        sub: [
          {
            id: "orbita",
            title: "Магазин Орбита",
            href: "/shops/groceries/orbita",
            images: [
              {
                url: IMAGE_PATHS.SHOPS.GROCERIES.MAIN,
                alt: "Продукты халяль",
                type: "main",
              },
              {
                url: IMAGE_PATHS.SHOPS.GROCERIES.ADDITIONAL,
                alt: "Овощи",
                type: "additional",
              },
              {
                url: IMAGE_PATHS.SHOPS.GROCERIES.THIRD,
                alt: "Продукты халяль ОВОщи ПИВО Свежие цветочные рамки для постельного белья B tot vyjuj xtuj bynthtcyjuj b yjdjuj И еще много чего интересного и нового",
                type: "additional",
              },
            ],
            description: "ул. Космонавтов, 25\nКруглосуточно",
          },
          {
            id: "apelsin",
            title: "Магазин Апельсин",
            href: "/shops/groceries/apelsin",
            images: [
              {
                url: IMAGE_PATHS.SHOPS.GROCERIES.ADDITIONAL,
                alt: "Продукты халяль",
                type: "additional",
              },
            ],
            description: "пр. Фруктовый, 12\n8:00-23:00",
          },
          {
            id: "vitamin",
            title: "Витамин",
            href: "/shops/groceries/vitamin",
            images: [
              {
                url: IMAGE_PATHS.SHOPS.GROCERIES.ADDITIONAL,
                alt: "Продукты халяль",
                type: "main",
              },
            ],
            description: "ул. Здоровая, 5\n9:00-22:00",
          },
        ],
      },
      {
        id: "clothes",
        title: "Одежда",
        href: "/shops/clothes",
        sub: [
          {
            id: "home-center",
            title: "Домашний центр",
            href: "/shops/clothes/home",
            images: [
              {
                url: IMAGE_PATHS.SHOPS.CLOTHES.MAIN,
                alt: "фоточка",
                type: "main",
              },
              {
                url: IMAGE_PATHS.SHOPS.CLOTHES.ADDITIONAL,
                alt: "фоточка",
                type: "additional",
              },
              {
                url: IMAGE_PATHS.SHOPS.CLOTHES.THIRD,
                alt: "фоточка",
                type: "main",
              },
              {
                url: IMAGE_PATHS.SHOPS.CLOTHES.THIRD,
                alt: "фоточка",
                type: "additional",
              },
              {
                url: IMAGE_PATHS.SHOPS.CLOTHES.THIRD,
                alt: "фоточка",
                type: "additional",
              },
              {
                url: IMAGE_PATHS.SHOPS.CLOTHES.THIRD,
                alt: "фоточка",
                type: "main",
              },
              {
                url: IMAGE_PATHS.SHOPS.CLOTHES.THIRD,
                alt: "фоточка",
                type: "main",
              },
            ],
            description: "ул. Домашняя, 33\n10:00-20:00",
          },
        ],
      },
    ],
  },
  {
    id: "food",
    title: "Еда",
    href: "/food",
    sub: [
      {
        id: "restaurants",
        title: "Рестораны",
        href: "/food/restaurants",
        sub: [
          {
            id: "italian-rest",
            title: "Итальянская кухня",
            href: "/food/restaurants/italian",
            images: [
              {
                url: IMAGE_PATHS.FOOD.CLOTHES.MAIN,
                alt: "фоточка",
                type: "main",
              },
              {
                url: IMAGE_PATHS.FOOD.CLOTHES.ADDITIONAL,
                alt: "фоточка",
                type: "main",
              },
              {
                url: IMAGE_PATHS.FOOD.CLOTHES.THIRD,
                alt: "фоточка",
                type: "main",
              },
            ],
            description: "ул. Итальянская, 7\n12:00-23:00",
          },
        ],
      },
      {
        id: "cafes",
        title: "Кафе",
        href: "/food/cafes",
        description: "Ленина 40/2",
      },
    ],
  },
  {
    id: "delivery",
    title: "Доставка",
    href: "/delivery",
    sub: [
      {
        id: "food-delivery",
        title: "Доставка еды",
        href: "/delivery/food",
      },
      {
        id: "goods-delivery",
        title: "Доставка товаров",
        href: "/delivery/goods",
      },
    ],
  },
];
