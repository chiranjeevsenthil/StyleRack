/* ============================================================================
   StyleRack — Interactive Fashion Showcase & Shopping Bag Application
   Pure Vanilla JavaScript (HTML5 + CSS3 + Local Storage, file:// compatible)
   ============================================================================ */

(() => {
  "use strict";

  // --------------------------------------------------------------------------
  // 1. Catalog Data (27 Curated Products across Men, Women, and Kids)
  // --------------------------------------------------------------------------
  const PRODUCTS = [
    // ==================== MEN (10) ====================
    {
      id: "m-shirt-01",
      name: "Linen Tailored Casual Shirt",
      category: "Men",
      type: "Casual Shirts",
      style: "Casual",
      originalPrice: 2499,
      discountPercent: 20,
      sizes: ["S", "M", "L", "XL", "XXL"],
      rating: 4.8,
      reviews: 128,
      newArrival: true,
      bestSeller: true,
      specialOffer: true,
      image: "assets/images/products/m-shirt-01.jpg",
      description:
        "Breathable European flax-linen shirt in warm sand beige. Cut in a relaxed tailored silhouette with mother-of-pearl buttons and softly structured collar."
    },
    {
      id: "m-shirt-02",
      name: "Oxford Button-Down Shirt",
      category: "Men",
      type: "Casual Shirts",
      style: "Casual",
      originalPrice: 2199,
      discountPercent: 0,
      sizes: ["S", "M", "L", "XL", "XXL"],
      rating: 4.6,
      reviews: 94,
      newArrival: false,
      bestSeller: false,
      specialOffer: false,
      image: "assets/images/products/m-shirt-02.jpg",
      description:
        "Crisp combed-cotton Oxford weave in pure ivory white. Designed for effortless versatility from smart-casual Fridays to weekend layering."
    },
    {
      id: "m-tshirt-01",
      name: "Heavyweight Supima Crew Tee",
      category: "Men",
      type: "T-Shirts",
      style: "Casual",
      originalPrice: 1499,
      discountPercent: 20,
      sizes: ["S", "M", "L", "XL", "XXL"],
      rating: 4.9,
      reviews: 215,
      newArrival: false,
      bestSeller: true,
      specialOffer: true,
      image: "assets/images/products/m-tshirt-01.jpg",
      description:
        "240 GSM ultra-soft Supima cotton jersey in deep jet black. Features a clean ribbed crew neckline and structured drape that resists pilling."
    },
    {
      id: "m-tshirt-02",
      name: "Athletic Performance Dry-Fit Tee",
      category: "Men",
      type: "T-Shirts",
      style: "Sportswear",
      originalPrice: 1699,
      discountPercent: 15,
      sizes: ["S", "M", "L", "XL"],
      rating: 4.7,
      reviews: 76,
      newArrival: true,
      bestSeller: false,
      specialOffer: false,
      image: "assets/images/products/m-tshirt-02.jpg",
      description:
        "Moisture-wicking four-way stretch technical knit in slate olive. Built with flatlock seams and breathable micro-mesh underarm panels."
    },
    {
      id: "m-jeans-01",
      name: "Selvedge Slim Tapered Jeans",
      category: "Men",
      type: "Jeans",
      style: "Casual",
      originalPrice: 3999,
      discountPercent: 25,
      sizes: ["S", "M", "L", "XL", "XXL"],
      rating: 4.8,
      reviews: 164,
      newArrival: false,
      bestSeller: true,
      specialOffer: true,
      image: "assets/images/products/m-jeans-01.jpg",
      description:
        "12.5 oz Japanese-inspired indigo selvedge denim with 2% comfort stretch. Tailored mid-rise waist and clean tapered leg."
    },
    {
      id: "m-jeans-02",
      name: "Washed Charcoal Straight Jeans",
      category: "Men",
      type: "Jeans",
      style: "Casual",
      originalPrice: 3499,
      discountPercent: 0,
      sizes: ["S", "M", "L", "XL"],
      rating: 4.5,
      reviews: 61,
      newArrival: false,
      bestSeller: false,
      specialOffer: false,
      image: "assets/images/products/m-jeans-02.jpg",
      description:
        "Enzyme-washed charcoal grey straight-fit denim with subtle tonal whiskering and matte black hardware."
    },
    {
      id: "m-jacket-01",
      name: "Structured Moto Leather Jacket",
      category: "Men",
      type: "Jackets",
      style: "Casual",
      originalPrice: 6999,
      discountPercent: 20,
      sizes: ["M", "L", "XL", "XXL"],
      rating: 4.9,
      reviews: 112,
      newArrival: true,
      bestSeller: false,
      specialOffer: true,
      image: "assets/images/products/m-jacket-01.jpg",
      description:
        "Supple matte black faux-leather moto jacket with satin twill lining, asymmetric zip pockets, and brushed metal hardware."
    },
    {
      id: "m-jacket-02",
      name: "Matte Technical Track Jacket",
      category: "Men",
      type: "Jackets",
      style: "Sportswear",
      originalPrice: 4999,
      discountPercent: 10,
      sizes: ["S", "M", "L", "XL"],
      rating: 4.7,
      reviews: 83,
      newArrival: false,
      bestSeller: false,
      specialOffer: false,
      image: "assets/images/products/m-jacket-02.jpg",
      description:
        "Water-repellent onyx black outer layer engineered for training and urban commutes, complete with articulated sleeves and concealed zip pockets."
    },
    {
      id: "m-formal-01",
      name: "Atelier Double-Breasted Blazer",
      category: "Men",
      type: "Formal Wear",
      style: "Formal",
      originalPrice: 8999,
      discountPercent: 20,
      sizes: ["S", "M", "L", "XL", "XXL"],
      rating: 4.9,
      reviews: 141,
      newArrival: false,
      bestSeller: true,
      specialOffer: true,
      image: "assets/images/products/m-formal-01.jpg",
      description:
        "Architectural peak-lapel blazer in midnight black wool-blend. Half-canvassed chest construction creates an unmistakable boardroom-to-evening drape."
    },
    {
      id: "m-formal-02",
      name: "Windowpane Wool Three-Piece Suit",
      category: "Men",
      type: "Formal Wear",
      style: "Formal",
      originalPrice: 9499,
      discountPercent: 15,
      sizes: ["S", "M", "L", "XL"],
      rating: 4.7,
      reviews: 57,
      newArrival: true,
      bestSeller: false,
      specialOffer: false,
      image: "assets/images/products/m-formal-02.jpg",
      description:
        "Heritage tailored slate-blue windowpane check suit featuring notched lapels, five-button waistcoat, and crisp pleated formal trousers."
    },

    // ==================== WOMEN (10) ====================
    {
      id: "w-dress-01",
      name: "Off-Shoulder Botanical Evening Gown",
      category: "Women",
      type: "Dresses",
      style: "Formal",
      originalPrice: 4999,
      discountPercent: 20,
      sizes: ["S", "M", "L", "XL"],
      rating: 4.9,
      reviews: 189,
      newArrival: true,
      bestSeller: true,
      specialOffer: true,
      image: "assets/images/products/w-dress-01.jpg",
      description:
        "Floor-length black evening gown with sculpted off-shoulder sleeves, sweetheart bodice, and painterly botanical rose print."
    },
    {
      id: "w-dress-02",
      name: "Ivory Botanical Resort Maxi Dress",
      category: "Women",
      type: "Dresses",
      style: "Casual",
      originalPrice: 3699,
      discountPercent: 15,
      sizes: ["S", "M", "L", "XL", "XXL"],
      rating: 4.7,
      reviews: 102,
      newArrival: false,
      bestSeller: false,
      specialOffer: true,
      image: "assets/images/products/w-dress-02.jpg",
      description:
        "Airy ivory white cotton-linen maxi dress adorned with monochrome palm leaf motifs and a flattering cold-shoulder drape."
    },
    {
      id: "w-top-01",
      name: "Ribbed Sculpt Knit Halter Top",
      category: "Women",
      type: "Tops",
      style: "Casual",
      originalPrice: 1899,
      discountPercent: 0,
      sizes: ["S", "M", "L", "XL"],
      rating: 4.8,
      reviews: 134,
      newArrival: false,
      bestSeller: true,
      specialOffer: false,
      image: "assets/images/products/w-top-01.jpg",
      description:
        "Fine-gauge stretch viscose knit top in espresso black that contours smoothly without losing recovery."
    },
    {
      id: "w-top-02",
      name: "Seamless Studio Active Crop Top",
      category: "Women",
      type: "Tops",
      style: "Sportswear",
      originalPrice: 1999,
      discountPercent: 20,
      sizes: ["S", "M", "L", "XL"],
      rating: 4.7,
      reviews: 88,
      newArrival: true,
      bestSeller: false,
      specialOffer: false,
      image: "assets/images/products/w-top-02.jpg",
      description:
        "Buttery-soft compressive active crop top in warm stone beige. Designed for yoga, pilates, and elevated athleisure styling."
    },
    {
      id: "w-jeans-01",
      name: "High-Rise Wide-Leg Denim",
      category: "Women",
      type: "Jeans",
      style: "Casual",
      originalPrice: 3799,
      discountPercent: 20,
      sizes: ["S", "M", "L", "XL", "XXL"],
      rating: 4.8,
      reviews: 175,
      newArrival: false,
      bestSeller: true,
      specialOffer: true,
      image: "assets/images/products/w-jeans-01.jpg",
      description:
        "Sculpting high-rise waist with an elongated wide-leg silhouette in vintage mid-wash blue non-stretch organic denim."
    },
    {
      id: "w-jeans-02",
      name: "Tailored Ecru Straight Jeans",
      category: "Women",
      type: "Jeans",
      style: "Casual",
      originalPrice: 3499,
      discountPercent: 0,
      sizes: ["S", "M", "L", "XL"],
      rating: 4.6,
      reviews: 72,
      newArrival: true,
      bestSeller: false,
      specialOffer: false,
      image: "assets/images/products/w-jeans-02.jpg",
      description:
        "Clean undyed cream ecru straight-leg jeans crafted with contrast caramel stitching and a cropped ankle hem."
    },
    {
      id: "w-kurti-01",
      name: "Embroidered Maroon & Mustard Kurti",
      category: "Women",
      type: "Kurtis",
      style: "Traditional",
      originalPrice: 2799,
      discountPercent: 25,
      sizes: ["S", "M", "L", "XL", "XXL"],
      rating: 4.9,
      reviews: 224,
      newArrival: false,
      bestSeller: true,
      specialOffer: true,
      image: "assets/images/products/w-kurti-01.jpg",
      description:
        "Hand-inspired maroon and mustard cotton kurti featuring floral motif embroidery, geometric border panels, and comfortable three-quarter sleeves."
    },
    {
      id: "w-kurti-02",
      name: "Crimson Pintuck Mandarin Kurti",
      category: "Women",
      type: "Kurtis",
      style: "Traditional",
      originalPrice: 2499,
      discountPercent: 10,
      sizes: ["S", "M", "L", "XL"],
      rating: 4.7,
      reviews: 91,
      newArrival: true,
      bestSeller: false,
      specialOffer: false,
      image: "assets/images/products/w-kurti-02.jpg",
      description:
        "Tailored crimson cotton A-line kurti featuring delicate vertical front pintucks, mandarin collar, and metallic accent buttons."
    },
    {
      id: "w-ethnic-01",
      name: "Zari Border Organza Saree Set",
      category: "Women",
      type: "Ethnic Wear",
      style: "Traditional",
      originalPrice: 7999,
      discountPercent: 25,
      sizes: ["S", "M", "L", "XL"],
      rating: 4.9,
      reviews: 147,
      newArrival: false,
      bestSeller: true,
      specialOffer: true,
      image: "assets/images/products/w-ethnic-01.jpg",
      description:
        "Featherlight champagne gold silk-organza saree accented with woven antique gold zari borders and a tailored raw-silk blouse piece."
    },
    {
      id: "w-ethnic-02",
      name: "Bridal Crimson Zari Silk Saree",
      category: "Women",
      type: "Ethnic Wear",
      style: "Traditional",
      originalPrice: 8499,
      discountPercent: 15,
      sizes: ["S", "M", "L", "XL", "XXL"],
      rating: 4.8,
      reviews: 109,
      newArrival: true,
      bestSeller: false,
      specialOffer: false,
      image: "assets/images/products/w-ethnic-02.jpg",
      description:
        "Regal crimson silk festive drape accented with antique gold zari borders, embroidered blouse sleeves, and traditional celebratory craftsmanship."
    },

    // ==================== KIDS (7) ====================
    {
      id: "k-tshirt-01",
      name: "Organic Cotton Graphic Tee",
      category: "Kids",
      type: "T-Shirts",
      style: "Casual",
      originalPrice: 999,
      discountPercent: 20,
      sizes: ["S", "M", "L", "XL"],
      rating: 4.8,
      reviews: 118,
      newArrival: false,
      bestSeller: true,
      specialOffer: true,
      image: "assets/images/products/k-tshirt-01.jpg",
      description:
        "GOTS-certified organic cotton jersey tee in oatmeal beige with minimalist tonal motif and tag-free neckline for all-day comfort."
    },
    {
      id: "k-tshirt-02",
      name: "Junior Active Mesh Jersey Tee",
      category: "Kids",
      type: "T-Shirts",
      style: "Sportswear",
      originalPrice: 1199,
      discountPercent: 15,
      sizes: ["S", "M", "L", "XL"],
      rating: 4.6,
      reviews: 63,
      newArrival: true,
      bestSeller: false,
      specialOffer: false,
      image: "assets/images/products/k-tshirt-02.jpg",
      description:
        "Quick-dry charcoal and cream raglan athletic tee designed for playground movement, sports practice, and active weekends."
    },
    {
      id: "k-dress-01",
      name: "Smocked Linen Sundress",
      category: "Kids",
      type: "Dresses",
      style: "Casual",
      originalPrice: 1899,
      discountPercent: 20,
      sizes: ["S", "M", "L", "XL"],
      rating: 4.9,
      reviews: 95,
      newArrival: true,
      bestSeller: false,
      specialOffer: true,
      image: "assets/images/products/k-dress-01.jpg",
      description:
        "Soft cream cotton-linen sundress featuring delicate hand-smocked bodice, flutter sleeves, and gentle breathable lining."
    },
    {
      id: "k-dress-02",
      name: "Embroidered Cotton Tiered Dress",
      category: "Kids",
      type: "Dresses",
      style: "Traditional",
      originalPrice: 2199,
      discountPercent: 15,
      sizes: ["S", "M", "L", "XL"],
      rating: 4.8,
      reviews: 81,
      newArrival: false,
      bestSeller: false,
      specialOffer: true,
      image: "assets/images/products/k-dress-02.jpg",
      description:
        "Blush beige tiered festive cotton dress adorned with fine floral embroidery and soft inner voile lining."
    },
    {
      id: "k-casual-01",
      name: "Plaid Flannel & Tee Layered Set",
      category: "Kids",
      type: "Casual Wear",
      style: "Casual",
      originalPrice: 2499,
      discountPercent: 20,
      sizes: ["S", "M", "L", "XL"],
      rating: 4.8,
      reviews: 132,
      newArrival: false,
      bestSeller: true,
      specialOffer: true,
      image: "assets/images/products/k-casual-01.jpg",
      description:
        "Soft cotton crew tee layered under a brushed plaid overshirt with khaki chinos for effortless everyday comfort."
    },
    {
      id: "k-casual-02",
      name: "Studio Streetwear Co-ord Edit",
      category: "Kids",
      type: "Casual Wear",
      style: "Casual",
      originalPrice: 2299,
      discountPercent: 0,
      sizes: ["S", "M", "L", "XL"],
      rating: 4.7,
      reviews: 69,
      newArrival: false,
      bestSeller: false,
      specialOffer: false,
      image: "assets/images/products/k-casual-02.jpg",
      description:
        "Playful junior capsule pairing graphic shirts, striped knit cardigans, and relaxed studio trousers for creative outings."
    },
    {
      id: "k-party-01",
      name: "Junior Tailored Velvet Blazer Set",
      category: "Kids",
      type: "Party Wear",
      style: "Formal",
      originalPrice: 3999,
      discountPercent: 25,
      sizes: ["S", "M", "L", "XL"],
      rating: 4.9,
      reviews: 87,
      newArrival: true,
      bestSeller: false,
      specialOffer: true,
      image: "assets/images/products/k-party-01.jpg",
      description:
        "Dapper midnight black velvet party blazer with satin shawl lapel, crisp white shirt, and tailored trousers for special celebrations."
    }
  ].map((item) => ({
    ...item,
    price: Math.round(item.originalPrice * (1 - item.discountPercent / 100))
  }));

  // Valid coupon dictionary
  const COUPONS = {
    STYLE10: { code: "STYLE10", percent: 10, label: "10% Seasonal Privilege" },
    WELCOME15: { code: "WELCOME15", percent: 15, label: "15% Welcome Atelier Offer" }
  };

  // Size guide measurements
  const SIZE_GUIDE_DATA = {
    men: [
      { size: "S", chest: "36–38", waist: "30–31", shoulder: "17.0", length: "27.5" },
      { size: "M", chest: "38–40", waist: "32–33", shoulder: "17.8", length: "28.5" },
      { size: "L", chest: "40–42", waist: "34–35", shoulder: "18.5", length: "29.5" },
      { size: "XL", chest: "42–44", waist: "36–37", shoulder: "19.3", length: "30.5" },
      { size: "XXL", chest: "44–46", waist: "38–40", shoulder: "20.0", length: "31.5" }
    ],
    women: [
      { size: "S", bust: "33–34", waist: "26–27", hip: "36–37", length: "40.0" },
      { size: "M", bust: "35–36", waist: "28–29", hip: "38–39", length: "41.0" },
      { size: "L", bust: "37–39", waist: "30–32", hip: "40–42", length: "42.0" },
      { size: "XL", bust: "40–42", waist: "33–35", hip: "43–45", length: "43.0" },
      { size: "XXL", bust: "43–45", waist: "36–38", hip: "46–48", length: "44.0" }
    ],
    kids: [
      { size: "S (4–5Y)", chest: "23–24", waist: "21–22", height: "41–44" },
      { size: "M (6–7Y)", chest: "25–26", waist: "22–23", height: "45–49" },
      { size: "L (8–9Y)", chest: "27–28", waist: "24–25", height: "50–54" },
      { size: "XL (10–12Y)", chest: "29–31", waist: "26–27", height: "55–59" }
    ]
  };

  const STORAGE_KEYS = {
    CART: "stylerack_cart_v1",
    WISHLIST: "stylerack_wishlist_v1",
    COUPON: "stylerack_coupon_v1",
    RECENT: "stylerack_recent_v1",
    THEME: "stylerack_theme_v1"
  };

  const FALLBACK_IMAGE = "assets/images/fallback-garment.svg";
  const SHIPPING_THRESHOLD = 2999;
  const STANDARD_SHIPPING = 149;

  // --------------------------------------------------------------------------
  // 2. Application State (Backed by Arrays, Objects & Local Storage)
  // --------------------------------------------------------------------------
  const state = {
    cart: loadStorage(STORAGE_KEYS.CART, []),
    wishlist: loadStorage(STORAGE_KEYS.WISHLIST, []),
    appliedCoupon: loadStorage(STORAGE_KEYS.COUPON, null),
    recentlyViewed: loadStorage(STORAGE_KEYS.RECENT, []),
    theme: loadStorage(STORAGE_KEYS.THEME, "light"),
    selectedFilter: "All",
    searchQuery: "",
    sortBy: "featured",
    collectionSubfilters: {
      Men: "All",
      Women: "All",
      Kids: "All"
    },
    selectedSizes: {}, // Tracks selected size per card DOM instance key
    activeQuickViewId: null,
    activeQuickViewSize: null
  };

  // --------------------------------------------------------------------------
  // 3. Storage & Formatting Helpers
  // --------------------------------------------------------------------------
  function loadStorage(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      if (!raw) return fallback;
      const parsed = JSON.parse(raw);
      return parsed ?? fallback;
    } catch {
      return fallback;
    }
  }

  function saveStorage(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Ignore storage quota errors gracefully
    }
  }

  function formatINR(amount) {
    return "₹" + Number(amount || 0).toLocaleString("en-IN");
  }

  function getProductById(id) {
    return PRODUCTS.find((p) => p.id === id) || null;
  }

  function escapeHtml(text) {
    const div = document.createElement("div");
    div.textContent = text;
    return div.innerHTML;
  }

  // --------------------------------------------------------------------------
  // 4. DOM References
  // --------------------------------------------------------------------------
  const dom = {
    pageLoader: document.getElementById("page-loader"),
    siteHeader: document.getElementById("site-header"),
    themeToggleBtn: document.getElementById("theme-toggle-btn"),
    navSearchBtn: document.getElementById("nav-search-btn"),
    headerSearchBar: document.getElementById("header-search-bar"),
    headerSearchInput: document.getElementById("header-search-input"),
    headerSearchGo: document.getElementById("header-search-go"),
    headerSearchClose: document.getElementById("header-search-close"),
    mobileMenuToggle: document.getElementById("mobile-menu-toggle"),
    mobileMenuClose: document.getElementById("mobile-menu-close"),
    mobileNavDrawer: document.getElementById("mobile-nav-drawer"),

    navWishlistBtn: document.getElementById("nav-wishlist-btn"),
    navCartBtn: document.getElementById("nav-cart-btn"),
    cartCountBadge: document.getElementById("cart-count"),
    wishlistCountBadge: document.getElementById("wishlist-count"),

    newArrivalsGrid: document.getElementById("new-arrivals-grid"),
    catalogGrid: document.getElementById("catalog-grid"),
    catalogSearchInput: document.getElementById("catalog-search-input"),
    clearSearchBtn: document.getElementById("clear-search-btn"),
    catalogSortSelect: document.getElementById("catalog-sort-select"),
    catalogResultsCount: document.getElementById("catalog-results-count"),
    resetFiltersBtn: document.getElementById("reset-filters-btn"),
    emptyResetBtn: document.getElementById("empty-reset-btn"),
    catalogEmptyState: document.getElementById("catalog-empty-state"),

    menGrid: document.getElementById("men-grid"),
    womenGrid: document.getElementById("women-grid"),
    kidsGrid: document.getElementById("kids-grid"),
    bestSellersGrid: document.getElementById("best-sellers-grid"),
    specialOffersGrid: document.getElementById("special-offers-grid"),
    recentlyViewedGrid: document.getElementById("recently-viewed-grid"),
    recentEmptyState: document.getElementById("recent-empty-state"),
    clearRecentBtn: document.getElementById("clear-recent-btn"),

    drawerBackdrop: document.getElementById("drawer-backdrop"),
    cartDrawer: document.getElementById("cart-drawer"),
    closeCartBtn: document.getElementById("close-cart-btn"),
    cartItemsContainer: document.getElementById("cart-items-container"),
    cartDrawerFooter: document.getElementById("cart-drawer-footer"),
    cartDrawerCountLabel: document.getElementById("cart-drawer-count-label"),
    cartCouponInput: document.getElementById("cart-coupon-input"),
    applyCouponBtn: document.getElementById("apply-coupon-btn"),
    couponFeedback: document.getElementById("coupon-feedback"),
    cartSubtotal: document.getElementById("cart-subtotal"),
    cartDiscountRow: document.getElementById("cart-discount-row"),
    cartCouponName: document.getElementById("cart-coupon-name"),
    cartDiscountAmount: document.getElementById("cart-discount-amount"),
    cartShipping: document.getElementById("cart-shipping"),
    cartFinalTotal: document.getElementById("cart-final-total"),
    checkoutBtn: document.getElementById("checkout-btn"),
    clearCartBtn: document.getElementById("clear-cart-btn"),

    wishlistDrawer: document.getElementById("wishlist-drawer"),
    closeWishlistBtn: document.getElementById("close-wishlist-btn"),
    wishlistItemsContainer: document.getElementById("wishlist-items-container"),
    wishlistDrawerCountLabel: document.getElementById("wishlist-drawer-count-label"),

    quickViewModal: document.getElementById("quick-view-modal"),
    closeQvBtn: document.getElementById("close-qv-btn"),
    qvImage: document.getElementById("qv-image"),
    qvDiscountBadge: document.getElementById("qv-discount-badge"),
    qvMeta: document.getElementById("qv-meta"),
    qvTitle: document.getElementById("qv-title"),
    qvRating: document.getElementById("qv-rating"),
    qvPrice: document.getElementById("qv-price"),
    qvOriginalPrice: document.getElementById("qv-original-price"),
    qvDescription: document.getElementById("qv-description"),
    qvSizeOptions: document.getElementById("qv-size-options"),
    qvAddToCartBtn: document.getElementById("qv-add-to-cart-btn"),
    qvWishlistBtn: document.getElementById("qv-wishlist-btn"),

    sizeGuideModal: document.getElementById("size-guide-modal"),
    closeSgBtn: document.getElementById("close-sg-btn"),
    sgTableContainer: document.getElementById("sg-table-container"),

    checkoutModal: document.getElementById("checkout-modal"),
    closeCheckoutBtn: document.getElementById("close-checkout-btn"),
    checkoutSummaryLines: document.getElementById("checkout-summary-lines"),
    confirmDemoOrderBtn: document.getElementById("confirm-demo-order-btn"),

    contactForm: document.getElementById("contact-form"),
    contactName: document.getElementById("contact-name"),
    contactEmail: document.getElementById("contact-email"),
    contactMessage: document.getElementById("contact-message"),
    errorName: document.getElementById("error-name"),
    errorEmail: document.getElementById("error-email"),
    errorMessage: document.getElementById("error-message"),
    contactFeedback: document.getElementById("contact-feedback"),

    backToTopBtn: document.getElementById("back-to-top-btn"),
    toastContainer: document.getElementById("toast-container"),
    footerYear: document.getElementById("footer-year")
  };

  // --------------------------------------------------------------------------
  // 5. Product Card Builder (Strict Semantic <figure> & <figcaption>)
  // --------------------------------------------------------------------------
  function createProductCard(product, sectionPrefix) {
    const instanceKey = `${sectionPrefix}-${product.id}`;
    const isWishlisted = state.wishlist.includes(product.id);
    const chosenSize = state.selectedSizes[instanceKey] || "";

    const figure = document.createElement("figure");
    figure.className = "product-card";
    figure.dataset.productId = product.id;
    figure.dataset.instanceKey = instanceKey;

    const tagText = product.newArrival
      ? "New"
      : product.bestSeller
        ? "Best Seller"
        : "";

    const sizesHtml = product.sizes
      .map(
        (size) => `
          <button
            type="button"
            class="size-pill ${chosenSize === size ? "selected" : ""}"
            data-action="select-size"
            data-size="${size}"
            aria-label="Select size ${size} for ${escapeHtml(product.name)}"
            aria-pressed="${chosenSize === size ? "true" : "false"}"
          >${size}</button>
        `
      )
      .join("");

    figure.innerHTML = `
      <div class="product-media">
        <img
          src="${product.image}"
          alt="${escapeHtml(product.name)} — ${escapeHtml(product.category)} ${escapeHtml(product.type)}"
          loading="lazy"
          data-action="quick-view"
        />
        <div class="card-badges">
          ${product.discountPercent > 0 ? `<span class="discount-badge">${product.discountPercent}% OFF</span>` : ""}
          ${tagText ? `<span class="tag-badge">${tagText}</span>` : ""}
        </div>
        <div class="card-media-actions">
          <button
            type="button"
            class="card-action-circle wishlist-toggle-btn ${isWishlisted ? "active" : ""}"
            data-action="toggle-wishlist"
            aria-label="${isWishlisted ? "Remove from wishlist" : "Add to wishlist"}"
            aria-pressed="${isWishlisted ? "true" : "false"}"
            title="Wishlist"
          >
            <svg viewBox="0 0 24 24" width="16" height="16" fill="${isWishlisted ? "currentColor" : "none"}" stroke="currentColor" stroke-width="2" aria-hidden="true">
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
            </svg>
          </button>
        </div>
        <button type="button" class="quick-view-bar" data-action="quick-view">Quick View</button>
      </div>

      <figcaption class="product-caption">
        <div class="product-meta-row">
          <span>${escapeHtml(product.category)} &bull; ${escapeHtml(product.type)}</span>
          <span class="product-rating" aria-label="Rated ${product.rating} out of 5">
            &#9733; ${product.rating.toFixed(1)}
          </span>
        </div>

        <h3 class="product-title">${escapeHtml(product.name)}</h3>

        <div class="product-price-row">
          <span class="price-current">${formatINR(product.price)}</span>
          ${product.discountPercent > 0 ? `<span class="price-original">${formatINR(product.originalPrice)}</span>` : ""}
        </div>

        <div class="size-row">
          <div class="size-label">
            <span>Size: <strong class="selected-size-text">${chosenSize || "Choose"}</strong></span>
          </div>
          <div class="size-selector" role="group" aria-label="Available sizes">
            ${sizesHtml}
          </div>
        </div>

        <div class="card-footer-actions">
          <button type="button" class="btn btn-primary add-to-cart-btn" data-action="add-to-cart">
            Add to Cart
          </button>
          <button type="button" class="btn btn-outline card-qv-mobile-btn" data-action="quick-view">
            Quick View
          </button>
        </div>
      </figcaption>
    `;

    // Safe image fallback if any external or local image fails
    const imgEl = figure.querySelector("img");
    imgEl.addEventListener("error", function handleImgError() {
      if (this.dataset.fallbackApplied) return;
      this.dataset.fallbackApplied = "true";
      this.src = FALLBACK_IMAGE;
    });

    return figure;
  }

  function renderGrid(container, products, sectionPrefix) {
    container.innerHTML = "";
    const fragment = document.createDocumentFragment();
    products.forEach((product) => {
      fragment.appendChild(createProductCard(product, sectionPrefix));
    });
    container.appendChild(fragment);
  }

  // --------------------------------------------------------------------------
  // 6. Render Sections & Dynamic Filtering
  // --------------------------------------------------------------------------
  function renderNewArrivals() {
    const items = PRODUCTS.filter((p) => p.newArrival).slice(0, 8);
    renderGrid(dom.newArrivalsGrid, items, "new");
  }

  function renderBestSellers() {
    const items = PRODUCTS.filter((p) => p.bestSeller).slice(0, 8);
    renderGrid(dom.bestSellersGrid, items, "best");
  }

  function renderSpecialOffers() {
    const items = PRODUCTS.filter((p) => p.specialOffer || p.discountPercent >= 20);
    renderGrid(dom.specialOffersGrid, items, "offer");
  }

  function renderCollectionSection(category, containerEl) {
    const subfilter = state.collectionSubfilters[category] || "All";
    const items = PRODUCTS.filter((p) => {
      if (p.category !== category) return false;
      if (subfilter === "All") return true;
      return p.type === subfilter;
    });
    renderGrid(containerEl, items, category.toLowerCase());
  }

  function getFilteredCatalogProducts() {
    const q = state.searchQuery.trim().toLowerCase();
    const filter = state.selectedFilter;

    const filtered = PRODUCTS.filter((p) => {
      // Category / Style match
      let matchesCategory = true;
      if (filter !== "All") {
        matchesCategory =
          p.category === filter ||
          p.style === filter;
      }

      // Search query match (name, category, type, style, description)
      let matchesSearch = true;
      if (q) {
        const haystack = `${p.name} ${p.category} ${p.type} ${p.style} ${p.description}`.toLowerCase();
        matchesSearch = haystack.includes(q);
      }

      return matchesCategory && matchesSearch;
    });

    // Sorting
    const sorted = [...filtered];
    switch (state.sortBy) {
      case "price-asc":
        sorted.sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        sorted.sort((a, b) => b.price - a.price);
        break;
      case "rating-desc":
        sorted.sort((a, b) => b.rating - a.rating);
        break;
      case "discount-desc":
        sorted.sort((a, b) => b.discountPercent - a.discountPercent);
        break;
      default:
        break;
    }

    return sorted;
  }

  function renderCatalog() {
    const items = getFilteredCatalogProducts();
    renderGrid(dom.catalogGrid, items, "catalog");

    const hasFilters = state.selectedFilter !== "All" || state.searchQuery.trim() !== "" || state.sortBy !== "featured";
    dom.resetFiltersBtn.hidden = !hasFilters;
    dom.clearSearchBtn.hidden = state.searchQuery.trim() === "";

    if (items.length === 0) {
      dom.catalogEmptyState.hidden = false;
      dom.catalogResultsCount.textContent = "Showing 0 styles";
    } else {
      dom.catalogEmptyState.hidden = true;
      dom.catalogResultsCount.textContent = `Showing ${items.length} ${items.length === 1 ? "style" : "styles"}`;
    }
  }

  function renderRecentlyViewed() {
    const validItems = state.recentlyViewed
      .map((id) => getProductById(id))
      .filter(Boolean);

    if (validItems.length === 0) {
      dom.recentlyViewedGrid.innerHTML = "";
      dom.recentEmptyState.hidden = false;
      dom.clearRecentBtn.hidden = true;
      return;
    }

    dom.recentEmptyState.hidden = true;
    dom.clearRecentBtn.hidden = false;
    renderGrid(dom.recentlyViewedGrid, validItems, "recent");
  }

  function syncWishlistButtonsAcrossDOM() {
    document.querySelectorAll(".product-card").forEach((card) => {
      const id = card.dataset.productId;
      const isSaved = state.wishlist.includes(id);
      const btn = card.querySelector(".wishlist-toggle-btn");
      if (!btn) return;
      btn.classList.toggle("active", isSaved);
      btn.setAttribute("aria-pressed", isSaved ? "true" : "false");
      btn.setAttribute("aria-label", isSaved ? "Remove from wishlist" : "Add to wishlist");
      const svg = btn.querySelector("svg");
      if (svg) svg.setAttribute("fill", isSaved ? "currentColor" : "none");
    });

    if (state.activeQuickViewId) {
      const saved = state.wishlist.includes(state.activeQuickViewId);
      dom.qvWishlistBtn.textContent = saved ? "Remove from Wishlist" : "Add to Wishlist";
    }
  }

  // --------------------------------------------------------------------------
  // 7. Shopping Cart Logic (Arrays, Objects, DOM Manipulation, Local Storage)
  // --------------------------------------------------------------------------
  function getCartMetrics() {
    let totalItems = 0;
    let subtotal = 0;

    state.cart.forEach((item) => {
      const qty = Math.max(1, Math.min(99, parseInt(item.quantity, 10) || 1));
      totalItems += qty;
      subtotal += item.unitPrice * qty;
    });

    const couponObj = state.appliedCoupon ? COUPONS[state.appliedCoupon] : null;
    const discountAmount = couponObj ? Math.round((subtotal * couponObj.percent) / 100) : 0;
    const afterDiscount = Math.max(0, subtotal - discountAmount);
    const shipping = afterDiscount === 0 || afterDiscount >= SHIPPING_THRESHOLD ? 0 : STANDARD_SHIPPING;
    const finalTotal = afterDiscount + shipping;

    return {
      totalItems,
      subtotal,
      couponObj,
      discountAmount,
      shipping,
      finalTotal
    };
  }

  function addToCart(productId, size) {
    const product = getProductById(productId);
    if (!product) return false;

    if (!size || !product.sizes.includes(size)) {
      showToast("Please select a size before adding to cart.", "error");
      return false;
    }

    const existing = state.cart.find(
      (item) => item.productId === productId && item.size === size
    );

    if (existing) {
      if (existing.quantity >= 99) {
        showToast("Maximum quantity (99) reached for this item.", "error");
        return false;
      }
      existing.quantity += 1;
      showToast(`Increased quantity of ${product.name} (${size})`, "success");
    } else {
      state.cart.push({
        productId: product.id,
        name: product.name,
        image: product.image,
        size,
        unitPrice: product.price,
        originalPrice: product.originalPrice,
        quantity: 1
      });
      showToast(`${product.name} (${size}) added to shopping bag`, "success");
    }

    saveStorage(STORAGE_KEYS.CART, state.cart);
    renderCart();
    return true;
  }

  function updateCartQuantity(productId, size, delta) {
    const idx = state.cart.findIndex(
      (item) => item.productId === productId && item.size === size
    );
    if (idx === -1) return;

    const nextQty = state.cart[idx].quantity + delta;
    if (!Number.isInteger(nextQty) || nextQty < 1 || nextQty > 99) {
      return;
    }

    state.cart[idx].quantity = nextQty;
    saveStorage(STORAGE_KEYS.CART, state.cart);
    renderCart();
  }

  function removeFromCart(productId, size) {
    const idx = state.cart.findIndex(
      (item) => item.productId === productId && item.size === size
    );
    if (idx === -1) return;

    const removed = state.cart[idx];
    state.cart.splice(idx, 1);
    saveStorage(STORAGE_KEYS.CART, state.cart);
    renderCart();
    showToast(`Removed ${removed.name} (${removed.size}) from bag`);
  }

  function clearCart() {
    if (state.cart.length === 0) return;
    state.cart = [];
    state.appliedCoupon = null;
    saveStorage(STORAGE_KEYS.CART, state.cart);
    saveStorage(STORAGE_KEYS.COUPON, null);
    dom.cartCouponInput.value = "";
    dom.couponFeedback.textContent = "";
    dom.couponFeedback.className = "coupon-feedback";
    renderCart();
    showToast("Shopping bag cleared");
  }

  function applyCouponCode(rawCode) {
    const normalized = String(rawCode || "").trim().toUpperCase();
    if (!normalized) {
      state.appliedCoupon = null;
      saveStorage(STORAGE_KEYS.COUPON, null);
      dom.couponFeedback.textContent = "Please enter a coupon code (e.g. STYLE10 or WELCOME15).";
      dom.couponFeedback.className = "coupon-feedback invalid";
      renderCart();
      return false;
    }

    const coupon = COUPONS[normalized];
    if (!coupon) {
      dom.couponFeedback.textContent = `"${normalized}" is not a valid promo code. Try STYLE10 or WELCOME15.`;
      dom.couponFeedback.className = "coupon-feedback invalid";
      showToast("Invalid coupon code", "error");
      return false;
    }

    state.appliedCoupon = coupon.code;
    saveStorage(STORAGE_KEYS.COUPON, coupon.code);
    dom.cartCouponInput.value = coupon.code;
    dom.couponFeedback.textContent = `${coupon.code} applied — ${coupon.percent}% OFF!`;
    dom.couponFeedback.className = "coupon-feedback valid";
    renderCart();
    showToast(`Coupon ${coupon.code} (${coupon.percent}% OFF) applied!`, "success");
    return true;
  }

  function renderCart() {
    const metrics = getCartMetrics();

    dom.cartCountBadge.textContent = String(metrics.totalItems);
    dom.cartDrawerCountLabel.textContent = `${metrics.totalItems} ${metrics.totalItems === 1 ? "item" : "items"}`;

    if (state.cart.length === 0) {
      dom.cartItemsContainer.innerHTML = `
        <div class="drawer-empty">
          <svg viewBox="0 0 24 24" width="44" height="44" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true">
            <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/>
            <line x1="3" y1="6" x2="21" y2="6"/>
            <path d="M16 10a4 4 0 0 1-8 0"/>
          </svg>
          <h3>Your shopping bag is empty</h3>
          <p>Select a size and add curated garments from our Men's, Women's, or Kids' collections.</p>
          <a href="#collections" class="btn btn-primary" id="empty-cart-shop-btn">Explore Collections</a>
        </div>
      `;
      const shopBtn = document.getElementById("empty-cart-shop-btn");
      if (shopBtn) {
        shopBtn.addEventListener("click", closeDrawers);
      }
      dom.cartDrawerFooter.hidden = true;
      return;
    }

    dom.cartDrawerFooter.hidden = false;
    dom.cartItemsContainer.innerHTML = "";

    const fragment = document.createDocumentFragment();
    state.cart.forEach((item) => {
      const row = document.createElement("div");
      row.className = "cart-item";
      row.dataset.productId = item.productId;
      row.dataset.size = item.size;

      const lineTotal = item.unitPrice * item.quantity;

      row.innerHTML = `
        <img class="cart-item-img" src="${item.image}" alt="${escapeHtml(item.name)}" />
        <div class="cart-item-info">
          <div class="cart-item-top">
            <span class="cart-item-title">${escapeHtml(item.name)}</span>
            <button type="button" class="cart-remove-btn" data-cart-action="remove" aria-label="Remove ${escapeHtml(item.name)}">Remove</button>
          </div>
          <div class="cart-item-meta">
            <span class="size-chip">Size: ${escapeHtml(item.size)}</span>
            <span>${formatINR(item.unitPrice)} each</span>
          </div>
          <div class="cart-item-bottom">
            <div class="qty-control" aria-label="Quantity controls">
              <button
                type="button"
                class="qty-btn"
                data-cart-action="decrease"
                aria-label="Decrease quantity"
                ${item.quantity <= 1 ? "disabled" : ""}
              >&minus;</button>
              <span class="qty-value">${item.quantity}</span>
              <button
                type="button"
                class="qty-btn"
                data-cart-action="increase"
                aria-label="Increase quantity"
                ${item.quantity >= 99 ? "disabled" : ""}
              >+</button>
            </div>
            <span class="cart-line-total">${formatINR(lineTotal)}</span>
          </div>
        </div>
      `;

      const img = row.querySelector("img");
      img.addEventListener("error", function () {
        if (!this.dataset.fallbackApplied) {
          this.dataset.fallbackApplied = "true";
          this.src = FALLBACK_IMAGE;
        }
      });

      fragment.appendChild(row);
    });

    dom.cartItemsContainer.appendChild(fragment);

    // Update totals in real time
    dom.cartSubtotal.textContent = formatINR(metrics.subtotal);

    if (metrics.couponObj && metrics.discountAmount > 0) {
      dom.cartDiscountRow.hidden = false;
      dom.cartCouponName.textContent = `${metrics.couponObj.code} (${metrics.couponObj.percent}%)`;
      dom.cartDiscountAmount.textContent = `-${formatINR(metrics.discountAmount)}`;
      dom.cartCouponInput.value = metrics.couponObj.code;
      dom.couponFeedback.textContent = `${metrics.couponObj.code} applied — ${metrics.couponObj.percent}% OFF!`;
      dom.couponFeedback.className = "coupon-feedback valid";
    } else {
      dom.cartDiscountRow.hidden = true;
    }

    dom.cartShipping.textContent = metrics.shipping === 0 ? "Free" : formatINR(metrics.shipping);
    dom.cartFinalTotal.textContent = formatINR(metrics.finalTotal);
  }

  // --------------------------------------------------------------------------
  // 8. Wishlist Logic (Arrays & Local Storage)
  // --------------------------------------------------------------------------
  function toggleWishlist(productId) {
    const product = getProductById(productId);
    if (!product) return;

    const index = state.wishlist.indexOf(productId);
    if (index === -1) {
      state.wishlist.push(productId);
      showToast(`${product.name} saved to Wishlist`, "success");
    } else {
      state.wishlist.splice(index, 1);
      showToast(`${product.name} removed from Wishlist`);
    }

    saveStorage(STORAGE_KEYS.WISHLIST, state.wishlist);
    renderWishlist();
    syncWishlistButtonsAcrossDOM();
  }

  function renderWishlist() {
    const items = state.wishlist.map((id) => getProductById(id)).filter(Boolean);
    dom.wishlistCountBadge.textContent = String(items.length);
    dom.wishlistDrawerCountLabel.textContent = `${items.length} ${items.length === 1 ? "item" : "items"}`;

    if (items.length === 0) {
      dom.wishlistItemsContainer.innerHTML = `
        <div class="drawer-empty">
          <svg viewBox="0 0 24 24" width="44" height="44" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true">
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
          </svg>
          <h3>Your wishlist is empty</h3>
          <p>Tap the heart icon on any garment to curate your personal StyleRack shortlist.</p>
        </div>
      `;
      return;
    }

    dom.wishlistItemsContainer.innerHTML = "";
    const fragment = document.createDocumentFragment();

    items.forEach((product) => {
      const row = document.createElement("div");
      row.className = "wishlist-item";
      row.dataset.productId = product.id;

      const sizeOptions = product.sizes
        .map((s) => `<option value="${s}">${s}</option>`)
        .join("");

      row.innerHTML = `
        <img class="cart-item-img" src="${product.image}" alt="${escapeHtml(product.name)}" />
        <div class="cart-item-info">
          <div class="cart-item-top">
            <span class="cart-item-title">${escapeHtml(product.name)}</span>
            <button type="button" class="cart-remove-btn" data-wishlist-action="remove">Remove</button>
          </div>
          <div class="cart-item-meta">
            <span>${formatINR(product.price)}</span>
            ${product.discountPercent > 0 ? `<span class="price-original">${formatINR(product.originalPrice)}</span>` : ""}
          </div>
          <div class="wishlist-item-actions">
            <select class="wishlist-size-select" aria-label="Select size for ${escapeHtml(product.name)}">
              ${sizeOptions}
            </select>
            <button type="button" class="btn btn-sm btn-primary" data-wishlist-action="move-to-cart">
              Move to Cart
            </button>
          </div>
        </div>
      `;

      const img = row.querySelector("img");
      img.addEventListener("error", function () {
        if (!this.dataset.fallbackApplied) {
          this.dataset.fallbackApplied = "true";
          this.src = FALLBACK_IMAGE;
        }
      });

      fragment.appendChild(row);
    });

    dom.wishlistItemsContainer.appendChild(fragment);
  }

  // --------------------------------------------------------------------------
  // 9. Quick View Modal & Recently Viewed
  // --------------------------------------------------------------------------
  function recordRecentlyViewed(productId) {
    state.recentlyViewed = [
      productId,
      ...state.recentlyViewed.filter((id) => id !== productId)
    ].slice(0, 6);
    saveStorage(STORAGE_KEYS.RECENT, state.recentlyViewed);
    renderRecentlyViewed();
  }

  function openQuickView(productId) {
    const product = getProductById(productId);
    if (!product) return;

    state.activeQuickViewId = product.id;
    state.activeQuickViewSize = null;

    dom.qvImage.src = product.image;
    dom.qvImage.alt = product.name;
    dom.qvImage.onerror = function () {
      if (!this.dataset.fallbackApplied) {
        this.dataset.fallbackApplied = "true";
        this.src = FALLBACK_IMAGE;
      }
    };
    dom.qvImage.removeAttribute("data-fallback-applied");

    if (product.discountPercent > 0) {
      dom.qvDiscountBadge.hidden = false;
      dom.qvDiscountBadge.textContent = `${product.discountPercent}% OFF`;
      dom.qvOriginalPrice.hidden = false;
      dom.qvOriginalPrice.textContent = formatINR(product.originalPrice);
    } else {
      dom.qvDiscountBadge.hidden = true;
      dom.qvOriginalPrice.hidden = true;
    }

    dom.qvMeta.textContent = `${product.category} • ${product.type} • ${product.style}`;
    dom.qvTitle.textContent = product.name;
    dom.qvRating.textContent = `★ ${product.rating.toFixed(1)} (${product.reviews} verified reviews)`;
    dom.qvPrice.textContent = formatINR(product.price);
    dom.qvDescription.textContent = product.description;

    dom.qvSizeOptions.innerHTML = product.sizes
      .map(
        (size) =>
          `<button type="button" class="size-pill" data-qv-size="${size}">${size}</button>`
      )
      .join("");

    const isSaved = state.wishlist.includes(product.id);
    dom.qvWishlistBtn.textContent = isSaved ? "Remove from Wishlist" : "Add to Wishlist";

    dom.quickViewModal.hidden = false;
    document.body.classList.add("no-scroll");
    recordRecentlyViewed(product.id);
  }

  function closeQuickView() {
    dom.quickViewModal.hidden = true;
    state.activeQuickViewId = null;
    state.activeQuickViewSize = null;
    restoreBodyScrollIfIdle();
  }

  // --------------------------------------------------------------------------
  // 10. Size Guide & Checkout Summary Modals
  // --------------------------------------------------------------------------
  function renderSizeGuideTable(categoryKey) {
    const rows = SIZE_GUIDE_DATA[categoryKey] || SIZE_GUIDE_DATA.men;
    let headers = "";
    let body = "";

    if (categoryKey === "men") {
      headers = "<tr><th>Size</th><th>Chest (in)</th><th>Waist (in)</th><th>Shoulder (in)</th><th>Length (in)</th></tr>";
      body = rows.map((r) => `<tr><td><strong>${r.size}</strong></td><td>${r.chest}</td><td>${r.waist}</td><td>${r.shoulder}</td><td>${r.length}</td></tr>`).join("");
    } else if (categoryKey === "women") {
      headers = "<tr><th>Size</th><th>Bust (in)</th><th>Waist (in)</th><th>Hip (in)</th><th>Length (in)</th></tr>";
      body = rows.map((r) => `<tr><td><strong>${r.size}</strong></td><td>${r.bust}</td><td>${r.waist}</td><td>${r.hip}</td><td>${r.length}</td></tr>`).join("");
    } else {
      headers = "<tr><th>Size (Age)</th><th>Chest (in)</th><th>Waist (in)</th><th>Height (in)</th></tr>";
      body = rows.map((r) => `<tr><td><strong>${r.size}</strong></td><td>${r.chest}</td><td>${r.waist}</td><td>${r.height}</td></tr>`).join("");
    }

    dom.sgTableContainer.innerHTML = `<table class="sg-table"><thead>${headers}</thead><tbody>${body}</tbody></table>`;
  }

  function openSizeGuide() {
    renderSizeGuideTable("men");
    document.querySelectorAll(".sg-tab").forEach((tab) => {
      tab.classList.toggle("active", tab.dataset.sgTab === "men");
    });
    dom.sizeGuideModal.hidden = false;
    document.body.classList.add("no-scroll");
  }

  function closeSizeGuide() {
    dom.sizeGuideModal.hidden = true;
    restoreBodyScrollIfIdle();
  }

  function openCheckoutModal() {
    if (state.cart.length === 0) {
      showToast("Add items to your shopping bag first.", "error");
      return;
    }

    const metrics = getCartMetrics();
    const linesHtml = state.cart
      .map(
        (item) =>
          `<div class="checkout-summary-line">
            <span>${escapeHtml(item.name)} (${escapeHtml(item.size)}) &times; ${item.quantity}</span>
            <strong>${formatINR(item.unitPrice * item.quantity)}</strong>
          </div>`
      )
      .join("");

    dom.checkoutSummaryLines.innerHTML = `
      ${linesHtml}
      <hr style="border:none;border-top:1px solid var(--border);margin:0.35rem 0;" />
      <div class="checkout-summary-line"><span>Subtotal</span><span>${formatINR(metrics.subtotal)}</span></div>
      ${metrics.couponObj ? `<div class="checkout-summary-line"><span>Coupon (${metrics.couponObj.code})</span><span>-${formatINR(metrics.discountAmount)}</span></div>` : ""}
      <div class="checkout-summary-line"><span>Shipping</span><span>${metrics.shipping === 0 ? "Free" : formatINR(metrics.shipping)}</span></div>
      <div class="checkout-summary-line"><strong>Grand Total</strong><strong>${formatINR(metrics.finalTotal)}</strong></div>
    `;

    closeDrawers();
    dom.checkoutModal.hidden = false;
    document.body.classList.add("no-scroll");
  }

  function closeCheckoutModal() {
    dom.checkoutModal.hidden = true;
    restoreBodyScrollIfIdle();
  }

  // --------------------------------------------------------------------------
  // 11. Drawers, Theme, Search Bar & Toast Helpers
  // --------------------------------------------------------------------------
  function openDrawer(drawerEl) {
    closeDrawers();
    drawerEl.classList.add("open");
    drawerEl.setAttribute("aria-hidden", "false");
    dom.drawerBackdrop.hidden = false;
    document.body.classList.add("no-scroll");
  }

  function closeDrawers() {
    [dom.cartDrawer, dom.wishlistDrawer, dom.mobileNavDrawer].forEach((drawer) => {
      drawer.classList.remove("open");
      drawer.setAttribute("aria-hidden", "true");
    });
    dom.mobileMenuToggle.setAttribute("aria-expanded", "false");
    dom.drawerBackdrop.hidden = true;
    restoreBodyScrollIfIdle();
  }

  function restoreBodyScrollIfIdle() {
    const anyModalOpen =
      !dom.quickViewModal.hidden ||
      !dom.sizeGuideModal.hidden ||
      !dom.checkoutModal.hidden;
    const anyDrawerOpen =
      dom.cartDrawer.classList.contains("open") ||
      dom.wishlistDrawer.classList.contains("open") ||
      dom.mobileNavDrawer.classList.contains("open");

    if (!anyModalOpen && !anyDrawerOpen) {
      document.body.classList.remove("no-scroll");
    }
  }

  function applyTheme(theme) {
    const normalized = theme === "dark" ? "dark" : "light";
    state.theme = normalized;
    document.documentElement.setAttribute("data-theme", normalized);
    saveStorage(STORAGE_KEYS.THEME, normalized);
  }

  function showToast(message, type = "info") {
    const toast = document.createElement("div");
    toast.className = `toast toast-${type}`;
    toast.textContent = message;
    dom.toastContainer.appendChild(toast);

    setTimeout(() => {
      toast.style.opacity = "0";
      toast.style.transform = "translateX(16px)";
      toast.style.transition = "all 0.25s ease";
      setTimeout(() => toast.remove(), 260);
    }, 3000);
  }

  // --------------------------------------------------------------------------
  // 12. Event Listeners & Delegation
  // --------------------------------------------------------------------------
  function bindEvents() {
    // Delegated clicks for ALL product grids (New Arrivals, Catalog, Men, Women, Kids, Best Sellers, Offers, Recent)
    document.addEventListener("click", (e) => {
      const actionEl = e.target.closest("[data-action]");
      if (!actionEl) return;

      const card = actionEl.closest(".product-card");
      if (!card) return;

      const productId = card.dataset.productId;
      const instanceKey = card.dataset.instanceKey;
      const action = actionEl.dataset.action;

      if (action === "select-size") {
        const size = actionEl.dataset.size;
        state.selectedSizes[instanceKey] = size;

        card.querySelectorAll(".size-pill").forEach((pill) => {
          const active = pill.dataset.size === size;
          pill.classList.toggle("selected", active);
          pill.setAttribute("aria-pressed", active ? "true" : "false");
        });

        const labelEl = card.querySelector(".selected-size-text");
        if (labelEl) labelEl.textContent = size;
      } else if (action === "add-to-cart") {
        const selectedSize = state.selectedSizes[instanceKey];
        if (!selectedSize) {
          const selector = card.querySelector(".size-selector");
          if (selector) {
            selector.classList.remove("shake");
            void selector.offsetWidth;
            selector.classList.add("shake");
          }
          showToast("Please select a size (S–XXL) before adding to cart.", "error");
          return;
        }
        addToCart(productId, selectedSize);
      } else if (action === "toggle-wishlist") {
        toggleWishlist(productId);
      } else if (action === "quick-view") {
        openQuickView(productId);
      }
    });

    // Category filter pills (#collections)
    document.querySelectorAll(".filter-pill").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.selectedFilter = btn.dataset.filter;
        document.querySelectorAll(".filter-pill").forEach((b) =>
          b.classList.toggle("active", b === btn)
        );
        renderCatalog();
      });
    });

    // Collection-specific subfilter pills (#men, #women, #kids)
    document.querySelectorAll(".subfilter-bar").forEach((bar) => {
      bar.addEventListener("click", (e) => {
        const btn = e.target.closest(".subfilter-pill");
        if (!btn) return;
        const collection = bar.dataset.collection;
        state.collectionSubfilters[collection] = btn.dataset.type;

        bar.querySelectorAll(".subfilter-pill").forEach((b) =>
          b.classList.toggle("active", b === btn)
        );

        if (collection === "Men") renderCollectionSection("Men", dom.menGrid);
        if (collection === "Women") renderCollectionSection("Women", dom.womenGrid);
        if (collection === "Kids") renderCollectionSection("Kids", dom.kidsGrid);
      });
    });

    // Search & Sort in Catalog
    dom.catalogSearchInput.addEventListener("input", (e) => {
      state.searchQuery = e.target.value;
      renderCatalog();
    });

    dom.clearSearchBtn.addEventListener("click", () => {
      state.searchQuery = "";
      dom.catalogSearchInput.value = "";
      renderCatalog();
      dom.catalogSearchInput.focus();
    });

    dom.catalogSortSelect.addEventListener("change", (e) => {
      state.sortBy = e.target.value;
      renderCatalog();
    });

    const resetAllCatalogFilters = () => {
      state.selectedFilter = "All";
      state.searchQuery = "";
      state.sortBy = "featured";
      dom.catalogSearchInput.value = "";
      dom.catalogSortSelect.value = "featured";
      document.querySelectorAll(".filter-pill").forEach((b) =>
        b.classList.toggle("active", b.dataset.filter === "All")
      );
      renderCatalog();
    };

    dom.resetFiltersBtn.addEventListener("click", resetAllCatalogFilters);
    dom.emptyResetBtn.addEventListener("click", resetAllCatalogFilters);

    // Header Expandable Search
    dom.navSearchBtn.addEventListener("click", () => {
      const isHidden = dom.headerSearchBar.hidden;
      dom.headerSearchBar.hidden = !isHidden;
      if (!isHidden === false) {
        dom.headerSearchInput.focus();
      }
    });

    dom.headerSearchClose.addEventListener("click", () => {
      dom.headerSearchBar.hidden = true;
    });

    const runHeaderSearch = () => {
      state.searchQuery = dom.headerSearchInput.value;
      dom.catalogSearchInput.value = state.searchQuery;
      renderCatalog();
      dom.headerSearchBar.hidden = true;
      document.getElementById("collections").scrollIntoView({ behavior: "smooth" });
    };

    dom.headerSearchGo.addEventListener("click", runHeaderSearch);
    dom.headerSearchInput.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        runHeaderSearch();
      }
    });

    // Theme Toggle
    dom.themeToggleBtn.addEventListener("click", () => {
      const next = state.theme === "dark" ? "light" : "dark";
      applyTheme(next);
      showToast(`${next === "dark" ? "Dark" : "Light"} mode enabled`);
    });

    // Drawers open/close
    dom.navCartBtn.addEventListener("click", () => openDrawer(dom.cartDrawer));
    dom.closeCartBtn.addEventListener("click", closeDrawers);

    dom.navWishlistBtn.addEventListener("click", () => openDrawer(dom.wishlistDrawer));
    dom.closeWishlistBtn.addEventListener("click", closeDrawers);

    dom.mobileMenuToggle.addEventListener("click", () => {
      openDrawer(dom.mobileNavDrawer);
      dom.mobileMenuToggle.setAttribute("aria-expanded", "true");
    });
    dom.mobileMenuClose.addEventListener("click", closeDrawers);
    document.querySelectorAll(".mobile-link").forEach((link) => {
      link.addEventListener("click", closeDrawers);
    });

    dom.drawerBackdrop.addEventListener("click", closeDrawers);

    // Cart item actions (delegated)
    dom.cartItemsContainer.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-cart-action]");
      if (!btn) return;
      const row = btn.closest(".cart-item");
      if (!row) return;

      const productId = row.dataset.productId;
      const size = row.dataset.size;
      const action = btn.dataset.cartAction;

      if (action === "increase") updateCartQuantity(productId, size, 1);
      if (action === "decrease") updateCartQuantity(productId, size, -1);
      if (action === "remove") removeFromCart(productId, size);
    });

    dom.clearCartBtn.addEventListener("click", clearCart);
    dom.checkoutBtn.addEventListener("click", openCheckoutModal);

    // Coupon Apply inside Cart
    dom.applyCouponBtn.addEventListener("click", () => {
      applyCouponCode(dom.cartCouponInput.value);
    });
    dom.cartCouponInput.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        applyCouponCode(dom.cartCouponInput.value);
      }
    });

    // Special Offers Coupon Buttons
    document.querySelectorAll(".copy-coupon-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const code = btn.dataset.coupon;
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(code).catch(() => {});
        }
        showToast(`Coupon ${code} copied to clipboard`, "success");
      });
    });

    document.querySelectorAll(".apply-coupon-direct-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const code = btn.dataset.coupon;
        applyCouponCode(code);
        openDrawer(dom.cartDrawer);
      });
    });

    // Wishlist Drawer Actions (delegated)
    dom.wishlistItemsContainer.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-wishlist-action]");
      if (!btn) return;
      const row = btn.closest(".wishlist-item");
      if (!row) return;

      const productId = row.dataset.productId;
      const action = btn.dataset.wishlistAction;

      if (action === "remove") {
        toggleWishlist(productId);
      } else if (action === "move-to-cart") {
        const select = row.querySelector(".wishlist-size-select");
        const size = select ? select.value : "";
        if (addToCart(productId, size)) {
          state.wishlist = state.wishlist.filter((id) => id !== productId);
          saveStorage(STORAGE_KEYS.WISHLIST, state.wishlist);
          renderWishlist();
          syncWishlistButtonsAcrossDOM();
        }
      }
    });

    // Quick View Modal Events
    dom.qvSizeOptions.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-qv-size]");
      if (!btn) return;
      state.activeQuickViewSize = btn.dataset.qvSize;
      dom.qvSizeOptions.querySelectorAll(".size-pill").forEach((pill) => {
        pill.classList.toggle("selected", pill === btn);
      });
    });

    dom.qvAddToCartBtn.addEventListener("click", () => {
      if (!state.activeQuickViewId) return;
      if (!state.activeQuickViewSize) {
        dom.qvSizeOptions.classList.remove("shake");
        void dom.qvSizeOptions.offsetWidth;
        dom.qvSizeOptions.classList.add("shake");
        showToast("Please select a size in Quick View before adding to cart.", "error");
        return;
      }
      if (addToCart(state.activeQuickViewId, state.activeQuickViewSize)) {
        closeQuickView();
        openDrawer(dom.cartDrawer);
      }
    });

    dom.qvWishlistBtn.addEventListener("click", () => {
      if (!state.activeQuickViewId) return;
      toggleWishlist(state.activeQuickViewId);
    });

    dom.closeQvBtn.addEventListener("click", closeQuickView);
    dom.quickViewModal.addEventListener("click", (e) => {
      if (e.target === dom.quickViewModal) closeQuickView();
    });

    // Size Guide Modal Events
    document.querySelectorAll(".open-size-guide-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        closeDrawers();
        openSizeGuide();
      });
    });
    dom.closeSgBtn.addEventListener("click", closeSizeGuide);
    dom.sizeGuideModal.addEventListener("click", (e) => {
      if (e.target === dom.sizeGuideModal) closeSizeGuide();
    });
    document.querySelectorAll(".sg-tab").forEach((tab) => {
      tab.addEventListener("click", () => {
        document.querySelectorAll(".sg-tab").forEach((t) =>
          t.classList.toggle("active", t === tab)
        );
        renderSizeGuideTable(tab.dataset.sgTab);
      });
    });

    // Checkout Preview Modal Events
    dom.closeCheckoutBtn.addEventListener("click", closeCheckoutModal);
    dom.checkoutModal.addEventListener("click", (e) => {
      if (e.target === dom.checkoutModal) closeCheckoutModal();
    });
    dom.confirmDemoOrderBtn.addEventListener("click", () => {
      state.cart = [];
      state.appliedCoupon = null;
      saveStorage(STORAGE_KEYS.CART, []);
      saveStorage(STORAGE_KEYS.COUPON, null);
      dom.cartCouponInput.value = "";
      dom.couponFeedback.textContent = "";
      renderCart();
      closeCheckoutModal();
      showToast("Demo order summary confirmed! Thank you for exploring StyleRack.", "success");
    });

    // Recently Viewed Clear
    dom.clearRecentBtn.addEventListener("click", () => {
      state.recentlyViewed = [];
      saveStorage(STORAGE_KEYS.RECENT, []);
      renderRecentlyViewed();
      showToast("Recently viewed history cleared");
    });

    // Contact Form Validation
    dom.contactForm.addEventListener("submit", (e) => {
      e.preventDefault();

      const nameVal = dom.contactName.value.trim();
      const emailVal = dom.contactEmail.value.trim();
      const msgVal = dom.contactMessage.value.trim();

      let valid = true;
      dom.errorName.textContent = "";
      dom.errorEmail.textContent = "";
      dom.errorMessage.textContent = "";
      dom.contactName.classList.remove("invalid");
      dom.contactEmail.classList.remove("invalid");
      dom.contactMessage.classList.remove("invalid");
      dom.contactFeedback.hidden = true;

      if (nameVal.length < 2) {
        dom.errorName.textContent = "Please enter your full name (at least 2 characters).";
        dom.contactName.classList.add("invalid");
        valid = false;
      }

      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
      if (!emailRegex.test(emailVal)) {
        dom.errorEmail.textContent = "Please enter a valid email address.";
        dom.contactEmail.classList.add("invalid");
        valid = false;
      }

      if (msgVal.length < 10) {
        dom.errorMessage.textContent = "Please enter a message of at least 10 characters.";
        dom.contactMessage.classList.add("invalid");
        valid = false;
      }

      if (!valid) {
        showToast("Please check the highlighted contact form fields.", "error");
        return;
      }

      dom.contactFeedback.hidden = false;
      dom.contactFeedback.textContent = `Thank you, ${nameVal}! Your inquiry has been validated locally in this frontend demo (no backend server is connected).`;
      dom.contactForm.reset();
      showToast("Message validated successfully!", "success");
    });

    // Keyboard Escape closes active drawers/modals
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        closeDrawers();
        closeQuickView();
        closeSizeGuide();
        closeCheckoutModal();
      }
    });

    // Scroll effects: sticky header shadow, back-to-top, active nav highlight
    const navSections = Array.from(document.querySelectorAll("main > section[id]"));
    const navLinks = Array.from(document.querySelectorAll(".main-nav .nav-link"));

    window.addEventListener(
      "scroll",
      () => {
        const y = window.scrollY;
        dom.siteHeader.classList.toggle("scrolled", y > 16);
        dom.backToTopBtn.classList.toggle("visible", y > 420);

        let currentId = "home";
        navSections.forEach((sec) => {
          if (y >= sec.offsetTop - 130) {
            currentId = sec.id;
          }
        });

        navLinks.forEach((link) => {
          const hrefId = link.getAttribute("href").replace("#", "");
          link.classList.toggle("active", hrefId === currentId);
        });
      },
      { passive: true }
    );

    dom.backToTopBtn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  // --------------------------------------------------------------------------
  // 13. Initialization
  // --------------------------------------------------------------------------
  function init() {
    applyTheme(state.theme);
    if (dom.footerYear) {
      dom.footerYear.textContent = String(new Date().getFullYear());
    }

    renderNewArrivals();
    renderCatalog();
    renderCollectionSection("Men", dom.menGrid);
    renderCollectionSection("Women", dom.womenGrid);
    renderCollectionSection("Kids", dom.kidsGrid);
    renderBestSellers();
    renderSpecialOffers();
    renderRecentlyViewed();
    renderCart();
    renderWishlist();
    bindEvents();

    // Dismiss subtle page loader smoothly
    requestAnimationFrame(() => {
      setTimeout(() => {
        if (dom.pageLoader) {
          dom.pageLoader.classList.add("hidden");
        }
      }, 260);
    });
  }

  document.addEventListener("DOMContentLoaded", init);
})();
