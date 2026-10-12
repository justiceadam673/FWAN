import {
  createBrowserRouter,
  RouterProvider,
  Route,
  createRoutesFromElements,
} from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "leaflet/dist/leaflet.css";

import BuyersSidebarLayout from "./layouts/BuyersSidebarLayout";
import LandingPage from "./COMPONENTS/LANDING-PAGE/pages/LandingPage";
import BuyersDashboard from "./COMPONENTS/BUYERS/pages/BuyersDashboard";
import BuyersCart from "./COMPONENTS/BUYERS/pages/BuyersCart";
import BuyersTracking from "./COMPONENTS/BUYERS/pages/BuyersTracking";
import BuyersHistory from "./COMPONENTS/BUYERS/pages/BuyersHistory";
import BuyersProfile from "./COMPONENTS/BUYERS/pages/BuyersProfile";
import HeaderFooter from "./layouts/HeaderFooter";
import Collections from "./COMPONENTS/LANDING-PAGE/pages/Collections";
import AboutUs from "./COMPONENTS/LANDING-PAGE/pages/AboutUs";
import ContactUs from "./COMPONENTS/LANDING-PAGE/pages/ContactUs";
import FarmerSignIn from "./COMPONENTS/AUTH/pages/FarmerSignIn";
import FarmerSignUp from "./COMPONENTS/AUTH/pages/FarmerSignUp";
import BuyerSignIn from "./COMPONENTS/AUTH/pages/BuyerSignIn";
import BuyerSignUp from "./COMPONENTS/AUTH/pages/BuyerSignUp";
import AuthRole from "./COMPONENTS/AUTH/pages/AuthRole";
import FarmersSidebarLayout from "./layouts/FarmersSidebarLayout";
import FarmersDashboard from "./COMPONENTS/FARMERS/pages/FarmersDashboard";
import FarmersListings from "./COMPONENTS/FARMERS/pages/FarmersListings";
// import DashBoardLayout from "./layouts/DashBoardLayout";
import FarmersVerification from "./COMPONENTS/FARMERS/pages/FarmersVerification";
import ProtectedRoute from "./COMPONENTS/AUTH/ProtectedRoute";
import FarmersOffers from "./COMPONENTS/FARMERS/pages/FarmersOffers";
import FarmersHistory from "./COMPONENTS/FARMERS/pages/FarmersHistory";
import FarmersTracking from "./COMPONENTS/FARMERS/pages/FarmersTracking";
import FarmersProfile from "./COMPONENTS/FARMERS/pages/FarmersProfile";
// import AuthRedirect from "./COMPONENTS/AUTH/AuthRedirect";
import NotificationPage from "./layouts/FarmersNotificationPage";
import FarmersDashBoardLayout from "./layouts/FarmersDashBoardLayout";
import BuyersDashBoardLayout from "./layouts/BuyerssDashBoardLayout";
import BuyersNotificationPage from "./layouts/BuyersNotificationPage";
import FarmersNotificationPage from "./layouts/FarmersNotificationPage";
import AdminSignIn from "./COMPONENTS/AUTH/pages/AdminSignIn";
import AdminLayout from "./layouts/AdminLayout";
import {
  AdminListings,
  AdminOrders,
  AdminOverview,
  AdminPayments,
  AdminPrices,
  AdminProfile,
  AdminUsers,
} from "./COMPONENTS/ADMIN/pages/AdminPages";

const router = createBrowserRouter(
  createRoutesFromElements(
    <>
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
          // <AuthRedirect>
          // </AuthRedirect>
        }
      />
      <Route
        path='/buyersignup'
        element={
          <BuyerSignUp />
          // <AuthRedirect>
          // </AuthRedirect>
        }
      />
      <Route
        path='/farmersignin'
        element={
          <FarmerSignIn />
          // <AuthRedirect>
          // </AuthRedirect>
        }
      />
      <Route
        path='/farmersignup'
        element={
          <FarmerSignUp />
          // <AuthRedirect>
          // </AuthRedirect>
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
    </>
  )
);

function App() {
  return (
    <>
      <RouterProvider router={router} />
      <ToastContainer position='top-right' autoClose={3000} />
    </>
  );
}

export default App;
