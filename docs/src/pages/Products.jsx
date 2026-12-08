import { useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import ProductCard from "../components/ProductCard";
import SmartImage from "../components/SmartImage";
import { categories, getCategory, getProduct, products } from "../data/catalog";
import { normalize } from "../lib/format";
import usePageTitle from "../lib/usePageTitle";

const SORTERS = {
    default: null,
    low: (a, b) => a.price - b.price,
    high: (a, b) => b.price - a.price,
    name: (a, b) => a.name.localeCompare(b.name, "mn")
};

export default function Products() {
    usePageTitle("Бүтээгдэхүүн | Урлахуйн Өргөө");

    // Төлөв бүхэлдээ URL-д: ?category=&search=&sort=  (холбоос хуваалцах боломжтой)
    const [params, setParams] = useSearchParams();
    const category = getCategory(params.get("category")) ? params.get("category") : "all";
    const search = (params.get("search") || "").trim();
    const sort = params.get("sort") in SORTERS ? params.get("sort") : "default";

    function update(changes) {
        const next = new URLSearchParams(params);
        Object.entries(changes).forEach(([key, value]) => {
            if (!value || value === "all" || value === "default") next.delete(key);
            else next.set(key, value);
        });
        setParams(next, { replace: true });
    }

    const list = useMemo(() => {
        const keyword = normalize(search);
        const filtered = products.filter(product => {
            if (category !== "all" && product.category !== category) return false;
            if (!keyword) return true;
            const cat = getCategory(product.category);
            return normalize([product.name, product.type, product.description, cat?.label].join(" ")).includes(keyword);
        });
        return SORTERS[sort] ? [...filtered].sort(SORTERS[sort]) : filtered;
    }, [category, search, sort]);

    return (
        <main id="main">
            <section className="catalog-hero">
                <div className="container">
                    <span>УРЛАХУЙН ӨРГӨӨ</span>
                    <h1>Бүтээлийн каталог</h1>
                    <p>Байгалийн модоор урласан дахин давтагдашгүй бүтээлүүдтэй танилцаарай.</p>
                </div>
            </section>

            <section className="catalog-section">
                <div className="container">
                    <div className="catalog-heading">
                        <div>
                            <span className="catalog-label">БИДНИЙ БҮТЭЭЛ</span>
                            <h2>Бүх бүтээгдэхүүн</h2>
                        </div>
                        <p aria-live="polite">{list.length} бүтээгдэхүүн</p>
                    </div>

                    <div className="catalog-toolbar">
                        <div className="category-tabs" role="group" aria-label="Ангилал">
                            <button type="button" className={"category-tab" + (category === "all" ? " active" : "")}
                                    aria-pressed={category === "all"} onClick={() => update({ category: "all" })}>
                                <i className="fa-solid fa-border-all" aria-hidden="true" />
                                <span>Бүгд</span>
                            </button>

                            {categories.map(c => {
                                const cover = getProduct(c.cover);
                                const active = category === c.key;
                                return (
                                    <button type="button" key={c.key} aria-pressed={active}
                                            className={"category-tab" + (active ? " active" : "")}
                                            onClick={() => update({ category: c.key })}>
                                        {cover
                                            ? <SmartImage src={cover.image} alt="" />
                                            : <i className={"fa-solid " + c.icon} aria-hidden="true" />}
                                        <span>{c.label}</span>
                                    </button>
                                );
                            })}
                        </div>

                        <div className="catalog-sort">
                            <label htmlFor="sortProducts" className="sr-only">Эрэмбэлэх</label>
                            <select id="sortProducts" value={sort} onChange={e => update({ sort: e.target.value })}>
                                <option value="default">Анхдагч дараалал</option>
                                <option value="low">Үнэ: багаас их</option>
                                <option value="high">Үнэ: ихээс бага</option>
                                <option value="name">Нэрээр эрэмбэлэх</option>
                            </select>
                        </div>
                    </div>

                    {search && (
                        <div className="search-chip">
                            <span>Хайлт: {search}</span>
                            <button type="button" aria-label="Хайлтыг цэвэрлэх" onClick={() => update({ search: "" })}>
                                <i className="fa-solid fa-xmark" aria-hidden="true" />
                            </button>
                        </div>
                    )}

                    {list.length > 0 ? (
                        <div className="catalog-grid">
                            {list.map(p => <ProductCard key={p.id} product={p} />)}
                        </div>
                    ) : (
                        <div className="no-products">
                            <i className="fa-solid fa-box-open" aria-hidden="true" />
                            <h3>Бүтээгдэхүүн олдсонгүй</h3>
                            <p>Өөр нэр эсвэл ангиллаар хайж үзнэ үү.</p>
                            <button type="button" className="btn btn-dark" onClick={() => setParams({}, { replace: true })}>
                                Шүүлтийг цэвэрлэх
                            </button>
                        </div>
                    )}
                </div>
            </section>
        </main>
    );
}
