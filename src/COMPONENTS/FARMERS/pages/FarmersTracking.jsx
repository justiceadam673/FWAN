import "leaflet/dist/leaflet.css";
import React, { useEffect, useRef, useState } from "react";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import { useParams } from "react-router-dom";
import { api, subscribeLiveData } from "../../../services/dataService";
import { getBackendState, subscribe as subscribeBackend } from "../../../services/backendManager";
import "leaflet/dist/leaflet.css";
import { destinationIcon, startIcon, vehicleIcon } from "../../../services/mapIcons";
import { Icon } from "@iconify/react";
import { motion, AnimatePresence } from "framer-motion";

const FarmersTracking = () => {
  const { orderId } = useParams();
  const [vehicleLocation, setVehicleLocation] = useState(null);
  const [products, setProducts] = useState([]);
  const [trip, setTrip] = useState(null);
  const [error, setError] = useState(null);
  const [activeProvider, setActiveProvider] = useState(getBackendState().activeProvider);
  const [sharingLocation, setSharingLocation] = useState(false);
  const watchId = useRef(null);

  useEffect(() => subscribeBackend((state) => setActiveProvider(state.activeProvider)), []);

  const origin = {
    name: trip?.origin?.name || trip?.origin || "Fwan Pickup Facility",
    lat: trip?.origin?.lat ?? 9.8965,
    lng: trip?.origin?.lng ?? 8.8583,
  };

  const destination = {
    name: trip?.destination?.name || trip?.destination || "Tudun Wada street",
    lat: trip?.destination?.lat ?? 9.93,
    lng: trip?.destination?.lng ?? 8.87,
  };

  useEffect(() => {
    return subscribeLiveData({ area: "tracking", onChange: (data, requestError) => {
      if (requestError) {
        setError(requestError.message);
        return;
      }
      const selectedTrip = Array.isArray(data)
        ? data.find((item) => item.orderId === orderId || item.id === orderId) || data[0]
        : data;
      setTrip(selectedTrip || null);
      setVehicleLocation(selectedTrip?.position || selectedTrip?.currentLocation || selectedTrip?.location || null);
      setProducts(selectedTrip?.items || selectedTrip?.products || (selectedTrip?.product ? [selectedTrip] : []));
      setError(null);
    } });
  }, [orderId]);

  useEffect(() => () => {
    if (watchId.current !== null) navigator.geolocation.clearWatch(watchId.current);
  }, []);

  const startDemoDelivery = async () => {
    try {
      await api.tracking.startDemo(orderId || trip.orderId || trip.id);
    } catch (requestError) {
      setError(requestError.message);
    }
  };

  const toggleLiveLocation = () => {
    if (sharingLocation) {
      navigator.geolocation.clearWatch(watchId.current);
      watchId.current = null;
      setSharingLocation(false);
      return;
    }
    if (!navigator.geolocation || !trip) {
      setError("Live location requires a dispatched order and device location access.");
      return;
    }
    watchId.current = navigator.geolocation.watchPosition(
      ({ coords }) => api.tracking.sendLocation(orderId || trip.orderId || trip.id, coords.latitude, coords.longitude).catch(setError),
      (locationError) => setError(locationError.message),
      { enableHighAccuracy: true, maximumAge: 5000 },
    );
    setSharingLocation(true);
  };

  // Haversine distance calculator (in km)
  const calculateDistance = (lat1, lng1, lat2, lng2) => {
    const toRad = (value) => (value * Math.PI) / 180;
    const R = 6371;

    const dLat = toRad(lat2 - lat1);
    const dLng = toRad(lng2 - lng1);
    const a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(toRad(lat1)) *
        Math.cos(toRad(lat2)) *
        Math.sin(dLng / 2) *
        Math.sin(dLng / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

    return R * c;
  };

  // Route Calculations
  const totalDistance = calculateDistance(
    origin.lat,
    origin.lng,
    destination.lat,
    destination.lng
  );

  const distanceCovered = vehicleLocation
    ? calculateDistance(
        origin.lat,
        origin.lng,
        vehicleLocation.lat,
        vehicleLocation.lng
      )
    : 0;

  const progressPercent = trip?.progress != null
    ? Math.min(Math.max(Number(trip.progress) * 100, 0), 100)
    : vehicleLocation
    ? Math.min(
        Math.max((distanceCovered / totalDistance) * 100, 0),
        100
      )
    : 0;

  // Stagger animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 15 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.4, ease: [0.16, 1, 0.3, 1] },
    },
  };

  return (
    <motion.main
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="w-full max-w-7xl mx-auto space-y-6"
    >
      {/* Header Banner */}
      <motion.div
        variants={itemVariants}
        className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-3xl border border-gray-100 shadow-sm"
      >
        <div>
          <h1 className="text-[28px] leading-tight font-bold md:text-4xl">Your deliveries</h1>
          <p className="mt-1 text-base text-gray-600">
            See where each order is on its way to the buyer.
          </p>
          {error && <p role="alert" className="mt-2 text-sm text-red-700">{error}</p>}
        </div>

        <div className={`${trip ? "flex" : "hidden"} items-center gap-2 self-start sm:self-auto bg-white px-4 py-2.5 rounded-2xl border border-gray-100`}>
          <Icon icon="lucide:truck" className="text-brand" width={20} height={20} />
          <span className="text-xs font-bold text-gray-800">
            {trip?.status || (progressPercent >= 100 ? "Delivered" : trip ? "In Transit" : "Waiting for dispatch")}
          </span>
          <span className="rounded-full bg-white px-2.5 py-1 text-xs font-semibold text-gray-600">
            {trip?.source === "gps" ? "Live GPS" : trip?.source === "simulated" ? "Demo route" : "Waiting for dispatch"}
          </span>
        </div>
      </motion.div>

      {trip && activeProvider.startsWith("express") && (
        <div className="flex flex-wrap gap-3">
          <button type="button" onClick={startDemoDelivery} disabled={!trip} className="rounded-lg bg-brand px-4 py-2 text-sm font-semibold text-white disabled:opacity-50">
            Start demo delivery
          </button>
          <button type="button" onClick={toggleLiveLocation} disabled={!trip} className="rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm font-semibold text-gray-700 disabled:opacity-50">
            {sharingLocation ? "Stop sharing location" : "Share my live location"}
          </button>
        </div>
      )}

      {!trip && (
        <div className="rounded-3xl border border-gray-200 bg-white px-6 py-16 text-center">
          <Icon icon="lucide:truck" width={44} height={44} className="mx-auto text-brand" />
          <p className="mt-4 text-lg font-semibold">Nothing is on the road yet</p>
          <p className="mt-1 text-gray-600">Paid orders show here once they’re sent out.</p>
        </div>
      )}

      {trip && (
      <>
      {/* Map & Live Progress Card */}
      <motion.div
        variants={itemVariants}
        className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm space-y-6"
      >
        <div className="flex justify-between items-center">
          <h2 className="text-base font-bold text-gray-900 flex items-center gap-2">
            <Icon icon="lucide:map-pin" className="text-brand" width={20} height={20} />
            <span>Route</span>
          </h2>
          <span className="text-xs font-semibold text-gray-500">
            {progressPercent.toFixed(0)}% of the way
          </span>
        </div>

        {/* Leaflet Map Container */}
        <div className="h-[320px] w-full rounded-2xl overflow-hidden border border-gray-100 isolate">
          <MapContainer
            center={[origin.lat, origin.lng]}
            zoom={13}
            style={{ height: "100%", width: "100%" }}
            scrollWheelZoom={false}
          >
            <TileLayer
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
            />
            
            {/* Origin Marker */}
            <Marker position={[origin.lat, origin.lng]} icon={startIcon}>
              <Popup>
                <div className=" text-xs font-semibold">
                  Start: {origin.name}
                </div>
              </Popup>
            </Marker>

            {/* Destination Marker */}
            <Marker position={[destination.lat, destination.lng]} icon={destinationIcon}>
              <Popup>
                <div className=" text-xs font-semibold">
                  Buyer Destination: {destination.name}
                </div>
              </Popup>
            </Marker>

            {/* Live Vehicle Marker */}
            {vehicleLocation && (
              <Marker
                position={[vehicleLocation.lat, vehicleLocation.lng]}
                icon={vehicleIcon}
              >
                <Popup>
                  <div className=" text-xs font-bold text-brand">
                    The delivery is here
                  </div>
                </Popup>
              </Marker>
            )}
          </MapContainer>
        </div>

        {/* Origin to Destination Bar */}
        <div className="space-y-3 pt-2">
          <div className="flex justify-between text-xs font-semibold text-gray-700">
            <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-500" />
              <span>{origin.name}</span>
            </div>
            <div className="flex items-center gap-1.5 text-right">
              <span>{destination.name}</span>
              <span className="w-2 h-2 rounded-full bg-orange-700" />
            </div>
          </div>

          {/* Animated Progress Track */}
          <div className="relative w-full h-3 bg-slate-100 rounded-full overflow-visible">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${progressPercent}%` }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="h-full bg-brand rounded-full"
            />
            <motion.div
              initial={{ left: 0 }}
              animate={{ left: `calc(${progressPercent}% - 14px)` }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="absolute -top-3 z-10 bg-white p-1 rounded-full shadow-md border border-gray-100"
            >
              <Icon icon="lucide:truck" width={18} height={18} className="text-brand-dark" />
            </motion.div>
          </div>
        </div>
      </motion.div>

      {/* Products In Transit Section */}
      <motion.div
        variants={itemVariants}
        className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm space-y-4"
      >
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-base font-bold text-gray-900">
              On this delivery
            </h3>
          </div>
          <span className="text-xs font-semibold text-brand bg-brand/10 px-3 py-1 rounded-full">
            {products.length} {products.length === 1 ? "item" : "items"}
          </span>
        </div>

        {/* Desktop Table View */}
        <div className="hidden md:block overflow-x-auto rounded-2xl border border-gray-100">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 text-gray-500 font-semibold text-xs border-b border-gray-100">
              <tr>
                <th className="p-4 pl-6">Order ID</th>
                <th className="p-4">Product</th>
                <th className="p-4">Grower</th>
                <th className="p-4">Quantity</th>
                <th className="p-4">Total Value</th>
                <th className="p-4 pr-6">Dispatch Date</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {products.map((prod, idx) => (
                <tr key={idx} className="hover:bg-slate-50 transition-colors">
                  <td className="p-4 pl-6 font-bold text-xs text-brand">
                    {prod.orderId || "—"}
                  </td>
                  <td className="p-4 font-bold text-gray-900">{prod.product}</td>
                  <td className="p-4 text-xs font-medium text-gray-600">
                    {(prod.farmer || "Local Farm").split("@")[0]}
                  </td>
                  <td className="p-4 text-xs font-semibold text-gray-700">
                    {prod.quantity} {prod.unit || ""}
                  </td>
                  <td className="p-4 text-sm font-bold text-brand">
                    ₦{parseFloat(prod.totalPrice || 0).toLocaleString("en-NG")}
                  </td>
                  <td className="p-4 pr-6 text-xs text-gray-500">
                    {prod.date || "—"}
                  </td>
                </tr>
              ))}
              {products.length === 0 && (
                <tr>
                  <td colSpan="6" className="p-8 text-center text-gray-400 text-xs font-medium">
                    No active produce batches currently in transit for this route.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Mobile Cards View */}
        <div className="md:hidden space-y-3">
          <AnimatePresence>
            {products.map((prod, idx) => (
              <motion.div
                key={idx}
                
                className="bg-slate-50 p-4 rounded-2xl border border-gray-100 space-y-2 text-xs"
              >
                <div className="flex justify-between items-start">
                  <h4 className="font-bold text-gray-900 text-sm">{prod.product}</h4>
                  <span className="bg-brand/10 text-brand font-bold px-2 py-0.5 rounded-full text-xs">
                    {prod.orderId || "—"}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-2 pt-2 text-gray-600">
                  <div>
                    <span>Farmer:</span>
                    <p className="font-semibold text-gray-800">{(prod.farmer || "Farm").split("@")[0]}</p>
                  </div>
                  <div>
                    <span>Quantity:</span>
                    <p className="font-semibold text-gray-800">{prod.quantity} {prod.unit || ""}</p>
                  </div>
                  <div>
                    <span>Total Value:</span>
                    <p className="font-bold text-brand">
                      ₦{parseFloat(prod.totalPrice || 0).toLocaleString("en-NG")}
                    </p>
                  </div>
                  <div>
                    <span>Dispatch Date:</span>
                    <p className="font-medium text-gray-700">{prod.date || "—"}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </motion.div>
      </>
      )}
    </motion.main>
  );
};

export default FarmersTracking;