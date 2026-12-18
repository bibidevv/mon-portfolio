import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "../pages/Home";
import Experiences from "../pages/Experiences";
import Freelance from "../pages/Freelance";
import Projets from "../pages/Projets";
import NotFound from "../pages/NotFound";
import ProjectPage from "../pages/ProjectPage";
import ScrollToTop from "./ScrollToTop";
import PageTransition from "./PageTransition";
import LangSync from "./LangSync";
import CustomCursor from "../components/customCursor";
import BackToTop from "../components/BackToTop";

/* Les mêmes pages en français (/) et en anglais (/en) */
const pages = [
  { path: "", element: <Home /> },
  { path: "/experiences", element: <Experiences /> },
  { path: "/projets", element: <Projets /> },
  { path: "/freelance", element: <Freelance /> },
  { path: "/experiences/:slug", element: <ProjectPage section="experiences" /> },
  { path: "/projets/:slug", element: <ProjectPage section="projets" /> },
  { path: "/freelance/:slug", element: <ProjectPage section="freelance" /> },
];

function Router() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <LangSync />
      <CustomCursor />
      <BackToTop />
      <PageTransition>
        <Routes>
          {["", "/en"].map((prefix) =>
            pages.map((page) => (
              <Route
                key={`${prefix}${page.path}`}
                path={`${prefix}${page.path}` || "/"}
                element={page.element}
              />
            )),
          )}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </PageTransition>
    </BrowserRouter>
  );
}

export default Router;
