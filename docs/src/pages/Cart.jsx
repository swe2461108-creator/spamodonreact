import { Link, useNavigate } from "react-router-dom";
import SmartImage from "../components/SmartImage";
import { useCart } from "../context/CartContext";
import { formatPrice } from "../lib/format";
import usePageTitle from "../lib/usePageTitle";

export default function Cart() {
    usePageTitle("Миний сагс | Урлахуйн Өргөө");
    const { lines, total, setQuantity, remove } = useCart();
    const navigate = useNavigate();

    return (
        <main id="main" className="cart-page">
            <div className="container">
                <div className="cart-heading">
                    <span className="catalog-label">ТАНЫ СОНГОЛТ</span>
                    <h1>Миний сагс</h1>
                    <p>Таны сонгосон гар урлалын бүтээгдэхүүнүүд</p>
                </div>

                <div className="cart-layout">
                    <section className="cart-items" aria-labelledby="cartTitle">
                        <div className="cart-items-header">
                            <h2 id="cartTitle">Сагсанд байгаа бүтээгдэхүүн</h2>
                            <span>{lines.length} бүтээгдэхүүн</span>
                        </div>

                        {lines.map(({ product, quantity, lineTotal }) => (
                            <article className="cart-item" key={product.id}>
                                <div className="cart-item-image">
                                    <SmartImage src={product.image} alt={product.name} />
                                </div>

                                <div className="cart-item-info">
                                    <h3>{product.name}</h3>
                                    <p>{formatPrice(product.price)}</p>

                                    <div className="quantity-control" role="group" aria-label="Тоо ширхэг">
                                        <button type="button" className="quantity-btn"
                                                aria-label={`${product.name}: нэгээр хасах`}
                                                onClick={() => setQuantity(product.id, quantity - 1)}>−</button>
                                        <span className="quantity-value" aria-live="polite">{quantity}</span>
                                        <button type="button" className="quantity-btn"
                                                aria-label={`${product.name}: нэгээр нэмэх`}
                                                onClick={() => setQuantity(product.id, quantity + 1)}>+</button>
                                    </div>
                                </div>

                                <div className="cart-item-actions">
                                    <strong>{formatPrice(lineTotal)}</strong>
                                    <button type="button" className="remove-item" onClick={() => remove(product.id)}>
                                        <i className="fa-regular fa-trash-can" aria-hidden="true" /> Устгах
                                    </button>
                                </div>
                            </article>
                        ))}

                        {lines.length === 0 && (
                            <div className="cart-empty">
                                <i className="fa-solid fa-basket-shopping" aria-hidden="true" />
                                <h3>Таны сагс хоосон байна</h3>
                                <p>Өөрт таалагдсан бүтээгдэхүүнээ сонгоорой.</p>
                                <Link to="/products" className="cart-shopping-btn">Бүтээгдэхүүн үзэх</Link>
                            </div>
                        )}

                        <Link to="/products" className="continue-shopping">
                            <i className="fa-solid fa-arrow-left" aria-hidden="true" /> Худалдан авалтаа үргэлжлүүлэх
                        </Link>
                    </section>

                    <aside className="cart-summary" aria-labelledby="summaryTitle">
                        <h2 id="summaryTitle">Захиалгын мэдээлэл</h2>
                        <div className="summary-row"><span>Бүтээгдэхүүн</span><strong>{formatPrice(total)}</strong></div>
                        <div className="summary-row"><span>Хүргэлт</span><strong>Тодорхойгүй</strong></div>
                        <div className="summary-divider" />
                        <div className="summary-total"><span>Нийт төлбөр</span><strong>{formatPrice(total)}</strong></div>

                        <button type="button" className="checkout-btn" disabled={lines.length === 0}
                                onClick={() => navigate("/checkout")}>
                            Захиалга үргэлжлүүлэх <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                        </button>

                        <p className="cart-note">
                            <i className="fa-solid fa-lock" aria-hidden="true" /> Таны мэдээлэл хамгаалагдсан байна.
                        </p>
                    </aside>
                </div>
            </div>
        </main>
    );
}
