
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "../pages/Home";
import Experiences from "../pages/Experiences";
import Freelance from "../pages/Freelance";
import Projets from "../pages/Projets";
import NotFound from "../pages/NotFound";
import ProjectPage from "../pages/ProjectPage";
import ScrollToTop from "./ScrollToTop";
import PageTransition from "./PageTransition";
import CustomCursor from "../components/customCursor";
import BackToTop from "../components/BackToTop";

function Router() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <CustomCursor />
      <BackToTop />
      <PageTransition>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/experiences" element={<Experiences />} />
          <Route path="/projets" element={<Projets />} />
          <Route path="/freelance" element={<Freelance />} />
          <Route path="/experiences/:slug" element={<ProjectPage section="experiences" />} />
          <Route path="/projets/:slug" element={<ProjectPage section="projets" />} />
          <Route path="/freelance/:slug" element={<ProjectPage section="freelance" />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </PageTransition>
    </BrowserRouter>
  );
}

export default Router;
