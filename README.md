# Bookshop — واجهة متجر إلكتروني بلوحة إدارة

واجهة أمامية لمتجر إلكتروني مبنية بـ Angular، اتعملت أثناء برنامج تدريبي في المعهد القومي للاتصالات (NTI).

المشروع فيه واجهة المتجر للزوار ولوحة إدارة، وبيشتغل مع REST API منفصل (bookshop-backend) بيوفر المنتجات والحسابات.

## التقنيات

- Angular 22.3 — standalone components و signals
- TypeScript
- Bootstrap 5.3 و ng-bootstrap
- bootstrap-icons
- ngx-sonner للتنبيهات (toasts)
- RxJS

## المميزات

**المتجر**

- الصفحة الرئيسية وصفحة عن المشروع.
- صفحة المنتجات بفلتر تصنيف، وبحث بـ debounce 500ms (طلب واحد بعد ما تبطّل كتابة)، وترتيب، وباجينيشن.
- صفحة تفاصيل المنتج.

**لوحة الإدارة**

- داشبورد.
- إدارة المنتجات: إضافة وتعديل وحذف في مودالز، مع صورة ومعاينة وفاليديشن، ورفع الصورة كـ `FormData`.
- إدارة المستخدمين.

**الحسابات**

- تسجيل حساب، وتأكيد الإيميل بكود OTP.
- تسجيل دخول بـ JWT، والتوكن بيتخزن في `localStorage`.
- نسيت كلمة المرور، وإعادة تعيينها بالتوكن اللي في اللينك.

**الحماية والتنقل**

- `authGuard` للصفحات اللي محتاجة تسجيل دخول، و`homeGuard` لصفحات الأوث، و`roleGuard` بيمنع غير الأدمن من `/admin`.
- `authInterceptor` بيضيف `Authorization: Bearer` على كل الطلبات.
- ثلاث layouts منفصلة: main و admin و auth.
- انتقالات بين الصفحات بـ `withViewTransitions`.

## التشغيل

```bash
npm install
npm start        # ng serve على http://localhost:4200
npm run build    # build للإنتاج
```

## إعداد الـ API

رابط الـ API في `src/environments/`:

- `environment.development.ts` — بيشتغل مع `npm start`
- `environment.ts` — بيشتغل مع `npm run build`

الخدمات حالياً بتستورد `environment.development.ts`، فالملف ده هو اللي بيتحكم في الرابط في الحالتين.

```ts
export const environment = {
  production: false,
  apiLink: 'http://localhost:3000',
};
```

الخدمات بتنادي `` `${apiLink}/products` `` و `` `${apiLink}/auth/...` `` و `` `${apiLink}/users/profile` ``، يعني `apiLink` لازم يكون جذر الـ API من غير `/api/v1`.

من غير الباك اند، الصفحات العامة (الرئيسية، عن المشروع، تسجيل الدخول) بتفتح عادي، وصفحة المنتجات بتعرض رسالة الخطأ بتاعتها.

## الهيكل

```
src/
├── environments/
│   ├── environment.ts
│   └── environment.development.ts
├── styles.css
└── app/
    ├── app.ts / app.html / app.css
    ├── app.config.ts        # provideRouter + withComponentInputBinding + withViewTransitions + provideHttpClient + withInterceptors
    ├── app.routes.ts
    ├── layouts/
    │   ├── main-layout/     # navbar + router-outlet + footer
    │   ├── admin-layout/    # sidebar + محتوى الصفحات
    │   └── auth-layout/     # صورة + router-outlet
    ├── components/
    │   ├── general/         # navbar · footer · sidebar
    │   └── products/        # card · placeholder · admin-card · product-form
    │                        # add-modal · edit-modal · delete-modal
    │                        # filter · sort · search · pagination
    ├── pages/
    │   ├── home · about · products · product-details · error
    │   ├── user/profile
    │   ├── admin/           # dashboard · manage-products · manage-users
    │   └── auth/            # login · signup · confirm-email · forget-password · reset-password
    ├── services/            # product · auth · static-product
    ├── models/              # product · user · api-response
    ├── guards/              # auth-guard · home-guard · role-guard
    └── interceptor/         # auth-interceptor
```

## الراوتس

| المسار | الصفحة | الحماية |
| --- | --- | --- |
| `/` | redirect → `/home` | — |
| `/home` | Home | — |
| `/about` | About | — |
| `/products` | Products | — |
| `/products/:id` | ProductDetails | `authGuard` |
| `/me` | Profile | `authGuard` |
| `/admin` | redirect → `/admin/dashboard` | `roleGuard` (role = admin) |
| `/admin/dashboard` | Dashboard | `roleGuard` |
| `/admin/products` | ManageProducts | `roleGuard` |
| `/admin/users` | ManageUsers | `roleGuard` |
| `/auth` | redirect → `/auth/login` | `homeGuard` |
| `/auth/login` · `/auth/signup` · `/auth/confirm-email` · `/auth/forget-password` · `/auth/reset-password/:token` | صفحات الأوث | `homeGuard` |
| `**` | Error (404) | — |
