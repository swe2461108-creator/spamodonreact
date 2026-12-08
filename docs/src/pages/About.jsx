import SmartImage from "../components/SmartImage";
import usePageTitle from "../lib/usePageTitle";

const VALUES = [
    ["fa-leaf", "Байгалийн үнэ цэнэ", "Модны байгалийн өнгө төрх, онцлогийг эрхэмлэнэ."],
    ["fa-hammer", "Ур хийц", "Гар урлалын нарийн ажиллагаа, бүтээлч сэтгэлгээг дэмжинэ."],
    ["fa-heart", "Хэрэглэгчийн сэтгэл ханамж", "Хэрэглэгчдэд тохирсон бүтээгдэхүүн, үйлчилгээг хүргэнэ."]
];

export default function About() {
    usePageTitle("Бидний тухай | Урлахуйн Өргөө");

    return (
        <main id="main" className="about-page">
            <section className="page-hero">
                <div className="container">
                    <span>БИДНИЙ ТҮҮХ</span>
                    <h1>Урлахуйн Өргөө</h1>
                    <p>Модны байгалийн гоо үзэсгэлэнг гар урлалтай хослуулна.</p>
                </div>
            </section>

            <section className="about-story container">
                <div className="about-story-image">
                    <SmartImage src="/img/about/workshop.jpg" alt="Модон гар урлалын бүтээл" />
                </div>

                <div className="about-story-content">
                    <span className="catalog-label">БИДНИЙ ТУХАЙ</span>
                    <h2>Мод бүр өөрийн гэсэн түүхтэй</h2>
                    <p>Мод бүр өөрийн гэсэн амьдрал, давтагдашгүй түүхтэй. Бид амьд байгалийн үнэр, модны нандин судлууд, он цагийн түүхийг өөртөө шингээсэн чамин гар урлалуудыг таны гэрт авчирдаг. "Урлахуйн Өргөө" бол зүгээр нэг цахим дэлгүүр биш; энэ бол байгаль эх болон хүний гар ур ухааныг холбогч гүүр юм.</p>
                    <p>Бид мод бүрийн өөрийнх нь төрөлх өнгө төрх, өвөрмөц хэлбэрийг эвдэлгүйгээр хадгалж, өдөр тутмын хэрэглээнд тань тав тух, тансаг мэдрэмжийг бэлэглэх цор ганц бүтээлүүдийг урладаг билээ. Модны дулаан илч таны голомтыг чимэг.</p>
                    <p>Бид модны өнгө, бүтэц, байгалийн онцлогийг хадгалсан, хэрэглэхэд тохиромжтой, өвөрмөц бүтээлүүдийг танилцуулахыг зорьдог.</p>
                </div>
            </section>

            <section className="about-values">
                <div className="container">
                    <h2>Бидний үнэт зүйлс</h2>
                    <div className="values-grid">
                        {VALUES.map(([icon, title, text]) => (
                            <article key={icon}>
                                <i className={"fa-solid " + icon} aria-hidden="true" />
                                <h3>{title}</h3>
                                <p>{text}</p>
                            </article>
                        ))}
                    </div>
                </div>
            </section>
        </main>
    );
}
