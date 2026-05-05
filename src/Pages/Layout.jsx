// Layout.js
import { Outlet } from "react-router-dom";
import Header from "../components/Header/Header";
import Footer from "../components/Footer/Footer";

const Layout = () => {
  return (
    <>
      <Header />
      <main className="pt-2">
        <Outlet />
      </main>
      <Footer />
    </>
  );
};

export default Layout;
