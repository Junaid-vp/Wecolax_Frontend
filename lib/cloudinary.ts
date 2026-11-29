// ============================================================
// CLOUDINARY CLIENT-SIDE UPLOAD
// Uses unsigned upload preset — no server-side auth needed
// ============================================================

const CLOUD_NAME = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME || "";
const UPLOAD_PRESET = process.env.NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET || "";

export interface CloudinaryUploadResult {
  success: boolean;
  url?: string;
  error?: string;
}

export async function uploadToCloudinary(
  file: File
): Promise<CloudinaryUploadResult> {
  // Validate file type
  const allowedTypes = ["image/jpeg", "image/png", "image/webp", "image/gif"];
  if (!allowedTypes.includes(file.type)) {
    return {
      success: false,
      error: "Please upload an image file (JPEG, PNG, WebP, or GIF)",
    };
  }

  // Validate file size (max 5MB)
  const maxSize = 5 * 1024 * 1024;
  if (file.size > maxSize) {
    return {
      success: false,
      error: "Image must be smaller than 5MB",
    };
  }

  if (!CLOUD_NAME || !UPLOAD_PRESET) {
    return {
      success: false,
      error: "Image upload is not configured. Please try again later.",
    };
  }

  try {
    const formData = new FormData();
    formData.append("file", file);
    formData.append("upload_preset", UPLOAD_PRESET);

    const response = await fetch(
      `https://api.cloudinary.com/v1_1/${CLOUD_NAME}/image/upload`,
      {
        method: "POST",
        body: formData,
      }
    );

    if (!response.ok) {
      throw new Error("Upload failed");
    }

    const data = await response.json();
    return {
      success: true,
      url: data.secure_url,
    };
  } catch {
    return {
      success: false,
      error: "Failed to upload image. Please try again.",
    };
  }
}
