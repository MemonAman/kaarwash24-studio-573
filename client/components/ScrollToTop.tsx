import { useEffect } from "react";
import { useLocation } from "react-router-dom";

export default function ScrollToTop() {
    const { pathname, hash } = useLocation();

    useEffect(() => {
        // If there's no hash, just scroll to top
        if (!hash) {
            window.scrollTo(0, 0);
        } else {
            // If there is a hash, wait for layout to settle (e.g. invalidating suspense or mounting)
            // then scroll to the element
            const timeoutId = setTimeout(() => {
                const id = hash.replace("#", "");
                const element = document.getElementById(id);
                if (element) {
                    element.scrollIntoView({ behavior: "smooth" });
                }
            }, 100);

            return () => clearTimeout(timeoutId);
        }
    }, [pathname, hash]);

    return null;
}
