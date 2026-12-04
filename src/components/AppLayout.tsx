import { Outlet, ScrollRestoration } from "react-router";
import Nav from "./Nav";
import Footer from "./Footer";

function AppLayout() {
  return (
    <div
      data-theme="rise"
      className="w-full min-h-screen grid grid-rows-[auto_1fr_auto] bg-(--key-bgColor) text-(--key-text) font-dmsans"
    >
      <Nav />
      <main>
        <Outlet />
      </main>
      <ScrollRestoration />
      <Footer />
    </div>
  );
}

export default AppLayout;
