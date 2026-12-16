export type JacketCategory =
  | 'all'
  | 'men'
  | 'women'
  | 'winter'
  | 'puffer'
  | 'suede'
  | 'casual'
  | 'new';

export type FeaturedTab = 'newest' | 'bestseller' | 'sale' | 'special';

export type JacketSize = 'S' | 'M' | 'L' | 'XL';

export interface Product {
  id: string;
  brand: string;
  name: string;
  faName: string;
  price: number;
  originalPrice: number | null;
  colorName: string;
  colorHex: string;
  image: string;
  categories: Exclude<JacketCategory, 'all'>[];
  featured: FeaturedTab[];
  specs: string;
  desc: string;
}

export interface CartItem {
  id: string;
  name: string;
  faName: string;
  price: number;
  image: string;
  size: JacketSize;
  qty: number;
}

export const BRAND_EXPERIENCE_IMAGE =
  'https://lh3.googleusercontent.com/aida/ALJJyrBy0SkNaklO4jIll-oJVirFoj2ufp4Q1VLZEpYjVfY7RHgULjTl1QyXFFWiN23bEvq1-pin_EAbwedK9PrxXbCzOhRrNyzI7BG_b0BxpKFLEWB_Nh1ulHcA5CMvNJc1nF7tj7wUMXrO22rYqxQcQZOiBD5X91CvBeAdTUuEs1EG2bBSPNkdVRTocwR4m9M8_yeoeBQ3nWww3ksHh-N0tTFV7NCvebI9oI5DtFMKWiSQ3m8QLaPi1DctAFHrt2S2DNxl';

