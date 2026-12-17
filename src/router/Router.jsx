
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "../pages/Home";
import Experiences from "../pages/Experiences";
import Freelance from "../pages/Freelance";
import NotFound from "../pages/NotFound";
import ScrollToTop from "./ScrollToTop";

function Router() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/experiences" element={<Experiences />} />
        <Route path="/freelance" element={<Freelance />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}

export default Router;
