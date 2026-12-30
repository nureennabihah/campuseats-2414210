import { Outlet } from "react-router";
import Header from "./Header.jsx";
import Footer from "./Footer.jsx";
import ReloadPrompt from "./ReloadPrompt.jsx";
import OfflineBanner from "./OfflineBanner.jsx";

function Layout() {
  return (
    <>
      <Header />
      <OfflineBanner />
      <main className="container">
        <Outlet />
      </main>
      <Footer />
      <ReloadPrompt />
    </>
  );
}

export default Layout;
