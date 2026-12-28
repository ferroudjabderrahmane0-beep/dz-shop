export type Locale = "fr" | "ar";

export const LOCALE_COOKIE = "dz_locale";

export function normalizeLocale(value?: string | null): Locale {
  return value === "ar" ? "ar" : "fr";
}

export const dictionary = {
  fr: {
    brandFallback: "Maison Élégance DZ",
    nav: {
      home: "Accueil",
      shop: "Boutique",
      offers: "Offres",
      about: "À propos",
      delivery: "Livraison",
      contact: "Contact",
      searchPlaceholder: "Rechercher un article...",
      search: "Rechercher",
    },
    home: {
      categories: "Nos catégories",
      categoriesSub: "Parcourez nos collections par style",
      featured: "Sélection vedette",
      newArrivals: "Nouveautés",
      viewAll: "Voir tout",
      emptyCatalogTitle: "Nouvelle collection bientôt disponible",
      emptyCatalogText:
        "Nous préparons nos prochains articles. Contactez-nous directement sur WhatsApp pour connaître les disponibilités du moment.",
    },
    shop: {
      title: "Boutique",
      subtitle: "Filtrez par catégorie, taille, couleur ou budget en DZD",
      filters: "Filtres",
      clearFilters: "Réinitialiser",
      allCategories: "Toutes les catégories",
      category: "Catégorie",
      priceRange: "Prix (DZD)",
      minPrice: "Min",
      maxPrice: "Max",
      size: "Taille",
      color: "Couleur",
      sort: "Trier par",
      sortNewest: "Plus récents",
      sortPriceAsc: "Prix croissant",
      sortPriceDesc: "Prix décroissant",
      apply: "Appliquer",
      results: "article(s)",
      noResults: "Aucun article ne correspond à vos critères.",
    },
    footer: {
      shop: "Boutique",
      info: "Informations",
      contact: "Contact",
      about: "À propos",
      delivery: "Informations de livraison",
      returns: "Retours & échanges",
      privacy: "Politique de confidentialité",
      terms: "Conditions générales",
      rights: "Tous droits réservés.",
    },
  },
  ar: {
    brandFallback: "دار الأناقة الجزائرية",
    nav: {
      home: "الرئيسية",
      shop: "المتجر",
      offers: "العروض",
      about: "من نحن",
      delivery: "التوصيل",
      contact: "اتصل بنا",
      searchPlaceholder: "ابحث عن منتج...",
      search: "بحث",
    },
    home: {
      categories: "تصفح حسب الفئة",
      categoriesSub: "اختر الإطلالة التي تناسبك",
      featured: "منتجات مميزة",
      newArrivals: "وصل حديثاً",
      viewAll: "عرض الكل",
      emptyCatalogTitle: "التشكيلة الجديدة قريباً",
      emptyCatalogText:
        "نعمل حالياً على إضافة أحدث القطع. يمكنك التواصل معنا مباشرة عبر واتساب للاستفسار عن المتوفر حالياً.",
    },
    shop: {
      title: "المتجر",
      subtitle: "صفّ المنتجات حسب الفئة، المقاس، اللون أو السعر بالدينار الجزائري",
      filters: "تصفية",
      clearFilters: "إعادة تعيين",
      allCategories: "جميع الفئات",
      category: "الفئة",
      priceRange: "السعر (دج)",
      minPrice: "الحد الأدنى",
      maxPrice: "الحد الأقصى",
      size: "المقاس",
      color: "اللون",
      sort: "الترتيب",
      sortNewest: "الأحدث",
      sortPriceAsc: "السعر: من الأقل إلى الأعلى",
      sortPriceDesc: "السعر: من الأعلى إلى الأقل",
      apply: "تطبيق",
      results: "منتج",
      noResults: "لا توجد منتجات مطابقة لخيارات البحث.",
    },
    footer: {
      shop: "المتجر",
      info: "معلومات",
      contact: "تواصل معنا",
      about: "من نحن",
      delivery: "معلومات التوصيل",
      returns: "سياسة الاستبدال والإرجاع",
      privacy: "سياسة الخصوصية",
      terms: "الشروط والأحكام",
      rights: "جميع الحقوق محفوظة.",
    },
  },
} as const;

export type Dictionary = (typeof dictionary)[Locale];
