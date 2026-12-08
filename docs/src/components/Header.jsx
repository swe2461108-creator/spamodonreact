import { useEffect, useState } from "react";
import { Link, NavLink, useLocation, useNavigate, useSearchParams } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";
import { useI18n } from "../context/I18nContext";

export default function Header() {
    const { t, lang, setLang } = useI18n();
    const { count } = useCart();
    const { customer, logout } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();
    const [params] = useSearchParams();

    const [menuOpen, setMenuOpen] = useState(false);
    const [searchOpen, setSearchOpen] = useState(false);
    const [keyword, setKeyword] = useState("");

    // Хуудас солигдоход цэсийг хаана; каталогийн ?search= утгыг хайлтын талбарт харуулна
    useEffect(() => {
        setMenuOpen(false);
        if (location.pathname === "/products") {
            const q = params.get("search") || "";
            setKeyword(q);
            if (q) setSearchOpen(true);
        }
    }, [location.pathname, location.search]); // eslint-disable-line react-hooks/exhaustive-deps

    useEffect(() => {
        const onKey = e => { if (e.key === "Escape") { setMenuOpen(false); setSearchOpen(false); } };
        document.addEventListener("keydown", onKey);
        return () => document.removeEventListener("keydown", onKey);
    }, []);

    function submitSearch(e) {
        e.preventDefault();
        const q = keyword.trim();
        if (q) navigate("/products?search=" + encodeURIComponent(q));
    }

    const navClass = ({ isActive }) => (isActive ? "active" : undefined);

    return (
        <header className="header">
            <div className="container navbar">
                <Link to="/" className="logo">
                    <span className="logo-icon"><i className="fa-solid fa-tree" aria-hidden="true" /></span>
                    <span className="logo-text">
                        <strong>УРЛАХУЙН ӨРГӨӨ</strong>
                        <small>WOODEN ART &amp; CRAFT</small>
                    </span>
                </Link>

                <button type="button" className="menu-toggle" aria-label="Цэс нээх"
                        aria-expanded={menuOpen} aria-controls="navMenu"
                        onClick={() => setMenuOpen(o => !o)}>
                    <i className={"fa-solid " + (menuOpen ? "fa-xmark" : "fa-bars")} aria-hidden="true" />
                </button>

                <nav className={"nav-menu" + (menuOpen ? " active" : "")} id="navMenu" aria-label="Үндсэн цэс">
                    <NavLink to="/" end className={navClass}>{t("home", "Нүүр")}</NavLink>
                    <NavLink to="/products" className={navClass}>{t("products", "Бүтээгдэхүүн")}</NavLink>
                    <NavLink to="/about" className={navClass}>{t("about", "Бидний тухай")}</NavLink>
                    <NavLink to="/contact" className={navClass}>{t("contact", "Холбоо барих")}</NavLink>
                </nav>

                <div className="nav-actions">
                    <button type="button" className="icon-btn" aria-label="Хайх"
                            aria-expanded={searchOpen} aria-controls="searchBar"
                            onClick={() => setSearchOpen(o => !o)}>
                        <i className="fa-solid fa-magnifying-glass" aria-hidden="true" />
                    </button>

                    {customer ? (
                        <>
                            <span className="user-name" title={customer.name}>
                                <i className="fa-regular fa-user" aria-hidden="true" />
                                <span>{customer.name}</span>
                            </span>
                            <button type="button" className="icon-btn" aria-label="Гарах" onClick={logout}>
                                <i className="fa-solid fa-right-from-bracket" aria-hidden="true" />
                            </button>
                        </>
                    ) : (
                        <Link to="/login" className="icon-btn" aria-label="Нэвтрэх">
                            <i className="fa-regular fa-user" aria-hidden="true" />
                        </Link>
                    )}

                    <Link to="/cart" className="cart-btn">
                        <i className="fa-solid fa-bag-shopping" aria-hidden="true" />
                        <span>{t("cart", "Сагс")}</span>
                        {count > 0 && <span className="cart-count">{count}</span>}
                    </Link>

                    <select id="languageSelect" aria-label="Хэл сонгох" value={lang}
                            onChange={e => setLang(e.target.value)}>
                        <option value="mn">MN</option>
                        <option value="en">EN</option>
                        <option value="ko">KO</option>
                    </select>
                </div>
            </div>

            {searchOpen && (
                <div className="search-bar" id="searchBar">
                    <form className="container" role="search" onSubmit={submitSearch}>
                        <input type="search" autoFocus autoComplete="off" value={keyword}
                               onChange={e => setKeyword(e.target.value)}
                               placeholder={t("searchPlaceholder", "Бүтээгдэхүүн хайх...")}
                               aria-label="Бүтээгдэхүүн хайх" />
                        <button type="submit" aria-label="Хайх">
                            <i className="fa-solid fa-magnifying-glass" aria-hidden="true" />
                        </button>
                    </form>
                </div>
            )}
        </header>
    );
}
