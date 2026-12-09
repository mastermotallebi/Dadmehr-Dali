import type { CategoryId } from './categories';

import heroBoutiqueImg from '../assets/images/hero_dali_boutique_1796805932256.jpg';
import hoodiePinkImg from '../assets/images/product_hoodie_pink_1796805933874.jpg';
import minibagCreamImg from '../assets/images/product_minibag_cream_1796805933467.jpg';
import hairclipsSetImg from '../assets/images/product_hairclips_set_1796805934070.jpg';
import mugBowImg from '../assets/images/product_mug_bow_1796805933739.jpg';
import sunglassesChicImg from '../assets/images/product_sunglasses_chic_1796805934138.jpg';
import giftboxRoseSvg from '../assets/images/product_giftbox_rose.svg';

export interface HeroSlide {
  id: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  ctaLabel: string;
  targetProductId?: string;
  targetCategory?: CategoryId;
  image: string;
  gradientBg: string;
}

export interface PromoQuadCard {
  id: string;
  tag: string;
  title: string;
  subtitle: string;
  categoryId: CategoryId;
  image: string;
  surfaceGradient: string;
}

export interface PartnerBrand {
  id: string;
  name: string;
  subtitle: string;
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'slide-boutique',
    eyebrow: 'کالکشن جدید دالی دادمهر',
    title: 'ترندهای استایل و اکسسوری دخترانه',
    subtitle:
      'پوشاک لطیف، مینی‌بگ‌های کوییلت و اکسسوری‌های خاص با حال‌وهوای مدرن و فانتزی',
    ctaLabel: 'مشاهده هودی Bloom',
    targetProductId: 'dali-hoodie-bloom',
    image: heroBoutiqueImg,
    gradientBg: 'from-[#9c3261] via-[#b84477] to-[#e0709f]',
  },
  {
    id: 'slide-minibag',
    eyebrow: 'انتخاب محبوب این فصل',
    title: 'مینی‌بگ‌های زنجیردار و آویز مروارید',
    subtitle:
      'ترکیب رنگ کرم صدفی و رز صورتی با طراحی سبک برای قرارهای دوستانه و مهمانی',
    ctaLabel: 'مشاهده مینی‌بگ',
    targetProductId: 'dali-minibag-pearl',
    image: minibagCreamImg,
    gradientBg: 'from-[#8c2b56] via-[#b84477] to-[#d96295]',
  },
  {
    id: 'slide-fantasy',
    eyebrow: 'دنیای فانتزی و کادویی',
    title: 'ماگ‌های پاپیون‌دار و باکس هدیه',
    subtitle:
      'آیتم‌های دکوری و فانتزی برای زیبا‌تر کردن میز اتاق و سورپرایز کردن دوستان',
    ctaLabel: 'مشاهده کالاهای فانتزی',
    targetCategory: 'fantasy',
    image: mugBowImg,
    gradientBg: 'from-[#9c3261] via-[#c44b7e] to-[#e0709f]',
  },
];

export const QUAD_BANNERS: PromoQuadCard[] = [
  {
    id: 'quad-apparel',
    tag: 'پوشاک ترند',
    title: 'هودی و کاردیگان بافت',
    subtitle: 'رنگ‌های پاستلی و قواره آزاد',
    categoryId: 'apparel',
    image: hoodiePinkImg,
    surfaceGradient: 'from-[#9c3261] via-[#b84477] to-[#e0709f]',
  },
  {
    id: 'quad-bags',
    tag: 'کیف و دوشی',
    title: 'مینی‌بگ و تودی‌بگ',
    subtitle: 'مدل‌های روزمره و مجلسی',
    categoryId: 'bags',
    image: minibagCreamImg,
    surfaceGradient: 'from-[#a63969] via-[#c44b7e] to-[#e0709f]',
  },
  {
    id: 'quad-accessories',
    tag: 'جزئیات درخشان',
    title: 'کلیپس، کش ساتن و عینک',
    subtitle: 'اکسسوری‌های ظریف و خاص',
    categoryId: 'accessories',
    image: hairclipsSetImg,
    surfaceGradient: 'from-[#942e5c] via-[#b84477] to-[#d96295]',
  },
  {
    id: 'quad-gifts',
    tag: 'کادویی و فانتزی',
    title: 'باکس هدیه و ماگ پاپیونی',
    subtitle: 'چیدمان آماده سورپرایز',
    categoryId: 'giftsets',
    image: giftboxRoseSvg,
    surfaceGradient: 'from-[#9c3261] via-[#bf477b] to-[#e0709f]',
  },
];

export const PARTNER_BRANDS_ROW_1: PartnerBrand[] = [
  { id: 'st-coquette', name: 'Coquette Bow', subtitle: 'طراحی پاپیونی و لطیف' },
  { id: 'st-pastel', name: 'Pastel Mood', subtitle: 'پالت صورتی و یاسی' },
  { id: 'st-pearl', name: 'Pearl Studio', subtitle: 'اکسسوری‌های مرواریدی' },
  { id: 'st-softknit', name: 'Soft Knit', subtitle: 'پوشاک بافت و دورس' },
  { id: 'st-minibag', name: 'Mini Chic', subtitle: 'کیف‌های کراس‌بادی' },
  { id: 'st-dreamdesk', name: 'Dream Desk', subtitle: 'دکور و ماگ فانتزی' },
];

export const PARTNER_BRANDS_ROW_2: PartnerBrand[] = [
  { id: 'st-satin', name: 'Satin Touch', subtitle: 'اسکرانچی و اکسسوری مو' },
  { id: 'st-floral', name: 'Floral Stitch', subtitle: 'گلدوزی‌های مینیاتوری' },
  { id: 'st-oval', name: 'Oval Retro', subtitle: 'عینک‌های ترند روز' },
  { id: 'st-giftbox', name: 'Gift Atelier', subtitle: 'باکس‌های هدیه آماده' },
  { id: 'st-canvas', name: 'Daily Tote', subtitle: 'تودی‌بگ‌های دانشگاهی' },
  { id: 'st-glow', name: 'Warm Glow', subtitle: 'چراغ خواب‌های فانتزی' },
];

export const CATEGORY_SPOTLIGHT_BANNERS: {
  id: string;
  title: string;
  subtitle: string;
  categoryId: CategoryId;
  image: string;
}[] = [
  {
    id: 'spot-accessories',
    title: 'اکسسوری مو و عینک‌های ترند',
    subtitle: 'کلیپس‌های مرواریدی، اسکرانچی ساتن و فریم‌های بیضی',
    categoryId: 'accessories',
    image: sunglassesChicImg,
  },
  {
    id: 'spot-apparel',
    title: 'پوشاک پاستلی و بافت‌های بهاره',
    subtitle: 'هودی‌های گلدوزی و کاردیگان‌های دکمه‌مرواریدی',
    categoryId: 'apparel',
    image: hoodiePinkImg,
  },
];
