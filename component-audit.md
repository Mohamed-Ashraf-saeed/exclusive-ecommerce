# جرد صفحات ومكونات المشروع (Exclusive E-Commerce)

> مرجع تقني يُستخدم أثناء بناء Component Tree و الـ Folder Structure.

---

## 1. الصفحات (Pages)

### صفحات عامة (Public)

| الصفحة              | المحتوى الرئيسي                                                                                                                                                                                            |
| ------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Home**            | Sidebar فئات، Hero carousel، Flash Sales + Countdown، Browse by Category، Best Selling Products، بانر ترويجي (Music/JBL) + Countdown، Explore Our Products، New Arrival (بينتو جريد)، Features bar، Footer |
| **About**           | Our Story، إحصائيات (Sellers/Sales/Customers/Revenue)، فريق العمل (Team cards)، Features bar                                                                                                               |
| **Contact**         | نموذج تواصل (Call to us / Write to us) + Form (Name, Email, Phone, Message)                                                                                                                                |
| **Sign Up**         | نموذج تسجيل (Name, Email/Phone, Password) + Sign up with Google + صورة جانبية                                                                                                                              |
| **Login**           | نموذج دخول (Email/Phone, Password) + Forget Password + صورة جانبية                                                                                                                                         |
| **Product Details** | Breadcrumb، Gallery (صور مصغّرة + صورة رئيسية)، العنوان، Rating، السعر، الألوان، المقاسات، Quantity selector، أزرار Buy Now / Wishlist، معلومات التوصيل والإرجاع، Related Items                            |
| **404 Error**       | رسالة الخطأ + زر العودة للرئيسية                                                                                                                                                                           |
| **Search Results**  | (لم يظهر بالصور، لكنه مطلوب حسب المتطلبات — غالبًا نفس تصميم Product Listing)                                                                                                                              |

### صفحات تتطلب تسجيل دخول (Authenticated)

| الصفحة       | المحتوى الرئيسي                                                                                                                                                                              |
| ------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Cart**     | جدول المنتجات (صورة، سعر، Quantity، Subtotal)، Return to Shop، Update Cart، Coupon Code، Cart Total (Subtotal/Shipping/Total)، Proceed to Checkout                                           |
| **Wishlist** | عداد المنتجات، Move All To Bag، Grid منتجات، قسم "Just For You"                                                                                                                              |
| **Checkout** | Billing Details Form (Name, Company, Address, Town/City, Phone, Email)، ملخص الطلب (Product list + Subtotal/Shipping/Total)، طريقة الدفع (Bank / Cash on Delivery)، Coupon Code، Place Order |
| **Account**  | Sidebar (My Profile, Address Book, My Payment Options, My Orders → Returns/Cancellations, My Wishlist)، نموذج Edit Profile (Name, Email, Address, Password Change)                           |

---

## 2. المكونات المشتركة (Shared / Reusable Components)

هذه المكونات بتتكرر في أكتر من صفحة، لازم تتبني كـ Components مستقلة من الأول:

- **TopBar** — شريط إعلان علوي (Summer Sale...) + Language Selector
- **Navbar** — Logo, Nav links (Home/Contact/About/Sign Up), Search bar, Wishlist icon (+ badge), Cart icon (+ badge), Account icon
- **Footer** — Newsletter Subscribe, Support info, Account links, Quick Links, Download App (QR + badges), Social icons
- **ProductCard** — صورة، badge (خصم% / NEW)، Wishlist icon، Quick View icon، عنوان، سعر (+ سعر قديم مشطوب)، Rating (نجوم + عدد التقييمات)، Color swatches، Add to Cart (overlay عند الـ hover)
- **RatingStars** — يُستخدم في ProductCard, Product Details, Wishlist
- **CountdownTimer** — Days/Hours/Minutes/Seconds — يُستخدم في Flash Sales والبانر الترويجي
- **SectionHeader** — Tag ملون + عنوان + أسهم Prev/Next (تنقل بين المنتجات)
- **CategoryCard** — أيقونة + اسم الفئة (Browse By Category)
- **FeatureBar** — 3 أيقونات (Free Delivery / 24-7 Support / Money Back) — يتكرر في Home و About
- **QuantitySelector** — Stepper (+/-) يُستخدم في Product Details و Cart
- **Breadcrumb** — يُستخدم في Product Details, Checkout, Account, 404
- **AuthForm** — نموذج مشترك بين Login/Sign Up (بنفس الـ Layout: صورة + فورم)
- **CouponInput** — حقل كود خصم + زر Apply — يُستخدم في Cart و Checkout
- **OrderSummaryCard** — ملخص المنتجات + Subtotal/Shipping/Total — يُستخدم في Cart و Checkout
- **PaymentMethodSelector** — Radio buttons (Bank/COD) مع أيقونات البطاقات
- **AccountSidebar** — قائمة التنقل داخل صفحة Account
- **TeamMemberCard** — صورة + اسم + منصب + social icons (About page)
- **StatCard** — رقم + وصف (About page)
- **EmptyState** — (غير موجودة بالتصميم لكنها مطلوبة منطقيًا: Empty Cart / No Search Results / Empty Wishlist)

