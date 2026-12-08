import { Link } from "react-router-dom";
import { useI18n } from "../context/I18nContext";

export default function Footer() {
    const { t } = useI18n();

    return (
        <footer className="footer">
            <div className="container footer-grid">
                <div>
                    <strong className="footer-brand">УРЛАХУЙН ӨРГӨӨ</strong>
                    <p>{t("footerDescription", "Байгалийн гоо сайхныг урлаг болгон бүтээв.")}</p>
                </div>

                <div>
                    <h2>{t("quickLinks", "Холбоосууд")}</h2>
                    <Link to="/">{t("home", "Нүүр")}</Link>
                    <Link to="/products">{t("products", "Бүтээгдэхүүн")}</Link>
                    <Link to="/about">{t("about", "Бидний тухай")}</Link>
                    <Link to="/contact">{t("contact", "Холбоо барих")}</Link>
                </div>

                <div>
                    <h2>{t("contact", "Холбоо барих")}</h2>
                    <a href="tel:95538107"><i className="fa-solid fa-phone" aria-hidden="true" /> 95538107</a>
                    <a href="mailto:ishbazarjanluu@gmail.com"><i className="fa-solid fa-envelope" aria-hidden="true" /> ishbazarjanluu@gmail.com</a>
                </div>
            </div>

            <div className="container footer-bottom">
                <p>© {new Date().getFullYear()} Урлахуйн Өргөө. {t("rights", "Бүх эрх хуулиар хамгаалагдсан.")}</p>
            </div>
        </footer>
    );
}
