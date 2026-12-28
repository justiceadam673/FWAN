import { lazy } from "react";
import {
  createBrowserRouter,
  RouterProvider,
  Route,
  createRoutesFromElements,
} from "react-router-dom";
import { Toaster } from "react-hot-toast";
import { ToastContainer } from "react-toastify";
import RootLayout from "./layouts/RootLayout";
import ErrorPage from "./COMPONENTS/GENERAL-UTILITY/ErrorPage";
import "react-toastify/dist/ReactToastify.css";

import LandingPage from "./COMPONENTS/LANDING-PAGE/pages/LandingPage";
import HeaderFooter from "./layouts/HeaderFooter";
import ProtectedRoute from "./COMPONENTS/AUTH/ProtectedRoute";

const lazyAdmin = (name) => lazy(() => import("./COMPONENTS/ADMIN/pages/AdminPages").then((pages) => ({ default: pages[name] })));

const BuyersSidebarLayout = lazy(() => import("./layouts/BuyersSidebarLayout"));
const BuyersDashboard = lazy(() => import("./COMPONENTS/BUYERS/pages/BuyersDashboard"));
const BuyersCart = lazy(() => import("./COMPONENTS/BUYERS/pages/BuyersCart"));
const BuyersTracking = lazy(() => import("./COMPONENTS/BUYERS/pages/BuyersTracking"));
const BuyersHistory = lazy(() => import("./COMPONENTS/BUYERS/pages/BuyersHistory"));
const BuyersProfile = lazy(() => import("./COMPONENTS/BUYERS/pages/BuyersProfile"));
const Collections = lazy(() => import("./COMPONENTS/LANDING-PAGE/pages/Collections"));
const AboutUs = lazy(() => import("./COMPONENTS/LANDING-PAGE/pages/AboutUs"));
const ContactUs = lazy(() => import("./COMPONENTS/LANDING-PAGE/pages/ContactUs"));
const FarmerSignIn = lazy(() => import("./COMPONENTS/AUTH/pages/FarmerSignIn"));
const FarmerSignUp = lazy(() => import("./COMPONENTS/AUTH/pages/FarmerSignUp"));
const BuyerSignIn = lazy(() => import("./COMPONENTS/AUTH/pages/BuyerSignIn"));
const BuyerSignUp = lazy(() => import("./COMPONENTS/AUTH/pages/BuyerSignUp"));
const AuthRole = lazy(() => import("./COMPONENTS/AUTH/pages/AuthRole"));
const FarmersSidebarLayout = lazy(() => import("./layouts/FarmersSidebarLayout"));
const FarmersDashboard = lazy(() => import("./COMPONENTS/FARMERS/pages/FarmersDashboard"));
const FarmersListings = lazy(() => import("./COMPONENTS/FARMERS/pages/FarmersListings"));
const FarmersVerification = lazy(() => import("./COMPONENTS/FARMERS/pages/FarmersVerification"));
const FarmersOffers = lazy(() => import("./COMPONENTS/FARMERS/pages/FarmersOffers"));
const FarmersHistory = lazy(() => import("./COMPONENTS/FARMERS/pages/FarmersHistory"));
const FarmersTracking = lazy(() => import("./COMPONENTS/FARMERS/pages/FarmersTracking"));
const FarmersProfile = lazy(() => import("./COMPONENTS/FARMERS/pages/FarmersProfile"));
const FarmersDashBoardLayout = lazy(() => import("./layouts/FarmersDashBoardLayout"));
const BuyersDashBoardLayout = lazy(() => import("./layouts/BuyerssDashBoardLayout"));
const BuyersNotificationPage = lazy(() => import("./layouts/BuyersNotificationPage"));
const FarmersNotificationPage = lazy(() => import("./layouts/FarmersNotificationPage"));
const AdminSignIn = lazy(() => import("./COMPONENTS/AUTH/pages/AdminSignIn"));
const AdminLayout = lazy(() => import("./layouts/AdminLayout"));
const AdminListings = lazyAdmin("AdminListings");
const AdminOrders = lazyAdmin("AdminOrders");
const AdminOverview = lazyAdmin("AdminOverview");
const AdminPayments = lazyAdmin("AdminPayments");
const AdminPrices = lazyAdmin("AdminPrices");
const AdminProfile = lazyAdmin("AdminProfile");
const AdminUsers = lazyAdmin("AdminUsers");