---

## 3. ملاحظات مهمة لازم تاخدها بعين الاعتبار

- **Product Card** هو أكتر Component هيتكرر — استثمر وقت في تصميمه صح من الأول (props: image, title, price, oldPrice, discount, rating, isNew, isFavorite).
- **Wishlist و Cart** لازم يشتغلوا بـ State مشترك (Context أو Redux) لأن الـ Navbar بيعرض العداد بتاعهم كمان.
- **Language Selector** في الـ TopBar — نقطة اتصال مباشرة مع متطلب الـ i18n (البونص).
- التصميم مفيهوش **Search Results Page** ولا **Product Listing/Category Page** بشكل واضح في الصور اللي بعتها — لازم تتأكد من الفيجما نفسه إذا موجودين، لأنهم مطلوبين في الـ Brief.

---

## src/
├── app/
│ ├── store.js # Redux store config
│ └── App.jsx # Routes + Auth listener
│
├── features/
│ ├── auth/
│ │ ├── components/ # LoginForm, RegisterForm
│ │ ├── authSlice.js # Redux slice
│ │ └── authService.js # Firebase auth calls
│ │
│ ├── products/
│ │ ├── components/ # ProductCard, ProductGrid, ProductFilters
│ │ ├── productsSlice.js # فلترة/بحث في الـ state
│ │ └── products.json # بيانات المنتجات الثابتة
│ │
│ ├── cart/
│ │ ├── components/ # CartItem, CartSummary
│ │ └── cartSlice.js # Redux + localStorage sync
│ │
│ ├── favorites/
│ │ ├── components/ # WishlistGrid
│ │ ├── favoritesSlice.js
│ │ └── favoritesService.js # Firestore calls
│ │
│ ├── checkout/
│ │ ├── components/ # BillingForm, PaymentMethod, OrderSummary
│ │ └── checkoutService.js # إنشاء Order في Firestore
│ │
│ ├── reviews/
│ │ ├── components/ # ReviewList, ReviewForm, RatingStars
│ │ └── reviewsService.js
│ │
│ └── account/
│ └── components/ # AccountSidebar, EditProfileForm
│
├── components/ # Components عامة تُستخدم في أكتر من feature
│ ├── layout/ # Navbar, Footer, TopBar
│ ├── ui/ # Button, Input, Modal, Toast (لو عملتهم بنفسك)
│ └── common/ # Breadcrumb, EmptyState, LoadingSkeleton, QuantitySelector
│
├── pages/ # كل صفحة بتجمع الـ Components بتاعتها
│ ├── HomePage.jsx
│ ├── AboutPage.jsx
│ ├── ContactPage.jsx
│ ├── ProductDetailsPage.jsx
│ ├── CartPage.jsx
│ ├── WishlistPage.jsx
│ ├── CheckoutPage.jsx
│ ├── AccountPage.jsx
│ ├── LoginPage.jsx
│ ├── RegisterPage.jsx
│ └── NotFoundPage.jsx
│
├── routes/
│ ├── AppRoutes.jsx # كل الـ Routes
│ └── ProtectedRoute.jsx # يتحقق من الـ Auth
│
├── firebase/
│ └── config.js # Firebase init
│
├── hooks/ # Custom hooks مشتركة (useAuth, useDebounce...)
│
├── i18n/
│ ├── config.js
│ └── locales/
│ ├── en.json
│ └── ar.json
│
├── types/ # TypeScript types/interfaces
│
└── styles/
└── globals.css # Tailwind imports + أي custom CSS

## لكن سجلنا 3 نقاط للـ final review

Login
├── redirect يحتاج مراجعة بسيطة
├── validation غير موجودة
└── password غير مستخدم ← طبيعي حاليًا بسبب Mock Auth

SignUp
├── Google button يجب ألا يكون submit
├── validation غير موجودة
└── redirect يحتاج مراجعة
## كمية المخزون و التححق من كمية المخزون
## related product ##خلاصة ProductDetail


لو أقسمها:

الجزء                                   	الحالة

