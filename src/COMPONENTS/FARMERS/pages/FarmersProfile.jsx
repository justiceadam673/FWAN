import React, { useState, useEffect, useRef } from "react";
import { Icon } from "@iconify/react";
import { useAuth } from "../../../context/HybridAuthContext";
import { api } from "../../../services/dataService";
import toast, { Toaster } from "react-hot-toast";
import { motion, AnimatePresence } from "framer-motion";

const FarmersProfile = () => {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    address: "",
    photoURL: "",
  });

  const [editState, setEditState] = useState({});
  const [hasChanges, setHasChanges] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [previewImage, setPreviewImage] = useState("");
  const [showImageOptions, setShowImageOptions] = useState(false);
  const [showCamera, setShowCamera] = useState(false);
  const [stream, setStream] = useState(null);

  const fileInputRef = useRef(null);
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const { currentUser, refresh } = useAuth();

  const getInitialsAvatar = () => {
    const initials = `${formData.firstName.charAt(0)}${formData.lastName.charAt(0)}`;
    return `https://ui-avatars.com/api/?name=${initials || "F"}&background=3D8236&color=fff&size=400&bold=true`;
  };

  // Fetch user profile data
  useEffect(() => {
    const fetchUserData = async () => {
      if (!currentUser) return;

      try {
        const data = await api.auth.me();
        if (data) {
          const photoURL = data.photoURL || currentUser.photoURL || "";
          const fullName = data.name || currentUser.displayName || "";
          const [firstName, ...rest] = fullName.split(" ");
          const lastName = rest.join(" ");

          const userInfo = {
            firstName: data.firstName || firstName || "",
            lastName: data.lastName || lastName || "",
            email: data.email || currentUser.email || "",
            phone: data.phone || "",
            address: data.address || "",
            photoURL: photoURL,
          };

          setFormData(userInfo);
          setPreviewImage(photoURL || getInitialsAvatar());
        }
      } catch (error) {
        console.error("Error fetching farmer user data:", error);
        toast.error("Error loading profile data");
      }
    };

    fetchUserData();
  }, [currentUser?.uid]);

  // Cleanup camera stream
  useEffect(() => {
    return () => {
      if (stream) stream.getTracks().forEach((track) => track.stop());
    };
  }, [stream]);

  const handleEditToggle = (field) => {
    setEditState((prev) => ({
      ...prev,
      [field]: !prev[field],
    }));
    setHasChanges(true);
  };

  const handleInputChange = ({ target: { name, value } }) => {
    setFormData((prev) => ({ ...prev, [name]: value }));
    setHasChanges(true);
  };

  const startCamera = async () => {
    try {
      const mediaStream = await navigator.mediaDevices.getUserMedia({
        video: true,
      });
      setStream(mediaStream);
      if (videoRef.current) videoRef.current.srcObject = mediaStream;
      setShowCamera(true);
    } catch (err) {
      toast.error("Camera access failed. Please check device permissions.");
      console.error(err);
    }
  };

  const stopCamera = () => {
    if (stream) {
      stream.getTracks().forEach((track) => track.stop());
      setStream(null);
    }
    setShowCamera(false);
  };

  const uploadToImgBB = async (blob, retries = 2) => {
    const dataUrl = await new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result);
      reader.onerror = reject;
      reader.readAsDataURL(blob);
    });
    return api.uploads.image(dataUrl);
  };

  const capturePhoto = async () => {
    const video = videoRef.current;
    const canvas = canvasRef.current;

    if (video && canvas) {
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      const ctx = canvas.getContext("2d");
      ctx.drawImage(video, 0, 0, canvas.width, canvas.height);

      canvas.toBlob(
        async (blob) => {
          if (!blob) {
            toast.error("Failed to capture photo");
            return;
          }

          setIsUploading(true);

          try {
            const imageUrl = URL.createObjectURL(blob);
            setPreviewImage(imageUrl);

            const imgBBUrl = await uploadToImgBB(blob);
            setFormData((prev) => ({ ...prev, photoURL: imgBBUrl }));
            setHasChanges(true);
            toast.success("Profile photo updated!");
          } catch (error) {
            console.error("Photo upload failed:", error);
            toast.error(error.message);
          } finally {
            setIsUploading(false);
            stopCamera();
          }
        },
        "image/jpeg",
        0.85
      );
    }
  };

  const handleImageUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    if (!file.type.match("image.*")) {
      toast.error("Please select a valid image file");
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      toast.error("Image file size should be less than 5MB");
      return;
    }

    setIsUploading(true);

    try {
      const reader = new FileReader();
      reader.onloadend = () => setPreviewImage(reader.result);
      reader.readAsDataURL(file);

      const imgBBUrl = await uploadToImgBB(file);

      setFormData((prev) => ({ ...prev, photoURL: imgBBUrl }));
      setHasChanges(true);
      toast.success("Profile photo updated!");
    } catch (error) {
      console.error("Image upload error:", error);
      toast.error(error.message);
    } finally {
      setIsUploading(false);
      setShowImageOptions(false);
    }
  };

  const handleSaveClick = async () => {
    if (!hasChanges) return;

    if (!currentUser) {
      toast.error("Please log in to save changes");
      return;
    }

    try {
      await api.users.updateMe({
        phone: formData.phone,
        address: formData.address,
        name: `${formData.firstName} ${formData.lastName}`.trim(),
        photoURL: formData.photoURL || "",
      });
      await refresh();

      toast.success("Profile details updated successfully!");
      setHasChanges(false);
      setEditState({});
    } catch (error) {
      console.error("Update failed:", error);
      toast.error("Failed to update profile. Please try again.");
    }
  };

  const renderField = (label, name, type = "text") => {
    const isEditing = editState[name];
    return (
      <div className="mb-5">
        <div className="flex justify-between items-center mb-1.5">
          <label htmlFor={name} className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
            {label}
          </label>
          <button
            type="button"
            onClick={() => handleEditToggle(name)}
            className="text-xs font-semibold text-[#3D8236] hover:text-[#2c7125] flex items-center gap-1 transition-colors"
          >
            <Icon icon={isEditing ? "lucide:check" : "lucide:edit-2"} width={14} height={14} />
            <span>{isEditing ? "Done" : "Edit"}</span>
          </button>
        </div>

        <div className="relative">
          <input
            type={type}
            id={name}
            name={name}
            value={formData[name]}
            onChange={handleInputChange}
            disabled={!isEditing}
            className={`w-full px-4 py-3 rounded-2xl text-sm font-medium transition-all ${
              isEditing
                ? "bg-white border-2 border-[#3D8236] text-gray-900 shadow-sm focus:outline-none ring-2 ring-[#3D8236]/20"
                : "bg-slate-50 border border-gray-200 text-gray-700 cursor-not-allowed"
            }`}
          />
        </div>
      </div>
    );
  };

  return (
    <main className="w-full max-w-6xl mx-auto p-4 md:p-8 font-[Poppins] relative">
      <Toaster position="top-right" />

      {/* Uploading Backdrop Overlay */}
      <AnimatePresence>
        {isUploading && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm"
          >
            <div className="bg-white p-6 rounded-3xl max-w-sm w-full text-center shadow-2xl border border-gray-100">
              <Icon
                icon="svg-spinners:180-ring-with-bg"
                className="text-[#3D8236] w-12 h-12 mx-auto mb-3"
              />
              <p className="font-bold text-gray-900 text-base">Uploading Profile Image</p>
              <p className="text-xs text-gray-400 mt-1">Please wait while your image is saved...</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="lg:flex">
          
          {/* Left Avatar Sidebar */}
          <div className="lg:w-1/3 p-8 bg-slate-50/80 border-b lg:border-b-0 lg:border-r border-gray-100 flex flex-col items-center justify-between">
            
            <div className="flex flex-col items-center w-full">
              {/* Profile Avatar Container */}
              <div className="relative mb-6 group">
                <div className="w-40 h-40 rounded-3xl overflow-hidden border-4 border-white shadow-xl ring-2 ring-[#3D8236]/20 relative">
                  <img
                    src={previewImage || getInitialsAvatar()}
                    alt="Farmer Avatar"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    onError={(e) => {
                      e.target.src = getInitialsAvatar();
                    }}
                  />
                </div>

                <span className="absolute bottom-2 right-2 w-4 h-4 bg-emerald-500 border-2 border-white rounded-full shadow-sm" />
              </div>

              {/* Upload Dropdown Trigger */}
              <div className="relative w-full max-w-xs">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setShowImageOptions(!showImageOptions)}
                  disabled={isUploading}
                  className="w-full bg-[#3D8236] hover:bg-[#2c7125] text-white font-semibold text-xs py-3 px-4 rounded-2xl shadow-md shadow-[#3D8236]/20 flex items-center justify-center gap-2 transition-all"
                >
                  <Icon icon="lucide:camera" width={18} height={18} />
                  <span>{formData.photoURL ? "Change Photo" : "Upload Photo"}</span>
                </motion.button>

                <AnimatePresence>
                  {showImageOptions && (
                    <motion.div
                      initial={{ opacity: 0, y: 10, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 10, scale: 0.95 }}
                      className="absolute left-0 right-0 mt-2 bg-white rounded-2xl shadow-xl border border-gray-100 py-2 z-20"
                    >
                      <button
                        type="button"
                        onClick={() => {
                          fileInputRef.current.click();
                          setShowImageOptions(false);
                        }}
                        className="w-full text-left px-4 py-2.5 hover:bg-slate-50 text-xs font-semibold text-gray-700 flex items-center gap-2 transition-colors"
                      >
                        <Icon icon="lucide:image" className="text-[#3D8236]" width={16} height={16} />
                        Choose from device
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          startCamera();
                          setShowImageOptions(false);
                        }}
                        className="w-full text-left px-4 py-2.5 hover:bg-slate-50 text-xs font-semibold text-gray-700 flex items-center gap-2 transition-colors"
                      >
                        <Icon icon="lucide:video" className="text-[#3D8236]" width={16} height={16} />
                        Take live photo
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <input
                type="file"
                accept="image/*"
                className="hidden"
                onChange={handleImageUpload}
                ref={fileInputRef}
                disabled={isUploading}
              />

              <div className="mt-6 text-center">
                <h3 className="text-lg font-bold text-gray-900">
                  {formData.firstName} {formData.lastName}
                </h3>
                <p className="text-xs text-gray-500 font-inter mt-0.5">{formData.email}</p>
              </div>
            </div>

            <div className="w-full pt-6 border-t border-gray-200/60 mt-6 text-center">
              <span className="inline-block bg-[#3D8236]/10 text-[#3D8236] text-[11px] font-bold px-3 py-1 rounded-full">
                Verified Farmer 🌱
              </span>
            </div>

          </div>

          {/* Right Form Info Section */}
          <div className="lg:w-2/3 p-6 md:p-10">
            <div className="mb-6">
              <h2 className="text-xl font-bold text-gray-900">
                Farmer Profile Settings
              </h2>
              <p className="text-xs text-gray-500 font-inter mt-0.5">
                Update your personal contact details and farm address location.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6">
              {renderField("First Name", "firstName")}
              {renderField("Last Name", "lastName")}
            </div>

            {renderField("Email Address", "email", "email")}
            {renderField("Phone Number", "phone", "tel")}
            {renderField("Farm Location / Address", "address")}

            <div className="mt-8 pt-6 border-t border-gray-100 flex justify-end">
              <motion.button
                whileHover={{ scale: hasChanges && !isUploading ? 1.02 : 1 }}
                whileTap={{ scale: hasChanges && !isUploading ? 0.98 : 1 }}
                onClick={handleSaveClick}
                disabled={!hasChanges || isUploading}
                className={`px-8 py-3.5 rounded-2xl font-semibold text-xs transition-all shadow-md ${
                  hasChanges && !isUploading
                    ? "bg-[#3D8236] hover:bg-[#2c7125] text-white shadow-[#3D8236]/20"
                    : "bg-gray-100 text-gray-400 cursor-not-allowed shadow-none"
                }`}
              >
                {isUploading ? "Saving Changes..." : "Save Changes"}
              </motion.button>
            </div>
          </div>

        </div>
      </div>

      {/* Live Camera Viewport Modal */}
      <AnimatePresence>
        {showCamera && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-md p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="bg-white p-6 rounded-3xl max-w-md w-full shadow-2xl border border-gray-100 relative"
            >
              <h3 className="text-lg font-bold text-gray-900 mb-4">Take Profile Photo</h3>

              <div className="relative rounded-2xl overflow-hidden bg-black aspect-video mb-6 border border-gray-200">
                <video
                  ref={videoRef}
                  autoPlay
                  playsInline
                  className="w-full h-full object-cover"
                />
              </div>

              <canvas ref={canvasRef} className="hidden" />

              <div className="flex gap-3">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={capturePhoto}
                  className="w-1/2 bg-[#3D8236] hover:bg-[#2c7125] text-white font-semibold text-xs py-3 rounded-2xl shadow-md shadow-[#3D8236]/20 flex items-center justify-center gap-2"
                >
                  <Icon icon="lucide:camera" width={16} height={16} />
                  <span>Capture</span>
                </motion.button>

                <button
                  type="button"
                  onClick={stopCamera}
                  className="w-1/2 bg-red-50 hover:bg-red-100 text-red-600 font-semibold text-xs py-3 rounded-2xl transition-colors"
                >
                  Cancel
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </main>
  );
};

export default FarmersProfile;