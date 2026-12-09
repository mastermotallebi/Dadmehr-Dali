import type { CategoryId } from './categories';

import hoodiePinkImg from '../assets/images/product_hoodie_pink_1796805933874.jpg';
import minibagCreamImg from '../assets/images/product_minibag_cream_1796805933467.jpg';
import hairclipsSetImg from '../assets/images/product_hairclips_set_1796805934070.jpg';
import mugBowImg from '../assets/images/product_mug_bow_1796805933739.jpg';
import sunglassesChicImg from '../assets/images/product_sunglasses_chic_1796805934138.jpg';
import cardiganKnitSvg from '../assets/images/product_cardigan_knit.svg';
import toteCanvasSvg from '../assets/images/product_tote_canvas.svg';
import pearlJewelrySvg from '../assets/images/product_pearl_jewelry.svg';
import cloudLampSvg from '../assets/images/product_cloud_lamp.svg';
import giftboxRoseSvg from '../assets/images/product_giftbox_rose.svg';

export interface ProductVariant {
  id: string;
  label: string;
  colorName: string;
  colorHex: string;
  optionGroupLabel: string;
  optionValue: string;
  price: number;
  originalPrice?: number;
  stock: number;
  image: string;
}

export interface ProductSpec {
  label: string;
  value: string;
}

export interface ProductFaq {
  question: string;
  answer: string;
}

export interface Product {
  id: string;
  title: string;
  englishModel: string;
  brandName: string;
  categoryId: Exclude<CategoryId, 'all'>;
  categoryLabel: string;
  image: string;
  gallery: string[];
  hasVariants: boolean;
  variants: ProductVariant[];
  shortDescription: string;
  fullDescription: string;
  specs: ProductSpec[];
  faqs: ProductFaq[];
  isSpecialOffer?: boolean;
  specialBadge?: string;
  bestSellerRank?: number;
}

