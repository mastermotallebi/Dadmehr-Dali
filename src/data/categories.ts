export type CategoryId =
  | 'all'
  | 'apparel'
  | 'bags'
  | 'accessories'
  | 'fantasy'
  | 'giftsets';

export interface CategoryItem {
  id: CategoryId;
  title: string;
  shortTitle: string;
  description: string;
}

export const CATEGORIES: CategoryItem[] = [
  {
    id: 'all',
    title: 'همه محصولات',
    shortTitle: 'همه',
    description: 'نمایش تمام کالاهای دخترانه، پوشاک و اکسسوری در فروشگاه دالی دادمهر',
  },
  {
    id: 'apparel',
    title: 'پوشاک دخترانه',
    shortTitle: 'پوشاک',
    description: 'هودی‌های اورسایز، کاردیگان بافت و پوشاک ترند روزمره',
  },
  {
    id: 'bags',
    title: 'کیف و تودی‌بگ',
    shortTitle: 'کیف',
    description: 'مینی‌بگ‌های زنجیردار و تودی‌بگ‌های برزنتی فانتزی',
  },
  {
    id: 'accessories',
    title: 'اکسسوری و بدلیجات',
    shortTitle: 'اکسسوری',
    description: 'کلیپس و کش موی ساتن، عینک آفتابی و ست‌های مرواریدی',
  },
  {
    id: 'fantasy',
    title: 'کالاهای فانتزی و دکوری',
    shortTitle: 'فانتزی',
    description: 'ماگ‌های پاپیونی، چراغ خواب فانتزی و وسایل میز دخترانه',
  },
  {
    id: 'giftsets',
    title: 'پک و باکس هدیه',
    shortTitle: 'هدیه',
    description: 'باکس‌های هدیه چیدمان‌شده با تم صورتی و فانتزی',
  },
];