const router = createBrowserRouter(
  createRoutesFromElements(
    <Route element={<RootLayout />} errorElement={<ErrorPage />}>
      <Route path='/' element={<LandingPage />} />

      <Route element={<BuyersSidebarLayout />}>
        <Route element={<BuyersDashBoardLayout />}>
          <Route
            path='/buyersnotifications'
            element={<ProtectedRoute allowedRole="buyer"><BuyersNotificationPage /></ProtectedRoute>}
          />

          <Route
            path='/buyersoverview'
            element={
              <ProtectedRoute allowedRole="buyer">
                <BuyersDashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path='/buyerscart'
            element={
              <ProtectedRoute allowedRole="buyer">
                <BuyersCart />
              </ProtectedRoute>
            }
          />
          <Route
            path='/buyershistory'
            element={
              <ProtectedRoute allowedRole="buyer">
                <BuyersHistory />
              </ProtectedRoute>
            }
          />
          <Route
            path='/buyerstracking/:orderId?'
            element={
              <ProtectedRoute allowedRole="buyer">
                <BuyersTracking />
              </ProtectedRoute>
            }
          />
          <Route
            path='/buyersprofile'
            element={
              <ProtectedRoute allowedRole="buyer">
                <BuyersProfile />
              </ProtectedRoute>
            }
          />
        </Route>
      </Route>

      <Route element={<FarmersSidebarLayout />}>
        <Route element={<FarmersDashBoardLayout />}>
          <Route
            path='/farmersnotifications'
            element={<ProtectedRoute allowedRole="farmer"><FarmersNotificationPage /></ProtectedRoute>}
          />

          <Route
            path='/farmersoverview'
            element={
              <ProtectedRoute allowedRole="farmer">
                <FarmersDashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path='/farmerslisting'
            element={
              <ProtectedRoute allowedRole="farmer">
                <FarmersListings />
              </ProtectedRoute>
            }
          />
          <Route
            path='/farmersoffers'
            element={
              <ProtectedRoute allowedRole="farmer">
                <FarmersOffers />
              </ProtectedRoute>
            }
          />
          <Route
            path='/farmershistory'
            element={
              <ProtectedRoute allowedRole="farmer">
                <FarmersHistory />
              </ProtectedRoute>
            }
          />
          <Route
            path='/farmerstracking/:orderId?'
            element={
              <ProtectedRoute allowedRole="farmer">
                <FarmersTracking />
              </ProtectedRoute>
            }
          />
          <Route
            path='/farmersprofile'
            element={
              <ProtectedRoute allowedRole="farmer">
                <FarmersProfile />
              </ProtectedRoute>
            }
          />
        </Route>
      </Route>

      <Route element={<HeaderFooter />}>
        <Route path='/collections' element={<Collections />} />
        <Route path='/aboutus' element={<AboutUs />} />
        <Route path='/contactus' element={<ContactUs />} />
      </Route>

      <Route
        path='/buyersignin'
        element={
          <BuyerSignIn />
        }
      />
      <Route
        path='/buyersignup'
        element={
          <BuyerSignUp />
        }
      />
      <Route
        path='/farmersignin'
        element={
          <FarmerSignIn />
        }
      />
      <Route
        path='/farmersignup'
        element={
          <FarmerSignUp />
        }
      />

      <Route path='/adminsignin' element={<AdminSignIn />} />
      <Route element={<ProtectedRoute allowedRole="admin"><AdminLayout /></ProtectedRoute>}>
        <Route path='/adminoverview' element={<AdminOverview />} />
        <Route path='/adminusers' element={<AdminUsers />} />
        <Route path='/adminlistings' element={<AdminListings />} />
        <Route path='/adminorders' element={<AdminOrders />} />
        <Route path='/adminpayments' element={<AdminPayments />} />
        <Route path='/adminprices' element={<AdminPrices />} />
        <Route path='/adminprofile' element={<AdminProfile />} />
      </Route>

      <Route path='/role' element={<AuthRole />} />
      <Route path='/farmerverification' element={<FarmersVerification />} />
      <Route path='*' element={<ErrorPage />} />
    </Route>
  )
);

function App() {
  return (
    <>
      <RouterProvider router={router} />
      <ToastContainer position='top-right' autoClose={3000} />
      <Toaster position='top-right' />
    </>
  );
}

export default App;
