import { Suspense, useEffect } from "react";
import { Outlet, ScrollRestoration, useLocation } from "react-router-dom";
import PageLoader from "../COMPONENTS/GENERAL-UTILITY/PageLoader";

const titles = {
  "/collections": "Fresh produce",
  "/aboutus": "About us",
  "/contactus": "Contact us",
  "/role": "Join Fwan",
  "/buyersignin": "Buyer sign in",
  "/buyersignup": "Join as a buyer",
  "/farmersignin": "Farmer sign in",
  "/farmersignup": "Join as a farmer",
  "/farmerverification": "Farmer verification",
  "/adminsignin": "Administrator sign in",
};

const RootLayout = () => {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    document.title = titles[pathname] ? `${titles[pathname]} | Fwan` : "Fwan | The marketplace for farmers and buyers";
  }, [pathname]);

  useEffect(() => {
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView();
  }, [pathname, hash]);

  return (
    <>
      <Suspense fallback={<PageLoader />}>
        <Outlet />
      </Suspense>
      <ScrollRestoration />
    </>
  );
};

export default RootLayout;
