import type { RouteObject } from "react-router-dom";
import { Navigate } from "react-router-dom";
import NotFound from "../pages/NotFound";
import Home from "../pages/home/page";
import About from "../pages/about/page";
import AboutGreeting from "../pages/about/greeting/page";
import AboutHistory from "../pages/about/history/page";
import AboutCertifications from "../pages/about/certifications/page";
import AboutClients from "../pages/about/clients/page";
import AboutBenefits from "../pages/about/benefits/page";
import AboutLocation from "../pages/about/location/page";
import Business from "../pages/business/page";
import BusinessDetail from "../pages/business/detail/page";
import BusinessProduct from "../pages/business/product/page";
import EsgPage from "../pages/esg/page";
import EsgPolicy from "../pages/esg/policy/page";
import EsgGreen from "../pages/esg/green/page";
import Rnd from "../pages/rnd/page";
import RndLab from "../pages/rnd/lab/page";
import RndHistory from "../pages/rnd/history/page";
import RndPatents from "../pages/rnd/patents/page";
import SupportPage from "../pages/support/page";
import SupportContact from "../pages/support/contact/page";
import SupportDownloads from "../pages/support/downloads/page";
import SupportAs from "../pages/support/as/page";
import SupportDepartments from "../pages/support/departments/page";
import Pr from "../pages/pr/page";
import PrCases from "../pages/pr/cases/page";
import SupportPublic from "../pages/support/public/page";
import SupportTech from "../pages/support/tech/page";
import PrNotice from "../pages/pr/notice/page";
import PrPress from "../pages/pr/press/page";
import PrVideo from "../pages/pr/video/page";
import AboutFactory from "../pages/about/factory/page";
import BusinessConstruction from "../pages/business/construction/page";

const routes: RouteObject[] = [
  {
    path: "/",
    element: <Home />,
  },
  {
    path: "/about",
    element: <About />,
  },
  {
    path: "/about/greeting",
    element: <AboutGreeting />,
  },
  {
    path: "/about/history",
    element: <AboutHistory />,
  },
  {
    path: "/about/certifications",
    element: <AboutCertifications />,
  },
  {
    path: "/certifications",
    element: <Navigate to="/about/certifications" replace />,
  },
  {
    path: "/about/clients",
    element: <AboutClients />,
  },
  {
    path: "/about/benefits",
    element: <AboutBenefits />,
  },
  {
    path: "/about/location",
    element: <AboutLocation />,
  },
  {
    path: "/about/factory",
    element: <AboutFactory />,
  },
  {
    path: "/business",
    element: <Business />,
  },
  {
    path: "/business/construction",
    element: <BusinessConstruction />,
  },
  {
    path: "/business/:slug",
    element: <BusinessDetail />,
  },
  {
    path: "/business/:slug/:product",
    element: <BusinessProduct />,
  },
  {
    path: "/esg",
    element: <EsgPage />,
  },
  {
    path: "/esg/policy",
    element: <EsgPolicy />,
  },
  {
    path: "/esg/green",
    element: <EsgGreen />,
  },
  {
    path: "/esg/performance",
    element: <Navigate to="/esg" replace />,
  },
  {
    path: "/rnd",
    element: <Rnd />,
  },
  {
    path: "/rnd/lab",
    element: <RndLab />,
  },
  {
    path: "/rnd/history",
    element: <RndHistory />,
  },
  {
    path: "/rnd/focus",
    element: <Navigate to="/rnd/history" replace />,
  },
  {
    path: "/rnd/patents",
    element: <RndPatents />,
  },
  {
    path: "/support",
    element: <SupportPage />,
  },
  {
    path: "/support/contact",
    element: <SupportContact />,
  },
  {
    path: "/support/downloads",
    element: <SupportDownloads />,
  },
  {
    path: "/support/as",
    element: <SupportAs />,
  },
  {
    path: "/support/faq",
    element: <Navigate to="/support/contact" replace />,
  },
  {
    path: "/support/departments",
    element: <SupportDepartments />,
  },
  {
    path: "/pr",
    element: <Pr />,
  },
  {
    path: "/pr/cases",
    element: <PrCases />,
  },
  {
    path: "/support/public",
    element: <SupportPublic />,
  },
  {
    path: "/support/tech",
    element: <SupportTech />,
  },
  {
    path: "/pr/public",
    element: <Navigate to="/support/public" replace />,
  },
  {
    path: "/pr/notice",
    element: <PrNotice />,
  },
  {
    path: "/pr/press",
    element: <PrPress />,
  },
  {
    path: "/pr/video",
    element: <PrVideo />,
  },
  {
    path: "/pr/blog",
    element: <Navigate to="/pr" replace />,
  },
  {
    path: "/pr/news",
    element: <Navigate to="/pr/notice" replace />,
  },
  {
    path: "/booklet",
    element: <Navigate to="/" replace />,
  },
  {
    path: "*",
    element: <NotFound />,
  },
];

export default routes;