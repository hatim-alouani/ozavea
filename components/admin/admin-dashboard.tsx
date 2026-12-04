
"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import type { ReactNode } from "react";
import { supabasePublic } from "@/lib/supabase";

const supabase = supabasePublic();

type Product = {
  id: string;
  slug: string;
  category: string;
  name_ar: string;
  name_fr: string;
  name_en: string;
  description_ar: string;
  description_fr: string;
  description_en: string;
  price: number;
  discount_price: number | null;
  quantity: number;
  image_url: string;
  active: boolean;
};

type ProductForm = Omit<Product, "id">;
type AdminLanguage = "ar" | "fr";

const emptyProduct: ProductForm = {
  slug: "",
  category: "perfume",
  name_ar: "",
  name_fr: "",
  name_en: "",
  description_ar: "",
  description_fr: "",
  description_en: "",
  price: 0,
  discount_price: null,
  quantity: 0,
  image_url: "",
  active: true,
};

const adminCopy = {
  ar: {
    loadFailed: "تعذر تحميل المنتجات.",
    invalidImage: "يرجى اختيار صورة بصيغة JPG أو PNG أو WEBP.",
    imageTooLarge: "يجب أن يكون حجم الصورة أقل من 5 ميغابايت.",
    uploadFailed: "فشل رفع الصورة.",
    uploadFailedPrefix: "فشل رفع الصورة",
    invalidProduct: "يرجى التحقق من اسم المنتج والسعر والكمية.",
    waitForUpload: "يرجى الانتظار حتى يكتمل رفع الصورة.",
    invalidDiscount: "يجب أن يكون سعر التخفيض أقل من السعر الأصلي.",
    saveFailed: "تعذر حفظ المنتج.",
    saveFailedPrefix: "فشل حفظ المنتج",
    confirmDelete: "هل أنت متأكد من حذف هذا العطر؟",
    deleteFailed: "فشل حذف المنتج",
    statusFailed: "فشل تحديث الحالة",
    admin: "الإدارة",
    workspace: "مساحة العمل",
    overview: "نظرة عامة",
    productsInventory: "المنتجات والمخزون",
    discounts: "التخفيضات",
    storeManager: "مدير OZAVEA",
    storeAdmin: "مدير المتجر",
    viewStore: "عرض واجهة المتجر",
    storeManagement: "إدارة المتجر",
    loading: "جارٍ تحميل المنتجات من Supabase…",
    storeSummary: "ملخص متجرك",
    managePerfumes: "أدر مجموعة العطور والمخزون.",
    addPerfume: "إضافة عطر",
    totalProducts: "إجمالي المنتجات",
    inCatalog: "في كتالوجك",
    inStock: "متوفر",
    inStockDetail: "منتجات في المخزون",
    outOfStock: "نفد المخزون",
    outOfStockDetail: "تحتاج إلى إعادة التزويد",
    discounted: "ضمن التخفيضات",
    discountedDetail: "منتجات ترويجية",
    stockOverview: "نظرة عامة على المخزون",
    available: "منتجات متوفرة",
    unavailable: "منتجات غير متوفرة",
    showUnavailable: "عرض المنتجات غير المتوفرة",
    catalogManagement: "إدارة الكتالوج",
    inventory: "مخزون المنتجات",
    addProduct: "إضافة منتج",
    searchPlaceholder: "ابحث عن عطر...",
    allProducts: "كل المنتجات",
    discountedFilter: "مخفض",
    hidden: "مخفي",
    product: "المنتج",
    price: "السعر",
    discount: "التخفيض",
    stock: "المخزون",
    status: "الحالة",
    actions: "الإجراءات",
    mad: "درهم",
    discountSuffix: "خصم",
    active: "نشط",
    editProduct: "تعديل المنتج",
    hideProduct: "إخفاء المنتج",
    publishProduct: "نشر المنتج",
    deleteProduct: "حذف المنتج",
    noProducts: "لم يتم العثور على منتجات",
    tryAgain: "جرّب البحث أو التصفية مرة أخرى.",
    showing: "عرض",
    of: "من",
    productsCount: "منتجات",
    ozaveaManagement: "إدارة OZAVEA",
    inventoryManagement: "إدارة المخزون",
    productManagement: "إدارة المنتجات",
    editPerfume: "تعديل العطر",
    newPerfume: "إضافة عطر جديد",
    productDetails: "تفاصيل المنتج",
    slugLabel: "الرابط المختصر (يُنشأ تلقائيًا إذا تُرك فارغًا)",
    category: "الفئة",
    names: "أسماء المنتج",
    englishName: "الاسم (بالإنجليزية)",
    frenchName: "الاسم (بالفرنسية)",
    arabicName: "الاسم (بالعربية)",
    englishPerfumeName: "اسم العطر بالإنجليزية",
    perfumeName: "اسم العطر",
    frenchPerfumeName: "اسم العطر بالفرنسية",
    arabicPerfumeName: "اسم العطر",
    descriptions: "الأوصاف",
    englishDescription: "الوصف (بالإنجليزية)",
    frenchDescription: "الوصف (بالفرنسية)",
    arabicDescription: "الوصف (بالعربية)",
    pricingStock: "السعر والمخزون",
    originalPrice: "السعر الأصلي (درهم مغربي)",
    salePrice: "سعر التخفيض (درهم مغربي)",
    optional: "اختياري",
    quantity: "الكمية في المخزون",
    productImage: "صورة المنتج",
    uploadingImage: "جارٍ رفع الصورة…",
    uploadImage: "رفع صورة المنتج",
    imageRequirements: "JPG أو PNG أو WEBP · الحد الأقصى لحجم الملف 5 ميغابايت",
    uploadingToStorage: "جارٍ الرفع إلى تخزين Supabase…",
    imagePreview: "معاينة المنتج",
    removeImage: "إزالة الصورة",
    productVisibility: "ظهور المنتج في المتجر",
    publish: "نشر المنتج",
    visibleToCustomers: "مرئي للعملاء في واجهة المتجر",
    cancel: "إلغاء",
    saving: "جارٍ الحفظ…",
    saveChanges: "حفظ التغييرات",
    createProduct: "إنشاء المنتج",
  },
  fr: {
    loadFailed: "Impossible de charger les produits.",
    invalidImage: "Choisissez une image au format JPG, PNG ou WEBP.",
    imageTooLarge: "L’image doit faire moins de 5 Mo.",
    uploadFailed: "Échec du téléchargement de l’image.",
    uploadFailedPrefix: "Échec du téléchargement de l’image",
    invalidProduct: "Vérifiez le nom, le prix et la quantité du produit.",
    waitForUpload: "Veuillez attendre la fin du téléchargement de l’image.",
    invalidDiscount: "Le prix remisé doit être inférieur au prix d’origine.",
    saveFailed: "Impossible d’enregistrer le produit.",
    saveFailedPrefix: "Échec de l’enregistrement du produit",
    confirmDelete: "Voulez-vous vraiment supprimer ce parfum ?",
    deleteFailed: "Échec de la suppression du produit",
    statusFailed: "Échec de la mise à jour du statut",
    admin: "Administration",
    workspace: "Espace de travail",
    overview: "Vue d’ensemble",
    productsInventory: "Produits et stock",
    discounts: "Promotions",
    storeManager: "Gestionnaire OZAVEA",
    storeAdmin: "Gestionnaire de boutique",
    viewStore: "Voir la boutique",
    storeManagement: "Gestion de la boutique",
    loading: "Chargement des produits depuis Supabase…",
    storeSummary: "Résumé de votre boutique",
    managePerfumes: "Gérez votre collection de parfums et votre stock.",
    addPerfume: "Ajouter un parfum",
    totalProducts: "Nombre total de produits",
    inCatalog: "Dans votre catalogue",
    inStock: "En stock",
    inStockDetail: "Produits disponibles",
    outOfStock: "Rupture de stock",
    outOfStockDetail: "À réapprovisionner",
    discounted: "En promotion",
    discountedDetail: "Produits promotionnels",
    stockOverview: "Aperçu du stock",
    available: "produits disponibles",
    unavailable: "produits indisponibles",
    showUnavailable: "Voir les produits indisponibles",
    catalogManagement: "Gestion du catalogue",
    inventory: "Stock des produits",
    addProduct: "Ajouter un produit",
    searchPlaceholder: "Rechercher un parfum…",
    allProducts: "Tous les produits",
    discountedFilter: "En promotion",
    hidden: "Masqué",
    product: "Produit",
    price: "Prix",
    discount: "Remise",
    stock: "Stock",
    status: "Statut",
    actions: "Actions",
    mad: "MAD",
    discountSuffix: "de remise",
    active: "Actif",
    editProduct: "Modifier le produit",
    hideProduct: "Masquer le produit",
    publishProduct: "Publier le produit",
    deleteProduct: "Supprimer le produit",
    noProducts: "Aucun produit trouvé",
    tryAgain: "Essayez une autre recherche ou un autre filtre.",
    showing: "Affichage de",
    of: "sur",
    productsCount: "produits",
    ozaveaManagement: "Gestion OZAVEA",
    inventoryManagement: "Gestion du stock",
    productManagement: "Gestion des produits",
    editPerfume: "Modifier le parfum",
    newPerfume: "Ajouter un parfum",
    productDetails: "Détails du produit",
    slugLabel: "Identifiant (généré automatiquement si laissé vide)",
    category: "Catégorie",
    names: "Noms du produit",
    englishName: "Nom (anglais)",
    frenchName: "Nom (français)",
    arabicName: "Nom (arabe)",
    englishPerfumeName: "Nom du parfum en anglais",
    perfumeName: "Nom du parfum",
    frenchPerfumeName: "Nom du parfum en français",
    arabicPerfumeName: "Nom du parfum en arabe",
    descriptions: "Descriptions",
    englishDescription: "Description (anglais)",
    frenchDescription: "Description (français)",
    arabicDescription: "Description (arabe)",
    pricingStock: "Prix et stock",
    originalPrice: "Prix d’origine (MAD)",
    salePrice: "Prix remisé (MAD)",
    optional: "Facultatif",
    quantity: "Quantité en stock",
    productImage: "Image du produit",
    uploadingImage: "Téléchargement en cours…",
    uploadImage: "Télécharger une image",
    imageRequirements: "JPG, PNG ou WEBP · 5 Mo maximum",
    uploadingToStorage: "Envoi vers le stockage Supabase…",
    imagePreview: "Aperçu du produit",
    removeImage: "Supprimer l’image",
    productVisibility: "Visibilité du produit dans la boutique",
    publish: "Publier le produit",
    visibleToCustomers: "Visible par les clients dans la boutique",
    cancel: "Annuler",
    saving: "Enregistrement…",
    saveChanges: "Enregistrer les modifications",
    createProduct: "Créer le produit",
  },
} as const;

