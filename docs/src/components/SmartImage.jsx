import { useState } from "react";

// Зураг ачаалахгүй бол placeholder харуулна
export default function SmartImage({ src, alt = "", ...props }) {
    const [failed, setFailed] = useState(false);
    return (
        <img
            {...props}
            src={failed ? "/img/placeholder.svg" : src}
            alt={alt}
            loading="lazy"
            onError={() => setFailed(true)}
        />
    );
}
