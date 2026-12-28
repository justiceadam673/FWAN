import { Outlet, useLocation } from "react-router-dom";
import NavBar from "../COMPONENTS/LANDING-PAGE/components/NavBer";
import Footer from "../COMPONENTS/LANDING-PAGE/components/Footer";

const HeaderFooter = () => {
  const { pathname } = useLocation();
  return (
    <div className='flex flex-col min-h-screen'>
      <NavBar />

      <main className='flex-grow'>
        <div key={pathname} className='animate-page'><Outlet /></div>
      </main>

      <Footer />
    </div>
  );
};

export default HeaderFooter;
