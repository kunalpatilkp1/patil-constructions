import { Outlet } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import WhatsappButton from "../components/WhatsappButton";


const MainLayout = () => {
  return (
    <>
      <Navbar />
      <div className="pt-24">
        <Outlet />
        <WhatsappButton />
      </div>
      <Footer />
    </>
  );
};

export default MainLayout;
