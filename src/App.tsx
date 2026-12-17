import { useEffect } from "react";
import { BrowserRouter } from "react-router-dom";
import { AppRoutes } from "./router";
import { I18nextProvider } from "react-i18next";
import i18n from "./i18n";
import gisFallback from "./assets/fallback-gis.svg";
import switchgearFallback from "./assets/fallback-switchgear.svg";
import engineerFallback from "./assets/fallback-engineer.svg";
import busductFallback from "./assets/fallback-busduct.svg";

function App() {
  useEffect(() => {
    const handleImageError = (event: Event) => {
      const image = event.target;
      if (!(image instanceof HTMLImageElement) || image.dataset.fallbackApplied) return;

      const description = `${image.alt} ${image.title}`.toLowerCase();
      const fallback = /gis|가스절연|개폐장치/.test(description)
        ? gisFallback
        : /부스덕트|busduct|데이터센터/.test(description)
          ? busductFallback
          : /엔지니어|engineer|시공|유지보수|기술자/.test(description)
            ? engineerFallback
            : /수배전반|switchgear|배전반/.test(description)
              ? switchgearFallback
              : gisFallback;

      image.dataset.fallbackApplied = "true";
      image.src = fallback;
    };

    document.addEventListener("error", handleImageError, true);
    return () => document.removeEventListener("error", handleImageError, true);
  }, []);

  return (
    <I18nextProvider i18n={i18n}>
      <BrowserRouter basename={__BASE_PATH__}>
        <AppRoutes />
      </BrowserRouter>
    </I18nextProvider>
  );
}

export default App;
