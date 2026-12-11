/**
 * Compresses a captured camera image or Blob client-side using Canvas so
 * mobile 4G uploads remain fast (~150-300 KB) while staying crisp.
 */
export async function compressImageForUpload(
  file: Blob,
  maxDimension = 1280,
  quality = 0.84
): Promise<File> {
  if (typeof window === "undefined") {
    return new File([file], "selfie.jpg", { type: "image/jpeg" });
  }

  const objectUrl = URL.createObjectURL(file);
  try {
    const img = await new Promise<HTMLImageElement>((resolve, reject) => {
      const el = new Image();
      el.onload = () => resolve(el);
      el.onerror = () => reject(new Error("Gagal membaca foto"));
      el.src = objectUrl;
    });

    let targetW = img.naturalWidth || img.width;
    let targetH = img.naturalHeight || img.height;

    if (targetW > maxDimension || targetH > maxDimension) {
      if (targetW >= targetH) {
        targetH = Math.round((targetH * maxDimension) / targetW);
        targetW = maxDimension;
      } else {
        targetW = Math.round((targetW * maxDimension) / targetH);
        targetH = maxDimension;
      }
    }

    const canvas = document.createElement("canvas");
    canvas.width = Math.max(1, targetW);
    canvas.height = Math.max(1, targetH);

    const ctx = canvas.getContext("2d");
    if (!ctx) {
      return new File([file], "selfie.jpg", {
        type: file.type || "image/jpeg",
      });
    }

    ctx.drawImage(img, 0, 0, targetW, targetH);

    const compressedBlob = await new Promise<Blob | null>((resolve) =>
      canvas.toBlob((blob) => resolve(blob), "image/jpeg", quality)
    );

    if (!compressedBlob) {
      return new File([file], "selfie.jpg", {
        type: file.type || "image/jpeg",
      });
    }

    return new File([compressedBlob], `selfie-${Date.now()}.jpg`, {
      type: "image/jpeg",
    });
  } finally {
    URL.revokeObjectURL(objectUrl);
  }
}
