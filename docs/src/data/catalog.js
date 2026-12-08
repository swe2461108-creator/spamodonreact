/* ==========================================================================
   Бүтээгдэхүүн, ангиллын НЭГ эх сурвалж. Шинэ бүтээгдэхүүнийг энд нэмнэ.
   image: "/img/..." (public хавтас) эсвэл https:// холбоос
   ========================================================================== */
export const categories = [
    { key: "furniture",   label: "Модон тавилга",   icon: "fa-couch",         cover: 8 },
    { key: "traditional", label: "Уламжлалт эдлэл", icon: "fa-landmark",      cover: 11 },
    { key: "kitchen",     label: "Гал тогоо",       icon: "fa-mug-hot",       cover: 1 },
    { key: "gift",        label: "Бэлэг дурсгал",   icon: "fa-gift",          cover: 2 },
    { key: "decor",       label: "Чимэглэл",        icon: "fa-wand-sparkles", cover: 3 },
    { key: "toys",        label: "Модон тоглоом",   icon: "fa-puzzle-piece",  cover: 4 },
    { key: "archery",     label: "Сур харваа",      icon: "fa-bullseye",      cover: 16 }
];


export const products = [
    {
        id: 1, name: "Модон аяга", category: "kitchen", price: 45000,
        // Локал зураг байхгүй тул түр Unsplash холбоос. public/img/products/ руу
        // өөрийн зургаа хийгээд энэ мөрийг солиорой.
        image: "https://images.unsplash.com/photo-1610701596007-11502861dcfa?w=700",
        badge: "new", featured: true,
        type: "Гал тогоо", i18n: "item1", i18nType: "cat2"
    },
    {
        id: 2, name: "Гар хийцийн хайрцаг", category: "gift", price: 65000,
        image: "/img/products/wooden-box.jpg", featured: true,
        type: "Бэлэг дурсгал", i18n: "item2", i18nType: "cat3"
    },
    {
        id: 3, name: "Модон чимэглэл", category: "decor", price: 85000,
        image: "/img/products/wooden-decor.jpg", featured: true,
        type: "Гэрийн чимэглэл", i18n: "item3", i18nType: "cat1"
    },
    {
        id: 4, name: "Модон машин", category: "toys", price: 35000,
        image: "/img/products/wooden-car.jpg", badge: "new",
        description: "Гар аргаар урласан хүүхдийн модон машин"
    },
    {
        id: 5, name: "Модон эвлүүлдэг тоглоом", category: "toys", price: 45000,
        image: "/img/products/wooden-puzzle.jpg",
        description: "Хүүхдийн сэтгэн бодох чадварыг хөгжүүлэх тоглоом"
    },
    {
        id: 6, name: "Модон амьтдын цуглуулга", category: "toys", price: 25000,
        image: "/img/products/wooden-animals.jpg",
        description: "Байгалийн модоор урласан амьтдын тоглоом"
    },
    {
        id: 7, name: "Модон тоглоомон байшин", category: "toys", price: 55000,
        image: "/img/products/wooden-house.jpg",
        description: "Хүүхдийн бүтээлч сэтгэлгээг хөгжүүлэх тоглоом"
    },
    {
        id: 8, name: "Модон ширээ", category: "furniture", price: 180000,
        image: "/img/products/wooden-table.jpg",
        description: "Гар аргаар урласан модон ширээ"
    },
    {
        id: 9, name: "Модон сандал", category: "furniture", price: 95000,
        image: "/img/products/wooden-chair.jpg",
        description: "Байгалийн модоор урласан сандал"
    },
    {
        // Зураг байхгүй тул түр placeholder. Зургаа src/img/products/arga-savar.jpg
        // болгож хийгээд, image-ийг "/img/products/arga-savar.jpg" болгоно.
        id: 10, name: "Арга савар", category: "traditional", price: 35000,
        image: "/img/placeholder.svg",
        description: "Монгол уламжлалт гар урлалын бүтээл"
    },
    {
        id: 11, name: "Морин хуур", category: "traditional", price: 350000,
        image: "/img/products/morin-khuur.jpg", type: "Хөгжмийн зэмсэг",
        description: "Монгол үндэсний хөгжмийн зэмсэг"
    },
    {
        id: 12, name: "Модон сум", category: "traditional", price: 25000,
        image: "/img/products/wooden-arrow.jpg",
        description: "Монгол уламжлалт хийцтэй модон эдлэл"
    },
    {
        id: 13, name: "Ховд", category: "traditional", price: 65000,
        image: "/img/products/khovd.jpg",
        description: "Гар урлалын бүтээгдэхүүн"
    },
    {
        id: 14, name: "Бурханы дорхин", category: "traditional", price: 150000,
        image: "/img/products/burkhanii-dorkhin.jpg",
        description: "Уламжлалт гар урлалын бүтээл"
    },
    {
        id: 15, name: "Монгол авдар", category: "furniture", price: 280000,
        image: "/img/products/mongolian-chest.jpg",
        description: "Монгол уламжлалт хийцтэй модон авдар"
    },
    {
        id: 16, name: "Сур харвааны хэрэглэл", category: "archery", price: 85000,
        image: "/img/products/archery.jpg", featured: true,
        description: "Монгол уламжлалт сур харвааны хэрэглэгдэхүүн"
    }
];

export const getProduct = id => products.find(p => p.id === Number(id));
export const getCategory = key => categories.find(c => c.key === key);
