import { useState } from "react";
import { getCategory } from "../data/catalog";
import { useCart } from "../context/CartContext";
import { useI18n } from "../context/I18nContext";
import { useToast } from "../context/ToastContext";
import { formatPrice } from "../lib/format";
import SmartImage from "./SmartImage";

export default function ProductCard({ product }) {
    const { add } = useCart();
    const { t, productName } = useI18n();
    const toast = useToast();
    const [added, setAdded] = useState(false);

    const category = getCategory(product.category);
    const type = product.type || category?.label || "";
    const name = productName(product);

    function handleAdd() {
        add(product.id, 1);
        toast(`${name} — ${t("addedToCart", "сагсанд нэмэгдлээ")}`, {
            to: "/cart",
            linkLabel: t("viewCart", "Сагс үзэх")
        });
        setAdded(true);
        setTimeout(() => setAdded(false), 900);
    }

    return (
        <article className="product-card">
            <div className="product-image">
                <SmartImage src={product.image} alt={product.name} decoding="async" />
                {product.badge === "new" && <span className="product-badge">{t("new", "Шинэ")}</span>}
            </div>

            <div className="product-info">
                <span className="product-category">
                    {product.i18nType ? t(product.i18nType, type) : type}
                </span>
                <h3>{name}</h3>
                {product.description && <p className="product-description">{product.description}</p>}

                <div className="product-bottom">
                    <strong className="product-price">{formatPrice(product.price)}</strong>
                    <button type="button" className={"add-cart" + (added ? " is-added" : "")}
                            onClick={handleAdd} aria-label={`${product.name} — сагсанд нэмэх`}>
                        <i className="fa-solid fa-cart-plus" aria-hidden="true" />
                        <span>{t("addToCart", "Сагслах")}</span>
                    </button>
                </div>
            </div>
        </article>
    );
}
