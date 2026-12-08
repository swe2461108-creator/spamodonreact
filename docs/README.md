# Урлахуйн Өргөө — React хувилбар

Vite + React 18 + React Router 6. Дизайн (SCSS) өмнөхтэй ижил. Өгөгдөл хөтчийн `localStorage`-д хадгалагдана (демо).

## Ажиллуулах
```
npm install
npm run dev        # http://localhost:5505
npm run build      # dist/ — хостинг руу байршуулах
npm run preview    # build-ийг шалгах
```
Байршуулахдаа бүх замыг `index.html` руу чиглүүлэх (SPA fallback) тохиргоо хэрэгтэй:
Netlify — `public/_redirects` дотор `/* /index.html 200`; Vercel — автоматаар; GitHub Pages — `404.html` хуулах эсвэл `HashRouter` ашиглах.

## Бүтэц
```
src/
  main.jsx, App.jsx          эхлэл, route-ууд (/, /products, /cart, /checkout, /about, /contact, /login, /register, /admin-login, /admin)
  data/catalog.js            ★ БҮТЭЭГДЭХҮҮН, АНГИЛАЛ — шинэ бүтээгдэхүүнийг энд нэмнэ
  data/translations.js       EN / KO (Монгол текст компонент дотор)
  context/                   CartContext, AuthContext, I18nContext, ToastContext
  components/                Header, Footer, Layout, ProductCard, SmartImage
  pages/                     хуудас бүр нэг компонент
  lib/                       storage, format, passwords (PBKDF2), usePageTitle
  scss/                      өмнөх SCSS (токен + partial)
public/img/                  зургууд
```

## Өмнөх хувилбараас юу өөрчлөгдсөн
- `window.Shop` namespace, гар DOM шинэчлэлт → React state + Context.
- Хуудас `*.html` → route (`/products?category=toys`). Төлөв URL-д хадгалагдана.
- Сагс, нэвтрэлт, хэл, toast бүгд Context-оор; сагсны тоо автоматаар шинэчлэгдэнэ.
- Админ хуудас `RequireAdmin` route guard-тай.

## Анхаарах зүйл
Админ нэвтрэлт (`admin` / `admin123`) болон нууц үгийн hash нь **жинхэнэ хамгаалалт биш** —
бүх өгөгдөл хөтөч дотор байдаг. Бодит дэлгүүрт бүртгэл, захиалга, админ эрхийг сервер дээр шалгана.
