import { useEffect } from "react";
import { HashRouter, Navigate, Route, Routes, useLocation } from "react-router-dom";
import Nav from "./components/Nav";
import SiteFooter from "./components/SiteFooter";
import Home from "./pages/Home";
import Episodes from "./pages/Episodes";
import Films from "./pages/Films";
import Breakdowns from "./pages/Breakdowns";
import BreakdownPost from "./pages/BreakdownPost";
import About from "./pages/About";
import FaultyTolerance from "./pages/FaultyTolerance";
import FirstRoad from "./pages/FirstRoad";
import Halo from "./pages/Halo";
import Shop from "./pages/Shop";
import Hire from "./pages/Hire";
import NotFound from "./pages/NotFound";

function Site() {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  return (
    <>
      <a className="skip-link" href="#main" onClick={(event) => {
        event.preventDefault();
        document.getElementById("main")?.focus();
      }}>Skip to content</a>
      <Nav />
      <main id="main" tabIndex={-1}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/episodes" element={<Episodes />} />
          <Route path="/films" element={<Films />} />
          <Route path="/breakdowns" element={<Breakdowns />} />
          <Route path="/breakdowns/:slug" element={<BreakdownPost />} />
          <Route path="/first-road" element={<FirstRoad />} />
          <Route path="/halo" element={<Halo />} />
          <Route path="/halo/packs" element={<Halo view="packs" />} />
          <Route path="/halo/binder" element={<Halo view="binder" />} />
          <Route path="/halo/deck" element={<Halo view="deck" />} />
          <Route path="/halo/bazaar" element={<Halo view="bazaar" />} />
          <Route path="/shop" element={<Shop />} />
          <Route path="/hire" element={<Hire />} />
          <Route path="/about" element={<About />} />
          <Route path="/faulty-tolerance" element={<FaultyTolerance />} />
          <Route path="/faulty-tolerance/how" element={<FaultyTolerance view="how" />} />
          <Route path="/faulty-tolerance/workshop" element={<FaultyTolerance view="workshop" />} />
          <Route path="/faulty-tolerance/breakdowns" element={<FaultyTolerance view="breakdowns" />} />
          <Route path="/faulty-tolerance/breakdowns/:slug" element={<FaultyTolerance view="article" />} />
          <Route path="/work" element={<Navigate to="/" replace />} />
          <Route path="/lab" element={<Navigate to="/" replace />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      {!pathname.startsWith("/faulty-tolerance") && pathname !== "/first-road" && <SiteFooter />}
    </>
  );
}

export default function App() {
  return <HashRouter><Site /></HashRouter>;
}
