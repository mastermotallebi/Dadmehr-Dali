export interface BrandPalette {
  primary: string;
  primaryHover: string;
  primarySoft: string;
  secondary: string;
  background: string;
  surface: string;
  surfaceAlt: string;
  text: string;
  muted: string;
  border: string;
  dark: string;
  darkElevated: string;
}

export interface BrandConfig {
  id: string;
  persianName: string;
  latinName: string;
  domainTitle: string;
  slogan: string;
  description: string;
  previewNotice: string;
  logoUrl?: string;
  palette: BrandPalette;
  searchKeywords: string[];
}

export const BRAND: BrandConfig = {
  id: 'dali-dadmehr',
  persianName: 'دالی دادمهر',
  latinName: 'Dali Dadmehr',
  domainTitle: 'محصولات دخترانه، پوشاک و اکسسوری ترند',
  slogan: 'استایل خاص، به رنگ رویاهای تو',
  description:
    'پیش‌نمایش فروشگاه اینترنتی دالی دادمهر برای نمایش انواع پوشاک دخترانه، کیف، اکسسوری و کالاهای خاص و فانتزی مطابق با ترندهای روز و سلیقه دختران جوان.',
  previewNotice: 'پیش‌نمایش طراحی؛ محصولات، قیمت‌ها و موجودی نمایشی هستند.',
  logoUrl: `${import.meta.env.BASE_URL}assets/aistudio/584298941_17990795582903744_1557826462811771884_n_84c748d9.jpg`,
  palette: {
    primary: '#e0709f',
    primaryHover: '#c44b7e',
    primarySoft: 'rgba(224, 112, 159, 0.14)',
    secondary: '#0f766e',
    background: '#fdf7fa',
    surface: '#ffffff',
    surfaceAlt: '#fbeaf1',
    text: '#381627',
    muted: '#7d4d64',
    border: '#f3d7e4',
    dark: '#b84477',
    darkElevated: '#9c3261',
  },
  searchKeywords: [
    'هودی دخترانه',
    'مینی‌بگ کراس‌بادی',
    'کلیپس مرواریدی',
    'ماگ پاپیونی',
    'عینک آفتابی',
    'باکس هدیه',
  ],
};

export function getBrandStorageKey(key: string): string {
  return `${BRAND.id}_${key}`;
}

export function applyBrandCssVariables(palette: BrandPalette = BRAND.palette): void {
  if (typeof document === 'undefined') return;
  const root = document.documentElement;
  root.style.setProperty('--brand-primary', palette.primary);
  root.style.setProperty('--brand-primary-hover', palette.primaryHover);
  root.style.setProperty('--brand-primary-soft', palette.primarySoft);
  root.style.setProperty('--brand-secondary', palette.secondary);
  root.style.setProperty('--brand-background', palette.background);
  root.style.setProperty('--brand-surface', palette.surface);
  root.style.setProperty('--brand-surface-alt', palette.surfaceAlt);
  root.style.setProperty('--brand-text', palette.text);
  root.style.setProperty('--brand-muted', palette.muted);
  root.style.setProperty('--brand-border', palette.border);
  root.style.setProperty('--brand-dark', palette.dark);
  root.style.setProperty('--brand-dark-elevated', palette.darkElevated);
}
