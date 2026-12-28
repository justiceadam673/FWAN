import { Outlet } from "react-router-dom";
import NavBar from "../COMPONENTS/LANDING-PAGE/components/NavBer";
import Footer from "../COMPONENTS/LANDING-PAGE/components/Footer";

const HeaderFooter = () => {
  return (
    <div className='flex flex-col min-h-screen'>
      <NavBar />

      <main className='flex-grow mt-[64px] lg:mt-[112px]'>
        <Outlet />
      </main>

      <Footer />
    </div>
  );
};

export default HeaderFooter;
