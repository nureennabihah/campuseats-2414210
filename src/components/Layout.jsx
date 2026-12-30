import { Outlet } from "react-router";
import Header from "./Header.jsx";
import Footer from "./Footer.jsx";
import ReloadPrompt from "./ReloadPrompt.jsx";

function Layout() {
  return (
    <>
      <Header />
      <main className="container">
        <Outlet />
      </main>
      <Footer />
      <ReloadPrompt />
    </>
  );
}

export default Layout;
