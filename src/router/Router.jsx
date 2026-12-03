
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "../pages/Home";
import Experiences from "../pages/Experiences";
import Freelance from "../pages/Freelance";

function Router() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/experiences" element={<Experiences />} />
        <Route path="/freelance" element={<Freelance />} />
      </Routes>
    </BrowserRouter>
  );
}

export default Router;
