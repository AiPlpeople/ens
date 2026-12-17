import type { RouteObject } from "react-router-dom";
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
import EsgPage from "../pages/esg/page";
import EsgPolicy from "../pages/esg/policy/page";
import EsgGreen from "../pages/esg/green/page";
import EsgPerformance from "../pages/esg/performance/page";
import Rnd from "../pages/rnd/page";
import RndLab from "../pages/rnd/lab/page";
import RndFocus from "../pages/rnd/focus/page";
import RndPatents from "../pages/rnd/patents/page";
import SupportPage from "../pages/support/page";
import SupportContact from "../pages/support/contact/page";
import SupportDownloads from "../pages/support/downloads/page";
import SupportAs from "../pages/support/as/page";
import SupportFaq from "../pages/support/faq/page";
import SupportDepartments from "../pages/support/departments/page";
import Pr from "../pages/pr/page";
import PrCases from "../pages/pr/cases/page";
import PrPublic from "../pages/pr/public/page";
import PrNews from "../pages/pr/news/page";
import BookletPage from "../pages/booklet/page";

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
    path: "/business",
    element: <Business />,
  },
  {
    path: "/business/:slug",
    element: <BusinessDetail />,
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
    element: <EsgPerformance />,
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
    path: "/rnd/focus",
    element: <RndFocus />,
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
    element: <SupportFaq />,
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
    path: "/pr/public",
    element: <PrPublic />,
  },
  {
    path: "/pr/news",
    element: <PrNews />,
  },
  {
    path: "/booklet",
    element: <BookletPage />,
  },
  {
    path: "*",
    element: <NotFound />,
  },
];

export default routes;