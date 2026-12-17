import { useEffect } from "react";
import { BrowserRouter } from "react-router-dom";
import { AppRoutes } from "./router";
import { I18nextProvider } from "react-i18next";
import i18n from "./i18n";

const imageFallbacks: Array<[RegExp, string]> = [
  [/rail|railway|철도|전철/, "railway-substation.webp"],
  [/busduct|부스덕트/, "datacenter-busduct.webp"],
  [/server|data.?center|데이터센터/, "datacenter-aisle-light.webp"],
  [/ess|solar|태양광|에너지저장/, "energy-storage-system.webp"],
  [/monitor|dashboard|소프트웨어|안전진단|sdms|dcms/, "power-monitoring-dashboard.webp"],
  [/engineer|technician|worker|작업자|엔지니어|시공|유지보수|점검|a\/s/, "korean-engineer-panel.webp"],
  [/gis|가스절연|sf6|절연개폐/, "outdoor-gis-equipment.webp"],
  [/switchgear|switchboard|distribution|수배전반|배전반|개폐장치/, "switchgear-panels.webp"],
  [/certificate|인증|patent|특허/, "certificates-wall.webp"],
  [/catalog|download|자료실|카탈로그|다운로드/, "product-catalogues.webp"],
  [/research|r&d|연구/, "research-engineers.webp"],
  [/public|government|building|공공|정부|공공기관/, "public-institution.webp"],
  [/port|cargo|export|항만|수출/, "port-cranes.webp"],
  [/factory|manufactur|공장|생산|사업장/, "switchgear-factory.webp"],
  [/office|company|meeting|회사|기업|담당|사무실/, "office-team.webp"],
];

function getLocalImageFallback(image: HTMLImageElement) {
  const description = `${image.alt} ${image.title} ${image.src}`.toLowerCase();
  const match = imageFallbacks.find(([pattern]) => pattern.test(description));
  const file = match?.[1] ?? "switchgear-panels.webp";
  return `${import.meta.env.BASE_URL}images/${file}`;
}

function App() {
  useEffect(() => {
    const handleImageError = (event: Event) => {
      const image = event.target;
      if (!(image instanceof HTMLImageElement) || image.dataset.fallbackApplied) return;

      image.dataset.fallbackApplied = "true";
      image.src = getLocalImageFallback(image);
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
