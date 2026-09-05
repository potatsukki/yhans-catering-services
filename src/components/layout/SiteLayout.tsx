import { Outlet, useLocation } from "react-router-dom";

import { useDocumentMeta } from "../../hooks/useDocumentMeta";
import { Footer } from "./Footer";
import { Header } from "./Header";
import { ScrollToTop } from "./ScrollToTop";
import { SkipLink } from "./SkipLink";
import { MenuDraftProvider } from "../sections/packages/MenuDraft";

export function SiteLayout() {
  const { pathname } = useLocation();
  useDocumentMeta(pathname);

  return (
    <MenuDraftProvider>
      <div className="site-shell min-h-screen bg-cream-50 text-ink-900" data-page={pathname}>
        <SkipLink />
        <Header />
        <ScrollToTop />
        <main className="min-h-[50vh]" id="main-content">
          <Outlet />
        </main>
        <Footer />
      </div>
    </MenuDraftProvider>
  );
}