const money = (value: number, language: AdminLanguage) =>
  new Intl.NumberFormat(language === "ar" ? "ar-MA" : "fr-MA", {
    maximumFractionDigits: 2,
  }).format(value);

function slugify(value: string) {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function normalizeProduct(row: any): Product {
  return {
    ...row,
    slug: row.slug ?? "",
    category: row.category ?? "perfume",
    price: Number(row.price ?? 0),
    discount_price:
      row.discount_price == null ? null : Number(row.discount_price),
    quantity: Number(row.quantity ?? 0),
    image_url: row.image_url ?? "",
    active: Boolean(row.active),
  };
}

export default function AdminDashboard() {
  const [language, setLanguage] = useState<AdminLanguage>("ar");
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [uploadingImage, setUploadingImage] = useState(false);
  const [pageError, setPageError] = useState("");

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<ProductForm>({ ...emptyProduct });
  const [mobileMenu, setMobileMenu] = useState(false);
  const t = adminCopy[language];

  useEffect(() => {
    const savedLanguage = window.localStorage.getItem("ozavea-admin-language");
    if (savedLanguage === "ar" || savedLanguage === "fr") {
      setLanguage(savedLanguage);
    }
  }, []);

  function toggleLanguage() {
    const nextLanguage = language === "ar" ? "fr" : "ar";
    setLanguage(nextLanguage);
    window.localStorage.setItem("ozavea-admin-language", nextLanguage);
  }

  // LOAD PRODUCTS
  useEffect(() => {
    async function loadProducts() {
      setLoading(true);
      setPageError("");

      try {
        const { data, error } = await supabase
          .from("products")
          .select("*")
          .order("created_at", { ascending: false });

        if (error) throw error;
        setProducts((data ?? []).map(normalizeProduct));
      } catch (error) {
        const savedLanguage = window.localStorage.getItem("ozavea-admin-language");
        const errorCopy = savedLanguage === "fr" ? adminCopy.fr : adminCopy.ar;
        setPageError(
          error instanceof Error ? error.message : errorCopy.loadFailed,
        );
      } finally {
        setLoading(false);
      }
    }

    loadProducts();
  }, []);

  const totalProducts = products.length;
  const inStock = products.filter((p) => p.quantity > 0).length;
  const outOfStock = products.filter((p) => p.quantity === 0).length;
  const discounted = products.filter(
    (p) => p.discount_price !== null && p.discount_price < p.price,
  ).length;

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const text = search.toLowerCase();

      const matchesSearch =
        product.name_en.toLowerCase().includes(text) ||
        product.name_fr.toLowerCase().includes(text) ||
        product.name_ar.includes(search);

      const matchesFilter =
        filter === "all" ||
        (filter === "stock" && product.quantity > 0) ||
        (filter === "out" && product.quantity === 0) ||
        (filter === "discount" &&
          product.discount_price !== null &&
          product.discount_price < product.price) ||
        (filter === "hidden" && !product.active);

      return matchesSearch && matchesFilter;
    });
  }, [products, search, filter]);

  function openNewProduct() {
    setEditingId(null);
    setForm({ ...emptyProduct });
    setModalOpen(true);
  }

  function openEditProduct(product: Product) {
    setEditingId(product.id);
    setForm({
      slug: product.slug,
      category: product.category,
      name_ar: product.name_ar,
      name_fr: product.name_fr,
      name_en: product.name_en,
      description_ar: product.description_ar,
      description_fr: product.description_fr,
      description_en: product.description_en,
      price: product.price,
      discount_price: product.discount_price,
      quantity: product.quantity,
      image_url: product.image_url,
      active: product.active,
    });
    setModalOpen(true);
  }

  function updateField<K extends keyof ProductForm>(
    key: K,
    value: ProductForm[K],
  ) {
    setForm((current) => ({ ...current, [key]: value }));
  }

  // UPLOAD IMAGE TO SUPABASE STORAGE
  async function handleImageUpload(file: File | undefined) {
    if (!file) return;

    const allowedTypes = ["image/jpeg", "image/png", "image/webp"];

    if (!allowedTypes.includes(file.type)) {
      alert(t.invalidImage);
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      alert(t.imageTooLarge);
      return;
    }

    setUploadingImage(true);
    setPageError("");

    try {
      const extension = file.name.split(".").pop()?.toLowerCase() || "jpg";
      const filePath = `${crypto.randomUUID()}.${extension}`;

      const { error: uploadError } = await supabase.storage
        .from("product-images")
        .upload(filePath, file, {
          cacheControl: "3600",
          upsert: false,
          contentType: file.type,
        });

      if (uploadError) throw uploadError;

      const { data } = supabase.storage
        .from("product-images")
        .getPublicUrl(filePath);

      updateField("image_url", data.publicUrl);
    } catch (error) {
      const message =
        error instanceof Error ? error.message : t.uploadFailed;
      setPageError(message);
      alert(`${t.uploadFailedPrefix}: ${message}`);
    } finally {
      setUploadingImage(false);
    }
  }

  // SAVE PRODUCT TO DATABASE
  async function saveProduct() {
    if (!(form.name_ar.trim() || form.name_fr.trim() || form.name_en.trim()) || form.price < 0 || form.quantity < 0) {
      alert(t.invalidProduct);
      return;
    }

    if (uploadingImage) {
      alert(t.waitForUpload);
      return;
    }

    if (
      form.discount_price !== null &&
      (form.discount_price < 0 || form.discount_price >= form.price)
    ) {
      alert(t.invalidDiscount);
      return;
    }

    const productData = {
      ...form,
      slug: form.slug.trim() || slugify(form.name_en || form.name_fr || form.name_ar),
      category: form.category || "perfume",
      price: Number(form.price),
      discount_price:
        form.discount_price === null ? null : Number(form.discount_price),
      quantity: Number(form.quantity),
      updated_at: new Date().toISOString(),
    };

    setSaving(true);
    setPageError("");

    try {
      if (editingId) {
        const { data, error } = await supabase
          .from("products")
          .update(productData)
          .eq("id", editingId)
          .select()
          .single();

        if (error) throw error;

        const updated = normalizeProduct(data);
        setProducts((current) =>
          current.map((p) => (p.id === editingId ? updated : p)),
        );
      } else {
        const { data, error } = await supabase
          .from("products")
          .insert(productData)
          .select()
          .single();

        if (error) throw error;

        setProducts((current) => [normalizeProduct(data), ...current]);
      }

      setModalOpen(false);
    } catch (error) {
      const message =
        error instanceof Error ? error.message : t.saveFailed;
      setPageError(message);
      alert(`${t.saveFailedPrefix}: ${message}`);
    } finally {
      setSaving(false);
    }
  }

  // DELETE PRODUCT
  async function deleteProduct(id: string) {
    if (!confirm(t.confirmDelete)) return;

    setPageError("");

    const { error } = await supabase.from("products").delete().eq("id", id);

    if (error) {
      setPageError(error.message);
      alert(`${t.deleteFailed}: ${error.message}`);
      return;
    }

    setProducts((current) => current.filter((p) => p.id !== id));
  }

  // PUBLISH / HIDE
  async function toggleActive(id: string) {
    const product = products.find((p) => p.id === id);
    if (!product) return;

    const nextActive = !product.active;

    const { error } = await supabase
      .from("products")
      .update({
        active: nextActive,
        updated_at: new Date().toISOString(),
      })
      .eq("id", id);

    if (error) {
      setPageError(error.message);
      alert(`${t.statusFailed}: ${error.message}`);
      return;
    }

    setProducts((current) =>
      current.map((p) => (p.id === id ? { ...p, active: nextActive } : p)),
    );
  }

  return (
    <div className="oz-admin" dir={language === "ar" ? "rtl" : "ltr"} lang={language}>
      {mobileMenu && (
        <div
          className="oz-admin-overlay"
          onClick={() => setMobileMenu(false)}
        />
      )}

      {/* SIDEBAR */}
      <aside className={`oz-admin-sidebar ${mobileMenu ? "is-open" : ""}`}>
        <div className="oz-admin-logo">
          <Link href="/ar" className="oz-admin-brand">OZAVEA</Link>
          <span>{t.admin}</span>
        </div>

        <div className="oz-admin-nav-label">{t.workspace}</div>

        <button className="oz-admin-nav-item active">
          <span>▦</span> {t.overview}
        </button>

        <button
          className="oz-admin-nav-item"
          onClick={() => {
            setFilter("all");
            setMobileMenu(false);
            document.getElementById("inventory")?.scrollIntoView({
              behavior: "smooth",
            });
          }}
        >
          <span>▤</span> {t.productsInventory}
        </button>

        <button
          className="oz-admin-nav-item"
          onClick={() => {
            setFilter("discount");
            setMobileMenu(false);
            document.getElementById("inventory")?.scrollIntoView({
              behavior: "smooth",
            });
          }}
        >
          <span>％</span> {t.discounts}
        </button>

        <div className="oz-admin-sidebar-bottom">
          <div className="oz-admin-profile">
            <div className="oz-admin-avatar">O</div>
            <div>
              <strong>{t.storeManager}</strong>
              <small>{t.storeAdmin}</small>
            </div>
          </div>

          <Link href="/" className="oz-admin-back">↗ {t.viewStore}</Link>
        </div>
      </aside>

      {/* MAIN */}
      <main className="oz-admin-main">
        <header className="oz-admin-topbar">
          <button
            className="oz-admin-mobile-toggle"
            onClick={() => setMobileMenu(true)}
          >
            ☰
          </button>

          <div className="oz-admin-breadcrumb">
            <span>{t.workspace}</span> / <strong>{t.overview}</strong>
          </div>

          <div className="oz-admin-topbar-right">
            <span className="oz-admin-live-dot" />
            <span>{t.storeManagement}</span>
            <button type="button" className="oz-admin-secondary" onClick={toggleLanguage}>
              {language === "ar" ? "Français" : "العربية"}
            </button>
          </div>
        </header>

        <div className="oz-admin-content">
          {pageError && (
            <div role="alert" className="oz-admin-error">{pageError}</div>
          )}

          {loading && (
            <div className="oz-admin-loading">{t.loading}</div>
          )}

          <section className="oz-admin-welcome">
            <div>
              <p className="oz-admin-eyebrow">{t.storeSummary}</p>
              <h1>{t.overview}</h1>
              <p>{t.managePerfumes}</p>
            </div>
            <button className="oz-admin-primary" onClick={openNewProduct}>
              <span>＋</span> {t.addPerfume}
            </button>
          </section>

          {/* STATISTICS */}
          <section className="oz-admin-stats">
            <StatCard label={t.totalProducts} value={totalProducts} icon="▦" detail={t.inCatalog} />
            <StatCard label={t.inStock} value={inStock} icon="✓" detail={t.inStockDetail} />
            <StatCard label={t.outOfStock} value={outOfStock} icon="!" detail={t.outOfStockDetail} warning />
            <StatCard label={t.discounted} value={discounted} icon="％" detail={t.discountedDetail} />
          </section>

          {/* STOCK OVERVIEW */}
          <section className="oz-admin-stock-banner">
            <div className="oz-admin-stock-icon">▣</div>
            <div className="oz-admin-stock-text">
              <strong>{t.stockOverview}</strong>
              <span>
                {inStock} {t.available} · {outOfStock} {t.unavailable}
              </span>
            </div>
            <button
              onClick={() => {
                setFilter("out");
                document.getElementById("inventory")?.scrollIntoView({
                  behavior: "smooth",
                });
              }}
            >
              {t.showUnavailable} ←
            </button>
          </section>

          {/* INVENTORY */}
          <section className="oz-admin-panel" id="inventory">
            <div className="oz-admin-panel-heading">
              <div>
                <p className="oz-admin-eyebrow">{t.catalogManagement}</p>
                <h2>{t.inventory}</h2>
              </div>
              <button className="oz-admin-secondary" onClick={openNewProduct}>
                ＋ {t.addProduct}
              </button>
            </div>

            <div className="oz-admin-toolbar">
              <div className="oz-admin-search">
                <span>⌕</span>
                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder={t.searchPlaceholder}
                />
              </div>

              <select value={filter} onChange={(e) => setFilter(e.target.value)}>
                <option value="all">{t.allProducts}</option>
                <option value="stock">{t.inStock}</option>
                <option value="out">{t.outOfStock}</option>
                <option value="discount">{t.discountedFilter}</option>
                <option value="hidden">{t.hidden}</option>
              </select>
            </div>

            <div className="oz-admin-table-wrap">
              <table className="oz-admin-table">
                <thead>
                  <tr>
                    <th>{t.product}</th>
                    <th>{t.price}</th>
                    <th>{t.discount}</th>
                    <th>{t.stock}</th>
                    <th>{t.status}</th>
                    <th>{t.actions}</th>
                  </tr>
                </thead>
                <tbody>
                  {!loading && filteredProducts.map((product) => (
                    <tr key={product.id}>
                      <td>
                        <div className="oz-admin-product">
                          <div className="oz-admin-product-image">
                            {product.image_url ? (
                              <img
                                src={product.image_url}
                                alt={product.name_ar || product.name_en || t.product}
                              />
                            ) : <span>✧</span>}
                          </div>
                          <div className="oz-admin-product-info">
                            <strong dir={language === "ar" ? "rtl" : "ltr"}>
                              {language === "ar"
                                ? product.name_ar || product.name_en
                                : product.name_fr || product.name_en}
                            </strong>
                            <small dir={language === "ar" ? "ltr" : "rtl"}>
                              {language === "ar"
                                ? product.name_fr || product.name_en
                                : product.name_ar || product.name_en}
                            </small>
                          </div>
                        </div>
                      </td>

                      <td><strong>{money(product.price, language)} {t.mad}</strong></td>

                      <td>
                        {product.discount_price !== null &&
                        product.discount_price < product.price ? (
                          <div className="oz-admin-discount">
                            <strong>{money(product.discount_price, language)} {t.mad}</strong>
                            <small>
                              {language === "ar"
                                ? `${t.discountSuffix} ${Math.round((1 - product.discount_price / product.price) * 100)}٪`
                                : `${Math.round((1 - product.discount_price / product.price) * 100)} % ${t.discountSuffix}`}
                            </small>
                          </div>
                        ) : <span className="oz-admin-muted">—</span>}
                      </td>

                      <td>
                        <span className={`oz-admin-stock ${
                          product.quantity === 0
                            ? "out"
                            : product.quantity <= 3
                              ? "low"
                              : ""
                        }`}>
                          {product.quantity}
                        </span>
                      </td>

                      <td>
                        {product.quantity === 0 ? (
                          <span className="oz-admin-status out">● {t.outOfStock}</span>
                        ) : product.active ? (
                          <span className="oz-admin-status active">● {t.active}</span>
                        ) : (
                          <span className="oz-admin-status hidden">● {t.hidden}</span>
                        )}
                      </td>

                      <td>
                        <div className="oz-admin-actions">
                          <button title={t.editProduct} onClick={() => openEditProduct(product)}>✎</button>
                          <button
                            title={product.active ? t.hideProduct : t.publishProduct}
                            onClick={() => toggleActive(product.id)}
                          >
                            {product.active ? "◉" : "○"}
                          </button>
                          <button
                            title={t.deleteProduct}
                            className="delete"
                            onClick={() => deleteProduct(product.id)}
                          >
                            ×
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>

              {!loading && filteredProducts.length === 0 && (
                <div className="oz-admin-empty">
                  <span>⌕</span>
                  <strong>{t.noProducts}</strong>
                  <p>{t.tryAgain}</p>
                </div>
              )}
            </div>

            <div className="oz-admin-table-footer">
              {t.showing} {filteredProducts.length} {t.of} {products.length} {t.productsCount}
            </div>
          </section>

          <footer className="oz-admin-footer">
            <span>{t.ozaveaManagement}</span>
            <span>{t.inventoryManagement}</span>
          </footer>
        </div>
      </main>

      {/* ADD / EDIT MODAL */}
      {modalOpen && (
        <div
          className="oz-admin-modal-backdrop"
          onClick={() => !saving && !uploadingImage && setModalOpen(false)}
        >
          <div className="oz-admin-modal" onClick={(e) => e.stopPropagation()}>
            <div className="oz-admin-modal-heading">
              <div>
                <p className="oz-admin-eyebrow">{t.productManagement}</p>
                <h2>{editingId ? t.editPerfume : t.newPerfume}</h2>
              </div>
              <button
                className="oz-admin-close"
                onClick={() => !saving && !uploadingImage && setModalOpen(false)}
                disabled={saving || uploadingImage}
              >
                ×
              </button>
            </div>

            <div className="oz-admin-modal-body">
              {/* PRODUCT DETAILS */}
              <div className="oz-admin-form-section">
                <h3>{t.productDetails}</h3>
                <div className="oz-admin-form-grid">
                  <Field label={t.slugLabel}>
                    <input
                      value={form.slug}
                      onChange={(e) => updateField("slug", e.target.value)}
                      placeholder="royal-oud"
                    />
                  </Field>
                  <Field label={t.category}>
                    <input
                      value={form.category}
                      onChange={(e) => updateField("category", e.target.value)}
                      placeholder={language === "ar" ? "عطور" : "Parfum"}
                    />
                  </Field>
                </div>
              </div>

              {/* PRODUCT NAMES */}
              <div className="oz-admin-form-section">
                <h3>{t.names}</h3>
                <div className="oz-admin-form-grid">
                  <Field label={t.englishName}>
                    <input
                      value={form.name_en}
                      onChange={(e) => updateField("name_en", e.target.value)}
                      placeholder={t.englishPerfumeName}
                    />
                  </Field>
                  <Field label={t.frenchName}>
                    <input
                      value={form.name_fr}
                      onChange={(e) => updateField("name_fr", e.target.value)}
                      placeholder={t.frenchPerfumeName}
                    />
                  </Field>
                  <Field label={t.arabicName} rtl>
                    <input
                      value={form.name_ar}
                      onChange={(e) => updateField("name_ar", e.target.value)}
                      placeholder={t.arabicPerfumeName}
                    />
                  </Field>
                </div>
              </div>

              {/* DESCRIPTIONS */}
              <div className="oz-admin-form-section">
                <h3>{t.descriptions}</h3>
                <div className="oz-admin-form-grid">
                  <Field label={t.englishDescription}>
                    <textarea
                      rows={3}
                      value={form.description_en}
                      onChange={(e) => updateField("description_en", e.target.value)}
                    />
                  </Field>
                  <Field label={t.frenchDescription}>
                    <textarea
                      rows={3}
                      value={form.description_fr}
                      onChange={(e) => updateField("description_fr", e.target.value)}
                    />
                  </Field>
                  <Field label={t.arabicDescription} rtl>
                    <textarea
                      rows={3}
                      value={form.description_ar}
                      onChange={(e) => updateField("description_ar", e.target.value)}
                    />
                  </Field>
                </div>
              </div>

              {/* PRICING */}
              <div className="oz-admin-form-section">
                <h3>{t.pricingStock}</h3>
                <div className="oz-admin-form-grid three">
                  <Field label={t.originalPrice}>
                    <input
                      type="number"
                      min="0"
                      step="0.01"
                      value={form.price}
                      onChange={(e) => updateField("price", Number(e.target.value))}
                    />
                  </Field>
                  <Field label={t.salePrice}>
                    <input
                      type="number"
                      min="0"
                      step="0.01"
                      placeholder={t.optional}
                      value={form.discount_price ?? ""}
                      onChange={(e) =>
                        updateField("discount_price", e.target.value === "" ? null : Number(e.target.value))
                      }
                    />
                  </Field>
                  <Field label={t.quantity}>
                    <input
                      type="number"
                      min="0"
                      step="1"
                      value={form.quantity}
                      onChange={(e) => updateField("quantity", Number(e.target.value))}
                    />
                  </Field>
                </div>
              </div>

              {/* IMAGE UPLOAD COMPONENT */}
              <div className="oz-admin-form-section">
                <h3>{t.productImage}</h3>

                <div className="oz-admin-upload-box">
                  <label className="oz-admin-upload-label">
                    <span className="oz-admin-upload-icon">↑</span>
                    <strong>
                      {uploadingImage ? t.uploadingImage : t.uploadImage}
                    </strong>
                    <small>{t.imageRequirements}</small>

                    <input
                      type="file"
                      accept="image/jpeg,image/png,image/webp"
                      disabled={uploadingImage || saving}
                      onChange={(e) => {
                        handleImageUpload(e.target.files?.[0]);
                        e.currentTarget.value = "";
                      }}
                    />
                  </label>

                  {uploadingImage && (
                    <p className="oz-admin-loading">{t.uploadingToStorage}</p>
                  )}

                  {form.image_url && (
                    <div className="oz-admin-image-preview">
                      <img
                        src={form.image_url}
                        alt={t.imagePreview}
                        style={{
                          display: "block",
                          width: "100%",
                          maxWidth: "220px",
                          height: "220px",
                          objectFit: "cover",
                          borderRadius: "12px",
                        }}
                      />
                      <button
                        type="button"
                        className="oz-admin-cancel"
                        disabled={uploadingImage}
                        onClick={() => updateField("image_url", "")}
                      >
                        {t.removeImage}
                      </button>
                    </div>
                  )}
                </div>
              </div>

              {/* VISIBILITY */}
              <div className="oz-admin-form-section">
                <h3>{t.productVisibility}</h3>
                <label className="oz-admin-toggle-row">
                  <div>
                    <strong>{t.publish}</strong>
                    <small>{t.visibleToCustomers}</small>
                  </div>
                  <input
                    type="checkbox"
                    checked={form.active}
                    onChange={(e) => updateField("active", e.target.checked)}
                  />
                </label>
              </div>
            </div>

            {/* MODAL FOOTER */}
            <div className="oz-admin-modal-footer">
              <button
                className="oz-admin-cancel"
                onClick={() => !saving && !uploadingImage && setModalOpen(false)}
                disabled={saving || uploadingImage}
              >
                {t.cancel}
              </button>
              <button
                className="oz-admin-primary"
                onClick={saveProduct}
                disabled={saving || uploadingImage}
              >
                {uploadingImage
                  ? t.uploadingImage
                  : saving
                    ? t.saving
                    : editingId
                      ? t.saveChanges
                      : t.createProduct}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function StatCard({
  label,
  value,
  icon,
  detail,
  warning = false,
}: {
  label: string;
  value: number;
  icon: string;
  detail: string;
  warning?: boolean;
}) {
  return (
    <div className="oz-admin-stat-card">
      <div className={`oz-admin-stat-icon ${warning ? "warning" : ""}`}>
        {icon}
      </div>
      <p>{label}</p>
      <strong>{value}</strong>
      <small>{detail}</small>
    </div>
  );
}

function Field({
  label,
  children,
  rtl = false,
}: {
  label: string;
  children: ReactNode;
  rtl?: boolean;
}) {
  return (
    <label className={`oz-admin-field ${rtl ? "rtl" : ""}`}>
      <span>{label}</span>
      {children}
    </label>
  );
}
