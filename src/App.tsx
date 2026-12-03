import { Suspense, lazy, useEffect, useState } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import { AnimatePresence, LayoutGroup, motion } from "framer-motion";
import { BottomNav } from "./components/layout/BottomNav";
import { SiteFooter } from "./components/layout/SiteFooter";
import { SiteHeader } from "./components/layout/SiteHeader";
import { demoMode, readLocal, writeLocal } from "./lib/data";
import Browse from "./pages/Browse";

// The browse page loads immediately; the rest are split into their own chunks.
const Detail = lazy(() => import("./pages/Detail"));
const Post = lazy(() => import("./pages/Post"));
const Collection = lazy(() => import("./pages/Collection"));
const Info = lazy(() => import("./pages/Info"));

export default function App() {
  const location = useLocation();
  const [dark, setDark] = useState(() =>
    readLocal(
      "rb-dark",
      window.matchMedia("(prefers-color-scheme: dark)").matches,
    ),
  );

  useEffect(() => {
    document.documentElement.dataset.theme = dark ? "dark" : "light";
    writeLocal("rb-dark", dark);
  }, [dark]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  return (
    <>
      <SiteHeader dark={dark} onToggleTheme={() => setDark(!dark)} />
      <main>
        <Suspense
          fallback={<div className="page-loading">Making a little room…</div>}
        >
          <LayoutGroup>
            <AnimatePresence initial={false} mode="popLayout">
              <motion.div
                key={location.pathname}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.18 }}
              >
                <Routes location={location}>
                  <Route path="/" element={<Browse />} />
                  <Route path="/l/:id" element={<Detail />} />
                  <Route path="/post" element={<Post />} />
                  <Route path="/edit/:id" element={<Post />} />
                  <Route path="/saved" element={<Collection mode="saved" />} />
                  <Route path="/mine" element={<Collection mode="mine" />} />
                  <Route path="/safety" element={<Info kind="safety" />} />
                  <Route path="/about" element={<Info kind="about" />} />
                  <Route path="*" element={<Info kind="missing" />} />
                </Routes>
              </motion.div>
            </AnimatePresence>
          </LayoutGroup>
        </Suspense>
      </main>
      <SiteFooter />
      {demoMode && (
        <div className="demo-pill">
          <span />
          Demo mode: listings saved on this device only
        </div>
      )}
      <BottomNav />
    </>
  );
}