export const PRODUCTS: Product[] = [
  {
    id: 'AV-01',
    brand: 'ROOTS',
    name: "Roots Women's Grandbay Insulated",
    faName: 'کاپشن پافر زنانه روتس گرندبی مشکی',
    price: 4500000,
    originalPrice: null,
    colorName: 'مشکی مات',
    colorHex: '#1A1918',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrAm4J9UW_VrP9Mxjbg6xWrjOyKelOGKVGntYtMMmpR8gyRL7ngB8On5P0AJhmStGR2gf8qioAadErBEhlqB3PxvpZIPN_OTl0NnSdw9LTI0KOCY1RT57NJV5LEmZY4qqEdcrNw19PeKVzI5lLc9JsWue_oBev4DrhjJRYM7V7gvTiJPjUAGjv7X0o6RVsWlhf6SygEWkls0yeUwMstQ5a3sOLcMq95es4PO2zsYwFapUNfMMqzAR4fUrKmJMyZKmDW4OYc',
    categories: ['women', 'winter', 'puffer', 'casual'],
    featured: ['newest', 'bestseller'],
    specs: 'پلی‌استر ضدآب با عایق حرارتی مصنوعی، کلاه ارگونومیک، زیپ مخفی جلو و جیب‌های مورب.',
    desc: 'طراحی شده با فرم اصلی کلاهدار، دوخت افقی منظم و برش زنانه دقیق مطابق نمونه اصلی.',
  },
  {
    id: 'AV-02',
    brand: 'ROOTS',
    name: "Roots Men's Grandbay Insulated Puffer",
    faName: 'کاپشن پافر مردانه روتس گرندبی قهوه‌ای تیره',
    price: 4500000,
    originalPrice: 5400000,
    colorName: 'قهوه‌ای زغالی',
    colorHex: '#2C221E',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrBQXj7WLmXFK5YVMo124A9BzZJTZFPcXIJvDHab0tgh5QPmoUW30zA48GxCgJa0chvY-KOlMIu8WRwF3c919YiFcTRq4SgPfLXhpO2PtL5iATaE-CehhjB5ld5eVyZUHTDaA60vzRgDlSA9z0zJV3pBG5tNDmWGZpXuOadlVyO2_FbvyQgv9qwPOyaByMeqaXXmkzDQ09PzREl4y5UOXdJUF-xMnm4bL7rZrAi2oV0dR-FWA_Uo_STa-UbBxNYKlcvKQXf3wg',
    categories: ['men', 'winter', 'puffer', 'casual'],
    featured: ['sale', 'bestseller'],
    specs: 'لایه بیرونی مقاوم در برابر باد، جیب‌های پاکتی دکمه‌دار، کلاه عایق و بند تنظیم کمر.',
    desc: 'حفظ کامل مدل یقه، نقاب دکمه‌دار روی زیپ و دو جیب بزرگ جلو در رنگ قهوه‌ای تیره.',
  },
  {
    id: 'AV-03',
    brand: "TOD'S",
    name: "Tod's Hooded Down Jacket",
    faName: 'کاپشن پر کلاهدار تادز سرمه‌ای با یقه چرم و پشم',
    price: 4500000,
    originalPrice: null,
    colorName: 'سرمه‌ای نیمه‌شب',
    colorHex: '#1F2A3C',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrDTbF5IfhoVc6RCO_MCOP_XrTQjQjBitTAoQF2YfxqdsUXh1XWlOHey_vUu757s5q9O7EnVgCJ1z3kligUTW5HqDTTD5XQYvUKc_hEdXXcehra764lptiU3iWzlpwGXutyGFLpFkG77pzQC6l93iJOf9SQQtBo_tazq-VKN83GWRvsmAoPqxYRZ_eIDw2er7yF4skBu25THQe3OPBVGi8GOgu6mZede4WAQW5K-RYq3g4cV7n7YoETv-Rp4uOHdjopDF84',
    categories: ['men', 'winter', 'puffer', 'new'],
    featured: ['newest', 'special'],
    specs: 'نایلون لوکس مات، پر غاز طبیعی، آستر داخلی یقه به رنگ عسلی برنزه و سرآستین کشباف.',
    desc: 'کاپشن شاخص کلکسیون تادز با ترکیب سرمه‌ای عمیق و جزئیات داخلی یقه عسلی.',
  },
  {
    id: 'AV-04',
    brand: 'GENEVA',
    name: 'GENEVA Eco Packable Insulated',
    faName: 'کاپشن سبک و جمع‌شونده ژنو ذغالی',
    price: 4500000,
    originalPrice: 5400000,
    colorName: 'ذغالی دودی',
    colorHex: '#353431',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrC5WdFeMupBSZhSk_TZaq3qi5yMHRD4ULCaFaS-mOa5bFWyen4_Jow9043zuSyYg-OnxCqz2s3bSN58cO7mWKvqE3vpxzLyvl4qacR-VT2C9DWDRFTbZQI1GBDN7xruE3b_WNjNQecRx626RW-TngtiK0Grt3-K23F2mJOzLhK6y9KHOyc_W87EOvJTuYz2khofQTOdHBIrKwmrFtneuK7mj31EN-QXPGaxCxGTa8FWC6Lm9ciHFdwBt3kgd6VZZACd0g',
    categories: ['men', 'women', 'casual', 'puffer'],
    featured: ['sale', 'bestseller'],
    specs: 'الیاف بازیافتی دوستدار محیط زیست، دوخت افقی ظریف، یقه ایستاده و وزن فوق‌سبک.',
    desc: 'مناسب استفاده روزمره و سفر با قابلیت جمع‌شدن و حفظ دقیق خطوط دوخت افقی.',
  },
  {
    id: 'AV-05',
    brand: "TOD'S",
    name: "Tod's Down Jacket Water-Repellent",
    faName: 'کاپشن پر ضدآب تادز یقه ایستاده سرمه‌ای',
    price: 4500000,
    originalPrice: null,
    colorName: 'سرمه‌ای عمیق',
    colorHex: '#1C2536',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrB4UWmrDqDseFjbFmq01Q-tPbiu1BglOHWh3ohnDXcNSkNc-S-i0WbuKSPkABOhjzc6MFWw71HujDiAzndfYD77oz82OMsGMLKDabiO5K0KtMypfVqtBPmR35sQILCmqsgOgK4ZONyWT3dLVmMb-92N4NvmH7N2yCtxtesWrtykfuKf973IO5oj97dNKiS4uNH5Z0et_8AqQC_Ol4Wk6RaMdA2AyrwqlkVOuofZbSapSapm2ONdME7clXCd3dhhf0pF',
    categories: ['men', 'winter', 'puffer', 'new'],
    featured: ['newest', 'special'],
    specs: 'پارچه فنی ضدآب ایتالیایی، یقه ایستاده بلند، نقاب مخفی زیپ و حجم‌دهی مهندسی‌شده.',
    desc: 'معماری مینیمال بدون کلاه با یقه ایستاده مستحکم و بالشتک‌های پر عریض.',
  },
  {
    id: 'AV-06',
    brand: "TOD'S",
    name: "Tod's Down Jacket Silk & Suede",
    faName: 'کاپشن پر ابریشم و جیر تادز بژ گرم',
    price: 4500000,
    originalPrice: null,
    colorName: 'بژ تاوپ گرم',
    colorHex: '#9E8574',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrAVqkDuGRfWwtys9dwtfVvqxD4lFV7YkD98ALDFiHj3ahzo8pMV8mnIvjs72iwh4wv-WTLycMwjTQHbqIVud_fxhXbr2RmVIOP5EUl8XveErYKRlih20YSGBUQcybfYVKaZN0zwFw4X_9uCmzJ7PiyjrvuVbxP-GR0xTwcnHiAn08IN51HHQVD8G5kBNmxSLX8yJQGRWrTTstV4mY9faJgM0A2p7gYfeULl0jbU2XH63KGDfGdU-fae8G0Y185VtzrddQ',
    categories: ['men', 'women', 'winter', 'suede', 'new'],
    featured: ['newest', 'special'],
    specs: 'ترکیب ابریشم فنی و جیر نرم، یقه ایستاده، سرآستین بافت کشی و عایق پر غاز.',
    desc: 'شاخص‌ترین اثر کلکسیون زمستانی در طیف رنگ بژ گرم با بافت مخملی جیر و ابریشم.',
  },
];

export const CATEGORY_FILTERS: { id: JacketCategory; label: string }[] = [
  { id: 'all', label: 'همه کاپشن‌ها' },
  { id: 'men', label: 'مردانه' },
  { id: 'women', label: 'زنانه' },
  { id: 'winter', label: 'زمستانی' },
  { id: 'puffer', label: 'پافر' },
  { id: 'suede', label: 'جیر و چرم' },
  { id: 'casual', label: 'کژوال' },
  { id: 'new', label: 'جدیدترین‌ها' },
];

export const FEATURED_TABS: { id: FeaturedTab; label: string }[] = [
  { id: 'newest', label: 'جدیدترین‌ها' },
  { id: 'bestseller', label: 'پرفروش‌ترین‌ها' },
  { id: 'sale', label: 'تخفیف‌دار' },
  { id: 'special', label: 'ویژه کلکسیون' },
];

export function formatPrice(val: number): string {
  return Number(val).toLocaleString('fa-IR') + ' تومان';
}
