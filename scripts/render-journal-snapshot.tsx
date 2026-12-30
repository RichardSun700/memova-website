import { renderToStaticMarkup } from "react-dom/server";
import { AuthProvider } from "../client/src/contexts/AuthContext";
import About from "../client/src/pages/About";
import Journal from "../client/src/pages/Journal";
import JournalArticle from "../client/src/pages/JournalArticle";
import WatchSiteHeader from "../shared/site/WatchSiteHeader";

// Build the first paint from the same components that take over in the browser.
// This runs in Node, so no user's stored session or account data can enter HTML.
export function renderPageSnapshot(pathname: string) {
  if (pathname === "/about") {
    return renderToStaticMarkup(
      <AuthProvider>
        <About />
      </AuthProvider>
    );
  }
  if (pathname !== "/journal" && !pathname.startsWith("/journal/")) {
    return undefined;
  }
  return renderToStaticMarkup(
    <AuthProvider>
      {pathname === "/journal" ? (
        <Journal />
      ) : (
        <JournalArticle slug={pathname.slice("/journal/".length)} />
      )}
    </AuthProvider>
  );
}

// The production first paint uses the same navigation as both React entries.
export function renderSiteHeaderSnapshot(pathname: string) {
  const current = pathname === "/about" ? "about"
    : pathname.startsWith("/journal") ? "journal"
    : pathname.startsWith("/mcp") ? "mcp" : undefined;
  return renderToStaticMarkup(<WatchSiteHeader current={current} />);
}
