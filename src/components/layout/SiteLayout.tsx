import { Outlet, useLocation, useNavigation } from "react-router-dom";

import { PagePlaceholder } from "../../pages/RouteStates";
import { useDocumentMeta } from "../../hooks/useDocumentMeta";
import { Footer } from "./Footer";
import { Header } from "./Header";
import { ScrollToTop } from "./ScrollToTop";
import { SkipLink } from "./SkipLink";
import { MenuDraftProvider } from "../sections/packages/MenuDraft";

export function SiteLayout() {
  const { pathname } = useLocation();
  const navigation = useNavigation();
  const pending = navigation.location?.pathname;
  useDocumentMeta(pathname);

  return (
    <MenuDraftProvider>
      <div className="site-shell min-h-screen bg-cream-50 text-ink-900" data-page={pathname}>
        <SkipLink />
        <Header />
        <ScrollToTop />
        <main className="min-h-[50vh]" id="main-content">
          <Outlet />
          {pending && pending !== pathname && (
            <div className="pending-shell"><PagePlaceholder pathname={pending} /></div>
          )}
        </main>
        <Footer />
      </div>
    </MenuDraftProvider>
  );
}
