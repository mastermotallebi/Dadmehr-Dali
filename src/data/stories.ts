import type { CategoryId } from './categories';

export type StoryIconKey =
  | 'shirt'
  | 'bag'
  | 'sparkles'
  | 'coffee'
  | 'glasses'
  | 'gem'
  | 'lamp'
  | 'gift';

export interface StorySlide {
  id: string;
  headline: string;
  caption: string;
  accentLabel: string;
  targetProductId: string;
  targetCategory?: CategoryId;
  gradientClass: string;
}

export interface StoryItem {
  id: string;
  title: string;
  icon: StoryIconKey;
  badge?: string;
  slides: StorySlide[];
}

export const STORIES: StoryItem[] = [
  {
    id: 'story-hoodie',
    title: 'هودی Bloom',
    icon: 'shirt',
    badge: 'جدید',
    slides: [
      {
        id: 'st-1-1',
        headline: 'هودی دورس با گلدوزی گل مینیاتوری',
        caption: 'پارچه نخ‌پنبه لطیف و قواره آزاد در رنگ‌های صورتی پاستلی، یاسی و شیری.',
        accentLabel: 'کالکشن پوشاک',
        targetProductId: 'dali-hoodie-bloom',
        gradientClass: 'from-[#9c3261] via-[#b84477] to-[#e0709f]',
      },
      {
        id: 'st-1-2',
        headline: 'انتخاب رنگ و سایز M تا XL',
        caption: 'در صفحه محصول می‌توانید رنگ، سایز و موجودی هر گزینه را با هم مقایسه کنید.',
        accentLabel: 'انتخاب تنوع',
        targetProductId: 'dali-hoodie-bloom',
        gradientClass: 'from-[#8f2d59] via-[#b84477] to-[#d96295]',
      },
    ],
  },
  {
    id: 'story-minibag',
    title: 'مینی‌بگ ترند',
    icon: 'bag',
    badge: 'ویژه',
    slides: [
      {
        id: 'st-2-1',
        headline: 'کیف کوییلت با آویز مروارید',
        caption: 'بند زنجیری طلایی و رنگ کرم صدفی و رز صورتی مناسب استایل روزانه و مهمانی.',
        accentLabel: 'کیف دوشی',
        targetProductId: 'dali-minibag-pearl',
        gradientClass: 'from-[#9c3261] via-[#b84477] to-[#e0709f]',
      },
    ],
  },
  {
    id: 'story-hairclips',
    title: 'ست کلیپس',
    icon: 'sparkles',
    slides: [
      {
        id: 'st-3-1',
        headline: 'پک ۶ تکه کلیپس و کش ساتن',
        caption: 'ترکیب صورتی، یاسی و صدفی با بافت ساتن نرم برای محافظت از ساقه مو.',
        accentLabel: 'اکسسوری مو',
        targetProductId: 'dali-hairclips-satin',
        gradientClass: 'from-[#a63969] via-[#c44b7e] to-[#e0709f]',
      },
    ],
  },
  {
    id: 'story-mug',
    title: 'ماگ پاپیونی',
    icon: 'coffee',
    badge: 'جدید',
    slides: [
      {
        id: 'st-4-1',
        headline: 'ماگ سرامیکی پاپیون برجسته',
        caption: 'همراه با نعلبکی دالبری صورتی؛ بهترین انتخاب برای میز تحریر و کادو.',
        accentLabel: 'کالای فانتزی',
        targetProductId: 'dali-mug-ribbon',
        gradientClass: 'from-[#9c3261] via-[#b84477] to-[#e0709f]',
      },
    ],
  },
  {
    id: 'story-sunglasses',
    title: 'عینک بیضی',
    icon: 'glasses',
    slides: [
      {
        id: 'st-5-1',
        headline: 'فریم بیضی لاک‌پشتی رز و طلایی',
        caption: 'طراحی سبک و ظریف با عدسی‌های گرادینت ملایم مناسب استایل‌های بهاره.',
        accentLabel: 'اکسسوری ترند',
        targetProductId: 'dali-sunglasses-oval',
        gradientClass: 'from-[#8f2d59] via-[#b84477] to-[#d96295]',
      },
    ],
  },
  {
    id: 'story-jewelry',
    title: 'ست مروارید',
    icon: 'gem',
    slides: [
      {
        id: 'st-6-1',
        headline: 'گردنبند و دستبند مروارید و قلب',
        caption: 'ظرافت رزگلد و مروارید صدفی روی کارت هدیه اختصاصی دالی دادمهر.',
        accentLabel: 'بدلیجات ظریف',
        targetProductId: 'dali-pearl-necklace',
        gradientClass: 'from-[#9c3261] via-[#c44b7e] to-[#e0709f]',
      },
    ],
  },
  {
    id: 'story-lamp',
    title: 'چراغ خواب',
    icon: 'lamp',
    slides: [
      {
        id: 'st-7-1',
        headline: 'چراغ خواب سیلیکونی طرح ابر',
        caption: 'سه سطح روشنایی گرم لمسی برای فضای آرامش‌بخش اتاق خواب دخترانه.',
        accentLabel: 'دکور اتاق',
        targetProductId: 'dali-cloud-lamp',
        gradientClass: 'from-[#8f2d59] via-[#b84477] to-[#e0709f]',
      },
    ],
  },
  {
    id: 'story-gift',
    title: 'باکس هدیه',
    icon: 'gift',
    slides: [
      {
        id: 'st-8-1',
        headline: 'پک سورپرایز روبان‌دار صورتی',
        caption: 'چیدمان آماده اکسسوری و ماگ فانتزی در دو نسخه ۳ تکه و ۵ تکه.',
        accentLabel: 'پک هدیه',
        targetProductId: 'dali-giftbox-rose',
        gradientClass: 'from-[#9c3261] via-[#b84477] to-[#e0709f]',
      },
    ],
  },
];