export const PRODUCTS: Product[] = [
  {
    id: 'dali-hoodie-bloom',
    title: 'هودی دخترانه دورس گلدوزی گل دالی دادمهر مدل Bloom',
    englishModel: 'Dali Bloom Oversized Hoodie',
    brandName: 'Dali Dadmehr',
    categoryId: 'apparel',
    categoryLabel: 'پوشاک دخترانه',
    image: hoodiePinkImg,
    gallery: [hoodiePinkImg],
    hasVariants: true,
    isSpecialOffer: true,
    specialBadge: 'پیشنهاد ویژه',
    bestSellerRank: 1,
    shortDescription:
      'هودی نخ‌پنبه با قواره آزاد، گلدوزی ظریف گل روی سینه و مچ کشباف لطیف برای استایل روزمره.',
    fullDescription:
      'این محصول نمونه برای نمایش انتخاب رنگ و سایز پوشاک دخترانه در فروشگاه دالی دادمهر طراحی شده است. پارچه دورس پنبه‌ای نرم با گلدوزی برجسته گل‌های مینیاتوری، ترکیبی راحت و ترند برای استایل‌های کژوال و پاییزی-بهاری می‌سازد.',
    variants: [
      {
        id: 'hoodie-blush-m',
        label: 'صورتی پاستلی · سایز M',
        colorName: 'صورتی پاستلی',
        colorHex: '#f2b8c6',
        optionGroupLabel: 'سایز پوشاک',
        optionValue: 'Size M (Free Fit)',
        price: 1480000,
        originalPrice: 1750000,
        stock: 9,
        image: hoodiePinkImg,
      },
      {
        id: 'hoodie-blush-l',
        label: 'صورتی پاستلی · سایز L',
        colorName: 'صورتی پاستلی',
        colorHex: '#f2b8c6',
        optionGroupLabel: 'سایز پوشاک',
        optionValue: 'Size L (Oversized)',
        price: 1480000,
        originalPrice: 1750000,
        stock: 6,
        image: hoodiePinkImg,
      },
      {
        id: 'hoodie-lilac-m',
        label: 'یاسی روشن · سایز M',
        colorName: 'یاسی روشن',
        colorHex: '#d8b4fe',
        optionGroupLabel: 'سایز پوشاک',
        optionValue: 'Size M (Free Fit)',
        price: 1520000,
        stock: 4,
        image: hoodiePinkImg,
      },
      {
        id: 'hoodie-cream-xl',
        label: 'شیری وانیلی · سایز XL',
        colorName: 'شیری وانیلی',
        colorHex: '#f5ebe0',
        optionGroupLabel: 'سایز پوشاک',
        optionValue: 'Size XL (Oversized)',
        price: 1550000,
        stock: 0,
        image: hoodiePinkImg,
      },
    ],
    specs: [
      { label: 'جنس پارچه (نمونه)', value: 'دورس سه نخ پنبه لطیف با داخل کرک‌دار نرم' },
      { label: 'قواره و تن‌خور', value: 'آزاد و ترند (Oversized Fit)' },
      { label: 'طرح روی لباس', value: 'گلدوزی ظریف گل با نخ ابریشمی مات' },
      { label: 'سایزبندی نمونه', value: 'M، L و XL مناسب استایل روزمره دخترانه' },
      { label: 'پیشنهاد نگهداری', value: 'شستشو با آب سرد و خشک‌کردن روی سطح صاف' },
    ],
    faqs: [
      {
        question: 'آیا مشخصات سایز و موجودی این هودی واقعی است؟',
        answer: 'این کالا به‌عنوان نمونه چیدمان فروشگاهی تعریف شده و اعداد موجودی و سایز برای آزمایش انتخاب تنوع هستند.',
      },
      {
        question: 'تفاوت سایز M و L در این مدل چیست؟',
        answer: 'هر دو سایز قواره آزاد دارند و سایز L حدود ۳ تا ۴ سانتی‌متر قد و عرض بیشتری در ناحیه شانه دارد.',
      },
    ],
  },
  {
    id: 'dali-minibag-pearl',
    title: 'کیف مینی‌بگ کراس‌بادی چرم کوییلت با آویز مروارید',
    englishModel: 'Dali Pearl Quilted Mini Bag',
    brandName: 'Dali Dadmehr',
    categoryId: 'bags',
    categoryLabel: 'کیف و تودی‌بگ',
    image: minibagCreamImg,
    gallery: [minibagCreamImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 2,
    shortDescription:
      'کیف دوشی مینی با دوخت لوزی، بند زنجیری طلایی و آویز مرواریدی جداشدنی مناسب استایل مجلسی و کژوال.',
    fullDescription:
      'مینی‌بگ کوییلت دالی دادمهر با طراحی ظریف و وزن سبک، فضای مناسبی برای گوشی، رژ لب، آینه جیبی و کلید دارد و با آویز مروارید جلوه‌ای دخترانه و متفاوت به استایل شما می‌دهد.',
    variants: [
      {
        id: 'bag-cream-gold',
        label: 'کرم صدفی · بند زنجیری طلایی',
        colorName: 'کرم صدفی',
        colorHex: '#ede0d4',
        optionGroupLabel: 'نوع بند و قفل',
        optionValue: 'زنجیر طلایی + آویز مروارید',
        price: 1290000,
        originalPrice: 1540000,
        stock: 11,
        image: minibagCreamImg,
      },
      {
        id: 'bag-rose-gold',
        label: 'رز صورتی · بند زنجیری طلایی',
        colorName: 'رز صورتی',
        colorHex: '#f4acb7',
        optionGroupLabel: 'نوع بند و قفل',
        optionValue: 'زنجیر طلایی + آویز مروارید',
        price: 1340000,
        stock: 5,
        image: minibagCreamImg,
      },
    ],
    specs: [
      { label: 'ابعاد تقریبی (نمونه)', value: '۲۰ × ۱۳ × ۷ سانتی‌متر' },
      { label: 'جنس رویه', value: 'چرم مصنوعی لطیف با دوخت لوزی منظم' },
      { label: 'یراق‌آلات', value: 'قفل چرخشی و بند زنجیری بافته‌شده با چرم' },
      { label: 'اکسسوری همراه', value: 'آویز مروارید با قلاب جداشدنی' },
    ],
    faqs: [
      {
        question: 'آیا گوشی‌های هوشمند استاندارد داخل این کیف جا می‌شوند؟',
        answer: 'بله، در طراحی ابعادی نمونه (عرض ۲۰ سانتی‌متر) فضای کافی برای گوشی و لوازم ضروری کوچک در نظر گرفته شده است.',
      },
    ],
  },
  {
    id: 'dali-hairclips-satin',
    title: 'ست کامل کلیپس مرواریدی و کش موی ساتن دخترانه (۶ تکه)',
    englishModel: 'Dali Pastel Hair Clip Set',
    brandName: 'Dali Dadmehr',
    categoryId: 'accessories',
    categoryLabel: 'اکسسوری و بدلیجات',
    image: hairclipsSetImg,
    gallery: [hairclipsSetImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 3,
    shortDescription:
      'پک ۶ عددی شامل ۴ کلیپس اکریلیک و مرواریدی به همراه ۲ عدد اسکرانچی ساتن ابریشمی ضدکشیدگی مو.',
    fullDescription:
      'ست اکسسوری موی دالی دادمهر با رنگ‌های پاستلی صورتی، یاسی و صدفی طراحی شده تا هم برای جمع‌کردن موی روزانه و هم برای تکمیل استایل مهمانی و عکس‌برداری انتخابی جذاب باشد.',
    variants: [
      {
        id: 'clips-pink-lilac',
        label: 'تم صورتی و یاسی · ۶ تکه',
        colorName: 'صورتی و یاسی',
        colorHex: '#e9a8cc',
        optionGroupLabel: 'چیدمان ست',
        optionValue: '۴ کلیپس + ۲ اسکرانچی ساتن',
        price: 460000,
        originalPrice: 580000,
        stock: 18,
        image: hairclipsSetImg,
      },
      {
        id: 'clips-pearl-ivory',
        label: 'تم صدفی و نباتی · ۶ تکه',
        colorName: 'صدفی و نباتی',
        colorHex: '#f3e9dc',
        optionGroupLabel: 'چیدمان ست',
        optionValue: '۴ کلیپس + ۲ اسکرانچی ساتن',
        price: 485000,
        stock: 9,
        image: hairclipsSetImg,
      },
    ],
    specs: [
      { label: 'تعداد اقلام', value: '۶ قطعه هماهنگ در یک بسته نمونه' },
      { label: 'جنس کلیپس‌ها', value: 'اکریلیک باکیفیت و تزئین مروارید مصنوعی' },
      { label: 'جنس اسکرانچی', value: 'پارچه ساتن براق لطیف مناسب محافظت از مو' },
      { label: 'مناسب موهای', value: 'کم‌حجم تا پرحجم با فنر فلزی مقاوم' },
    ],
    faqs: [
      {
        question: 'آیا اسکرانچی‌های ساتن به ساقه مو آسیب می‌زنند؟',
        answer: 'خیر، بافت نرم و لغزنده ساتن اصطکاک را کم کرده و از شکستگی و کشیدگی مو جلوگیری می‌کند.',
      },
    ],
  },
  {
    id: 'dali-mug-ribbon',
    title: 'ماگ سرامیکی فانتزی پاپیون‌دار همراه نعلبکی دالبری',
    englishModel: 'Dali Coquette Bow Mug',
    brandName: 'Dali Dadmehr',
    categoryId: 'fantasy',
    categoryLabel: 'کالاهای فانتزی و دکوری',
    image: mugBowImg,
    gallery: [mugBowImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 4,
    shortDescription:
      'ماگ سرامیکی دست‌ساز با نقوش برجسته پاپیون صورتی و زیرلیوانی لبه دالبری؛ محبوب‌ترین آیتم میز دخترانه.',
    fullDescription:
      'ماگ پاپیونی دالی دادمهر با لعاب براق کرم و صورتی، حال‌وهوای ترند Coquette را به میز کار، کافه‌خانگی یا هدیه دوستانه شما می‌آورد.',
    variants: [
      {
        id: 'mug-rose-280',
        label: 'صورتی و کرم · ۲۸۰ میلی‌لیتر',
        colorName: 'صورتی و کرم',
        colorHex: '#e89eb8',
        optionGroupLabel: 'حجم و ست',
        optionValue: '280ml + نعلبکی دالبری',
        price: 590000,
        originalPrice: 690000,
        stock: 15,
        image: mugBowImg,
      },
      {
        id: 'mug-strawberry-320',
        label: 'صورتی توت‌فرنگی · ۳۲۰ میلی‌لیتر',
        colorName: 'صورتی توت‌فرنگی',
        colorHex: '#d95591',
        optionGroupLabel: 'حجم و ست',
        optionValue: '320ml + نعلبکی دالبری',
        price: 640000,
        stock: 7,
        image: mugBowImg,
      },
    ],
    specs: [
      { label: 'جنس بدنه', value: 'سرامیک لعاب‌دار پخت بالا' },
      { label: 'گنجایش (نمونه)', value: '۲۸۰ تا ۳۲۰ میلی‌لیتر' },
      { label: 'اجزای بسته', value: 'ماگ پاپیون برجسته + نعلبکی هماهنگ' },
      { label: 'توصیه نگهداری', value: 'شستشوی دستی ملایم برای حفظ جلای پاپیون برجسته' },
    ],
    faqs: [
      {
        question: 'آیا نعلبکی همراه ماگ است؟',
        answer: 'بله، در هر دو تنوع نمونه، نعلبکی سرامیکی دالبری هماهنگ همراه ماگ ارائه می‌شود.',
      },
    ],
  },
  {
    id: 'dali-sunglasses-oval',
    title: 'عینک آفتابی فریم بیضی استایل ترند با دسته طلایی',
    englishModel: 'Dali Oval Chic Sunglasses',
    brandName: 'Dali Dadmehr',
    categoryId: 'accessories',
    categoryLabel: 'اکسسوری و بدلیجات',
    image: sunglassesChicImg,
    gallery: [sunglassesChicImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 5,
    shortDescription:
      'عینک آفتابی فریم بیضی سبک با ترکیب طرح لاک‌پشتی رز و دسته‌های فلزی ظریف مناسب استایل بهاره و تابستانه.',
    fullDescription:
      'عینک آفتابی بیضی یکی از پرطرفدارترین فرم‌های ترند سال است که به بیشتر فرم‌های صورت می‌آید و در کنار مینی‌بگ یا کاردیگان استایل شما را تکمیل می‌کند.',
    variants: [
      {
        id: 'sun-tortoise-rose',
        label: 'لاک‌پشتی رز · عدسی قهوه‌ای گرادینت',
        colorName: 'لاک‌پشتی رز',
        colorHex: '#b57b6c',
        optionGroupLabel: 'رنگ عدسی',
        optionValue: 'قهوه‌ای ملایم UV400',
        price: 740000,
        originalPrice: 890000,
        stock: 13,
        image: sunglassesChicImg,
      },
      {
        id: 'sun-blush-amber',
        label: 'رز شفاف · عدسی کهربایی',
        colorName: 'رز شفاف',
        colorHex: '#e5a9b4',
        optionGroupLabel: 'رنگ عدسی',
        optionValue: 'کهربایی روشن UV400',
        price: 760000,
        stock: 6,
        image: sunglassesChicImg,
      },
    ],
    specs: [
      { label: 'فرم فریم', value: 'بیضی باریک ترند (Oval Frame)' },
      { label: 'جنس فریم و دسته', value: 'استات صیقل‌خورده + دسته فلزی رنگ ثابت' },
      { label: 'محافظت نوری (نمونه)', value: 'پوشش استاندارد UV400' },
      { label: 'اقلام همراه', value: 'کیف پارچه‌ای و دستمال تمیزکننده' },
    ],
    faqs: [
      {
        question: 'این مدل برای چه فرم صورتی مناسب‌تر است؟',
        answer: 'فرم بیضی ظریف تعادل زیبایی روی صورت‌های گرد، قلبی‌شکل و مربعی ایجاد می‌کند.',
      },
    ],
  },
  {
    id: 'dali-cardigan-heart',
    title: 'کاردیگان بافت ظریف دخترانه دکمه مرواریدی طرح قلب',
    englishModel: 'Dali Heart Knit Cardigan',
    brandName: 'Dali Dadmehr',
    categoryId: 'apparel',
    categoryLabel: 'پوشاک دخترانه',
    image: cardiganKnitSvg,
    gallery: [cardiganKnitSvg],
    hasVariants: true,
    bestSellerRank: 6,
    shortDescription:
      'ژاکت جلو‌باز بافت گیس‌بافت با دکمه‌های مرواریدی و گلدوزی قلب؛ سبک و لطیف برای لایه‌پوشیدن.',
    fullDescription:
      'کاردیگان بافت دالی دادمهر با الهام از استایل‌های کالج و فانتزی طراحی شده است. دکمه‌های مرواریدی و سرآستین کشباف آن به‌راحتی با شلوار جین یا دامن ست می‌شوند.',
    variants: [
      {
        id: 'card-pink-s',
        label: 'صورتی گلبهی · سایز S/M',
        colorName: 'صورتی گلبهی',
        colorHex: '#f2a7c1',
        optionGroupLabel: 'سایز',
        optionValue: 'S / M (۳۶ تا ۴۰)',
        price: 1320000,
        originalPrice: 1520000,
        stock: 8,
        image: cardiganKnitSvg,
      },
      {
        id: 'card-pink-l',
        label: 'صورتی گلبهی · سایز L/XL',
        colorName: 'صورتی گلبهی',
        colorHex: '#f2a7c1',
        optionGroupLabel: 'سایز',
        optionValue: 'L / XL (۴۲ تا ۴۶)',
        price: 1320000,
        stock: 5,
        image: cardiganKnitSvg,
      },
    ],
    specs: [
      { label: 'بافت (نمونه)', value: 'نخ اکریلیک و پنبه ضدحساسیت' },
      { label: 'بسته‌شدن', value: '۴ عدد دکمه مرواریدی ظریف' },
      { label: 'فصل مناسب', value: 'بهار، پاییز و هوای خنک' },
    ],
    faqs: [
      {
        question: 'آیا بافت کاردیگان پرز می‌دهد؟',
        answer: 'در مشخصات نمونه این کالا از الیاف تابیده‌شده ظریف برای کاهش پرزدهی استفاده شده است.',
      },
    ],
  },
  {
    id: 'dali-tote-bloom',
    title: 'تودی‌بگ برزنتی دخترانه طرح گل رز و بند شانه پهن',
    englishModel: 'Dali Bloom Canvas Tote',
    brandName: 'Dali Dadmehr',
    categoryId: 'bags',
    categoryLabel: 'کیف و تودی‌بگ',
    image: toteCanvasSvg,
    gallery: [toteCanvasSvg],
    hasVariants: false,
    isSpecialOffer: true,
    bestSellerRank: 7,
    shortDescription:
      'کیف دوشی جادار مناسب دانشگاه و کتاب، از برزنت ضخیم با چاپ گل رز و جیب زیپ‌دار داخلی.',
    fullDescription:
      'تودی‌بگ برزنتی دالی دادمهر برای همراهی در دانشگاه، کلاس و خریدهای روزمره طراحی شده و به‌راحتی کتاب، دفترچه و تبلت را در خود جای می‌دهد.',
    variants: [
      {
        id: 'tote-cream-std',
        label: 'کرم طبیعی · بند صورتی',
        colorName: 'کرم طبیعی',
        colorHex: '#f5ece3',
        optionGroupLabel: 'ابعاد کیف',
        optionValue: '۳۸ × ۳۴ سانتی‌متر',
        price: 495000,
        originalPrice: 590000,
        stock: 22,
        image: toteCanvasSvg,
      },
    ],
    specs: [
      { label: 'جنس پارچه', value: 'برزنت کتان ضخیم ۱۲ اونس قابل شستشو' },
      { label: 'جیب داخلی', value: 'دارای یک جیب کوچک برای کارت و هندزفری' },
      { label: 'ظرفیت', value: 'مناسب کتاب، جزوه و لپ‌تاپ ۱۴ اینچ' },
    ],
    faqs: [
      {
        question: 'چاپ روی کیف در شستشو پاک نمی‌شود؟',
        answer: 'با شستشوی ملایم دستی و آب سرد، رنگ طرح گل ثابت باقی می‌ماند.',
      },
    ],
  },
  {
    id: 'dali-pearl-necklace',
    title: 'ست گردنبند و دستبند مروارید و پلاک قلب رزگلد',
    englishModel: 'Dali Pearl Heart Jewelry Set',
    brandName: 'Dali Dadmehr',
    categoryId: 'accessories',
    categoryLabel: 'اکسسوری و بدلیجات',
    image: pearlJewelrySvg,
    gallery: [pearlJewelrySvg],
    hasVariants: false,
    bestSellerRank: 8,
    shortDescription:
      'ست دو تکه ظریف با مرواریدهای صدفی و آویز قلب صورتی؛ مناسب استایل مینیمال و کادو دادن.',
    fullDescription:
      'این ست ظریف با کارت هدیه اختصاصی ارائه می‌شود و برای ست کردن با پیراهن‌های بهاره یا کاردیگان‌های یقه هفت جلوه‌ای لطیف دارد.',
    variants: [
      {
        id: 'jewel-rosegold-std',
        label: 'رزگلد و مروارید صدفی',
        colorName: 'رزگلد',
        colorHex: '#e59b8c',
        optionGroupLabel: 'طول زنجیر',
        optionValue: '۴۰ + ۵ سانتی‌متر قابل تنظیم',
        price: 540000,
        stock: 14,
        image: pearlJewelrySvg,
      },
    ],
    specs: [
      { label: 'جنس زنجیر (نمونه)', value: 'استیل رنگ ثابت با آبکاری رزگلد' },
      { label: 'اجزای ست', value: 'گردنبند آویز قلب + دستبند مرواریدی' },
      { label: 'بسته‌بندی', value: 'کارت جواهرات با طراحی مینیمال' },
    ],
    faqs: [
      {
        question: 'آیا طول گردنبند قابل تنظیم است؟',
        answer: 'بله، ۵ سانتی‌متر زنجیر اضافه برای تنظیم اندازه روی گردن دارد.',
      },
    ],
  },
  {
    id: 'dali-cloud-lamp',
    title: 'چراغ خواب سیلیکونی فانتزی طرح ابر خندان با نور گرم',
    englishModel: 'Dali Dreamy Cloud Night Lamp',
    brandName: 'Dali Dadmehr',
    categoryId: 'fantasy',
    categoryLabel: 'کالاهای فانتزی و دکوری',
    image: cloudLampSvg,
    gallery: [cloudLampSvg],
    hasVariants: false,
    bestSellerRank: 9,
    shortDescription:
      'آباژور رومیزی نرم و لمسی با سه سطح روشنایی ملایم؛ دکور جذاب میز تحریر و اتاق خواب دخترانه.',
    fullDescription:
      'چراغ خواب فانتزی طرح ابر با بدنه سیلیکونی لطیف و نور گرم چشم‌نواز، حس آرامش و زیبایی خاصی به میز آرایش یا کتابخانه شما می‌بخشد.',
    variants: [
      {
        id: 'lamp-cloud-warm',
        label: 'سفید ابری · نور آفتابی و پاستلی',
        colorName: 'سفید ابری',
        colorHex: '#ffeef5',
        optionGroupLabel: 'نوع تغذیه',
        optionValue: 'شارژی USB-C · ۳ سطح نور',
        price: 680000,
        originalPrice: 790000,
        stock: 10,
        image: cloudLampSvg,
      },
    ],
    specs: [
      { label: 'جنس بدنه', value: 'سیلیکون نرم بدون BPA و پایه طرح چوب' },
      { label: 'حالت‌های نور', value: '۳ شدت نور گرم با تغییر لمسی' },
      { label: 'ابعاد نمونه', value: '۱۴ × ۱۱ × ۹ سانتی‌متر' },
    ],
    faqs: [
      {
        question: 'چگونه نور چراغ خواب تغییر می‌کند؟',
        answer: 'با یک ضربه آرام روی بدنه سیلیکونی، شدت نور بین سه حالت کم، متوسط و زیاد جابه‌جا می‌شود.',
      },
    ],
  },
  {
    id: 'dali-giftbox-rose',
    title: 'باکس هدیه دخترانه پک رز و اکسسوری سورپرایز دالی دادمهر',
    englishModel: 'Dali Rose Surprise Gift Box',
    brandName: 'Dali Dadmehr',
    categoryId: 'giftsets',
    categoryLabel: 'پک و باکس هدیه',
    image: giftboxRoseSvg,
    gallery: [giftboxRoseSvg],
    hasVariants: true,
    shortDescription:
      'باکس کادویی روبان‌پیچ‌شده آماده هدیه شامل ماگ، اکسسوری مو، کارت یادداشت و پوشال فانتزی.',
    fullDescription:
      'پک هدیه دالی دادمهر انتخابی بی‌دردسر برای تولد و مناسبت‌های دوستانه است که با تم رنگی صورتی و چیدمان هدیه آماده تقدیم می‌شود.',
    variants: [
      {
        id: 'gift-classic-3',
        label: 'پک کلاسیک ۳ تکه · تم صورتی',
        colorName: 'صورتی رز',
        colorHex: '#d95591',
        optionGroupLabel: 'محتویات پک',
        optionValue: 'اسکرانچی + کلیپس + ماگ فانتزی',
        price: 1150000,
        originalPrice: 1350000,
        stock: 9,
        image: giftboxRoseSvg,
      },
      {
        id: 'gift-deluxe-5',
        label: 'پک لوکس ۵ تکه · تم رز و مروارید',
        colorName: 'رز و صدفی',
        colorHex: '#f2b8c6',
        optionGroupLabel: 'محتویات پک',
        optionValue: 'ماگ + ست مرواریدی + چراغ خواب + کلیپس',
        price: 1890000,
        stock: 4,
        image: giftboxRoseSvg,
      },
    ],
    specs: [
      { label: 'بسته‌بندی', value: 'جعبه سخت مقوایی همراه روبان ساتن و کارت پستال' },
      { label: 'تم رنگی', value: 'صورتی رز، کرم صدفی و جزئیات طلایی' },
      { label: 'مناسب برای', value: 'هدیه تولد، سالگرد دوستی و سورپرایز' },
    ],
    faqs: [
      {
        question: 'آیا کارت یادداشت داخل باکس قرار دارد؟',
        answer: 'بله، یک کارت یادداشت فانتزی متناسب با تم صورتی داخل هر باکس قرار می‌گیرد.',
      },
    ],
  },
];

export function getProductById(id: string | undefined): Product | undefined {
  if (!id) return undefined;
  return PRODUCTS.find((item) => item.id === id);
}
