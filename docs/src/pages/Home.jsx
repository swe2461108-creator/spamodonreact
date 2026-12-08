import { Link } from "react-router-dom";
import ProductCard from "../components/ProductCard";
import SmartImage from "../components/SmartImage";
import { useI18n } from "../context/I18nContext";
import { products } from "../data/catalog";
import usePageTitle from "../lib/usePageTitle";

const CATEGORY_CARDS = [
    { to: "/products?category=decor", key: "cat1", label: "Гэрийн чимэглэл", alt: "Модон чимэглэл",
      image: "https://images.unsplash.com/photo-1610701596007-11502861dcfa?w=800" },
    { to: "/products?category=kitchen", key: "cat2", label: "Гал тогооны хэрэгсэл", alt: "Модон эдлэл",
      image: "https://images.unsplash.com/photo-1595428774223-ef52624120d2?w=800" },
    { to: "/products?category=gift", key: "cat3", label: "Бэлэг дурсгал", alt: "Гар урлалын бэлэг",
      image: "https://images.unsplash.com/photo-1603006905003-be475563bc59?w=800" }
];

export default function Home() {
    const { t } = useI18n();
    usePageTitle("Урлахуйн Өргөө | Модон гар урлал");

    return (
        <main id="main">
            <section className="hero">
                <div className="container hero-content">
                    <h1>
                        <span>{t("heroTitle1", "Модноос урласан")}</span>
                        <br />
                        <span className="hero-highlight">{t("heroTitle2", "мөнхийн үнэ цэнэ")}</span>
                    </h1>
                    <p>{t("heroDescription", "Байгалийн модны өнгө төрх, хүний ур ухаан, сэтгэл шингэсэн дахин давтагдашгүй бүтээлүүд.")}</p>
                    <div className="hero-buttons">
                        <Link to="/products" className="btn btn-primary">
                            <span>{t("shopNow", "Бүтээгдэхүүн үзэх")}</span>
                            <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                        </Link>
                        <Link to="/about" className="btn btn-outline">{t("learnMore", "Дэлгэрэнгүй")}</Link>
                    </div>
                </div>
            </section>

            <section className="features section-padding">
                <div className="container features-grid">
                    {[
                        ["fa-leaf", "feature1Title", "Байгалийн материал", "feature1Desc", "Чанартай модон материал"],
                        ["fa-hand-sparkles", "feature2Title", "Гар урлал", "feature2Desc", "Нямбай, өвөрмөц хийц"],
                        ["fa-gift", "feature3Title", "Онцгой бэлэг", "feature3Desc", "Дурсамж бүтээх бэлэг"]
                    ].map(([icon, tk, title, dk, desc]) => (
                        <div className="feature-item" key={icon}>
                            <i className={"fa-solid " + icon} aria-hidden="true" />
                            <div><h3>{t(tk, title)}</h3><p>{t(dk, desc)}</p></div>
                        </div>
                    ))}
                </div>
            </section>

            <section className="categories section-padding">
                <div className="container">
                    <div className="section-heading">
                        <span>{t("categoryLabel", "АНГИЛАЛ")}</span>
                        <h2>{t("categoryTitle", "Бүтээлийн ертөнц")}</h2>
                        <p>{t("categoryDesc", "Танд зориулсан байгалийн өвөрмөц бүтээлүүд")}</p>
                    </div>

                    <div className="category-grid">
                        {CATEGORY_CARDS.map(card => (
                            <Link to={card.to} className="category-card" key={card.key}>
                                <SmartImage src={card.image} alt={card.alt} />
                                <div className="category-info">
                                    <h3>{t(card.key, card.label)}</h3>
                                    <span>{t("explore", "Үзэх →")}</span>
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>

            <section className="products-section section-padding">
                <div className="container">
                    <div className="section-heading">
                        <span>{t("productLabel", "ОНЦЛОХ БҮТЭЭЛ")}</span>
                        <h2>{t("productTitle", "Танд санал болгох бүтээлүүд")}</h2>
                    </div>

                    <div className="product-grid">
                        {products.filter(p => p.featured).map(p => <ProductCard key={p.id} product={p} />)}
                    </div>

                    <div className="center-btn">
                        <Link to="/products" className="btn btn-dark">{t("allProducts", "Бүх бүтээгдэхүүн үзэх")}</Link>
                    </div>
                </div>
            </section>

            <section className="brand-story">
                <div className="container story-grid">
                    <div className="story-image">
                        <SmartImage src="/img/home/about.jpg" alt="Монгол модон гар урлалын бүтээл" />
                    </div>
                    <div className="story-content">
                        <span>{t("storyLabel", "БИДНИЙ ТУХАЙ")}</span>
                        <h2>{t("storyTitle", "Мод бүрийн цаана нэгэн түүх бий.")}</h2>
                        <p>{t("storyDescription", "\"Урлахуйн Өргөө\" бол зүгээр нэг урлалын дэлгүүр бус; байгаль эхийн урласан нандин судлууд, он цагийн амьд үнэрийг хүний гар ур ухаантай холбогч гүүр юм. Бид модны төрөлх өнгө төрх, өвөрмөц хэлбэрийг алдалгүй хадгалж, таны амьдралын хэв маягт дулаан уур амьсгал, тансаг мэдрэмжийг бэхлэх цор ганц бүтээлүүдийг урладаг билээ.")}</p>
                        <Link to="/about" className="text-link">{t("storyButton", "Бидний түүхтэй танилцах →")}</Link>
                    </div>
                </div>
            </section>
        </main>
    );
}