قراءة product من URL                    ✅
Mock data                             	✅
Product → Cart	                        ✅
Color selection	                        ✅
Size selection	                        ✅
Quantity	                            ✅ مبدئيًا
Invalid product	                        ✅
Wishlist	                            ⏳
Related products	                    ⚠️ يحتاج تحسين لاحقًا
Stock quantity	                        ⏳ قرار لاحق
Reviews system	                        ⏳ لم نصل له
Breadcrumb dynamic	                    ⏳
Validation	                            ⚠️ بسيطة وموجودة

## تقييمي الحالي للـ Cart
الجزء	الحالة
Cart Context	            ✅ جيد
Product reference	        ✅ جيد
Quantity	                ✅
Variants	                ✅
Remove	                    ✅
Clear	                    ✅
Summary	                    ✅ مبدئيًا
Coupon	                    ⚠️ يحتاج إعادة ضبط
Empty cart	                ⚠️ يحتاج flow
Mobile cart	                ⚠️ غير مكتمل
Checkout protection	        ⏳ نراجعها مع Checkout
Guest cart persistence	    ❌ لم يتم بعد
Login → merge guest cart	❌ لم يتم بعد
## FounderSection سليم من ناحية الفكرة والـ architecture.


نسجل فقط:

تحسين key.
مراجعة responsive.
social icons إذا كان المفروض تكون links
## الصورة الحالية للمشروع

دلوقتي نقدر نقسمه إلى 3 مستويات:

🟢 موجود ومبني
Layout
Header
Footer
Auth Context
Cart Context
Login
Signup
Product Detail
Cart
Checkout UI
About
Contact
404
ProductCard
Breadcrumbs
StarRating
🟡 موجود لكن ناقص functionality
Search
Wishlist UI
Add to Wishlist
Quick View
Coupon
Checkout / Place Order
Mobile Cart
ProductCard navigation
Auth persistence
Cart persistence
Cart merge
Orders
🔴 صفحات/features ناقصة فعليًا
Home
Account
Wishlist
Order
Order Details
Order Complete
Payment method
Order creation
Search results behavior
## مام، نخليها Mini Tasks صغيرة جدًا تقدر تمشي عليها واحدة واحدة وتعمل عليها ✅.

🛍️ Cart
 اختبار Add To Cart من ProductCard
 اختبار Add To Cart من QuickView
 اختبار Add To Cart من ProductDetails
 اختبار زيادة Quantity لنفس المنتج والـ variant
 اختبار اختلاف الـ variants لنفس المنتج
 اختبار Remove Product
 اختبار Clear Cart
 اختبار Empty Cart
 إظهار الـ selected Color/Size داخل Cart
 مراجعة Cart على Mobile
🎟️ Coupon & Checkout
 اختبار Percentage Coupon
 اختبار Fixed Coupon
 اختبار Coupon أكبر من Subtotal
 اختبار Remove Coupon
 مراجعة حساب Subtotal
 مراجعة حساب Discount
 مراجعة Total
 منع Checkout عند Empty Cart
 مراجعة Checkout Form
 مراجعة Payment Method
 تجهيز Place Order
📦 Orders
 تحديد شكل Order type
 إنشاء Mock Order عند Place Order
 إنشاء Order Completed UI
 ربط Place Order بـ Order Completed
 إنشاء Orders Page
 عرض Order ID
 عرض Order Date
 عرض Order Status
 إنشاء Order Details route
 عرض تفاصيل Order
👤 Account & Auth
 بناء Account Page structure
 عرض User information
 إضافة Edit Profile UI
 مراجعة Login
 مراجعة Signup
 مراجعة Logout
 مراجعة User dropdown
 ربط Account في Header
 حماية /account
 حماية /orders
 حماية /orders/:id
🔎 Search
 تحديد مكان Search input
 قراءة قيمة Search
 عمل Product filtering
 عرض Search Results
 Empty Search Results state
 Clear Search
 اختبار Search case-insensitive
 اختبار Search باسم المنتج
 اختبار Search بالـ category
 ربط Search بالـ URL لو احتجناه
🏠 Home
 بناء Hero
 بناء Category Sidebar
 بناء Flash Sales
 بناء Countdown
 Browse By Category
 Best Selling Products
 JBL/Music Banner
 Explore Our Products
 New Arrival
 Features Bar
🧹 Final Cleanup
 إزالة /test
 إصلاح TypeScript warnings
 إصلاح React warnings
 مراجعة key لكل .map()
 مراجعة button type
 مراجعة SVG JSX attributes
 مراجعة console
 مراجعة 404
 مراجعة ScrollToTop
 Responsive pass كامل
 مقارنة نهائية مع Figma
 Production build test