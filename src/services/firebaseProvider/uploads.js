export async function image(dataUrl) {
  const apiKey = import.meta.env.VITE_IMGBB_API_KEY;
  if (!apiKey) throw new Error("ImgBB is not configured.");
  const imageData = String(dataUrl).split(",")[1] || dataUrl;
  const formData = new FormData();
  formData.append("image", imageData);
  const response = await fetch(`https://api.imgbb.com/1/upload?key=${apiKey}`, { method: "POST", body: formData });
  const result = await response.json();
  if (!response.ok) throw new Error(result.error?.message || "Image upload failed");
  return result.data.url;
}
