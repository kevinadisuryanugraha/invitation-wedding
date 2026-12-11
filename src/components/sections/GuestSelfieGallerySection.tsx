"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  AlertCircle,
  Camera,
  ImagePlus,
  Images,
  Loader2,
  RefreshCw,
  SwitchCamera,
  Video,
  X,
} from "lucide-react";
import { WEDDING_CONFIG } from "@/config/wedding";
import type { GuestPhotoRecord } from "@/lib/guest-gallery-store";
import { compressImageForUpload } from "@/lib/image-compress";
import {
  BatikParangDivider,
  KawungCorner,
} from "@/components/ui/JavaneseOrnaments";

interface GuestSelfieGallerySectionProps {
  onShowToast: (message: string) => void;
}

export default function GuestSelfieGallerySection({
  onShowToast,
}: GuestSelfieGallerySectionProps) {
  const [photos, setPhotos] = useState<GuestPhotoRecord[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [fetchError, setFetchError] = useState("");
  const [isUploading, setIsUploading] = useState(false);
  const [uploadError, setUploadError] = useState("");

  const [guestName, setGuestName] = useState("");
  const [caption, setCaption] = useState("");

  const [liveCameraOpen, setLiveCameraOpen] = useState(false);
  const [facingMode, setFacingMode] = useState<"user" | "environment">("user");
  const [cameraError, setCameraError] = useState("");
  const [countdown, setCountdown] = useState<number | null>(null);

  const [lightboxPhoto, setLightboxPhoto] = useState<GuestPhotoRecord | null>(
    null
  );

  const selfieInputRef = useRef<HTMLInputElement>(null);
  const galleryInputRef = useRef<HTMLInputElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const streamRef = useRef<MediaStream | null>(null);

  const fetchPhotos = useCallback(async () => {
    try {
      setIsLoading(true);
      setFetchError("");
      const res = await fetch("/api/guest-photos", { cache: "no-store" });
      if (!res.ok) {
        throw new Error("Gagal memuat galeri foto tamu.");
      }
      const data = (await res.json()) as { photos?: GuestPhotoRecord[] };
      if (Array.isArray(data.photos)) {
        setPhotos(data.photos);
      }
    } catch {
      setFetchError(
        "Tidak dapat memuat foto galeri saat ini. Periksa koneksi lalu coba lagi."
      );
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    void fetchPhotos();
  }, [fetchPhotos]);

  // Close open modals with Escape key for keyboard accessibility
  useEffect(() => {
    if (!liveCameraOpen && !lightboxPhoto) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setLiveCameraOpen(false);
        setLightboxPhoto(null);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [liveCameraOpen, lightboxPhoto]);

  const stopCameraStream = useCallback(() => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }
  }, []);

  const startCameraStream = useCallback(
    async (mode: "user" | "environment") => {
      stopCameraStream();
      setCameraError("");
      if (
        typeof navigator === "undefined" ||
        !navigator.mediaDevices?.getUserMedia
      ) {
        setCameraError(
          "Kamera live browser tidak didukung atau memerlukan HTTPS. Gunakan tombol Ambil Foto Selfie (Kamera HP)."
        );
        return;
      }

      try {
        const stream = await navigator.mediaDevices.getUserMedia({
          video: {
            facingMode: mode,
            width: { ideal: 1280 },
            height: { ideal: 960 },
          },
          audio: false,
        });
        streamRef.current = stream;
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
          await videoRef.current.play().catch(() => undefined);
        }
      } catch {
        setCameraError(
          "Izin kamera ditolak atau kamera tidak tersedia. Anda tetap dapat memakai tombol Kamera HP."
        );
      }
    },
    [stopCameraStream]
  );

  useEffect(() => {
    if (liveCameraOpen) {
      void startCameraStream(facingMode);
    } else {
      stopCameraStream();
    }
    return () => {
      stopCameraStream();
    };
  }, [liveCameraOpen, facingMode, startCameraStream, stopCameraStream]);

  const uploadBlobToGallery = async (blob: Blob) => {
    setUploadError("");
    setIsUploading(true);

    try {
      const compressed = await compressImageForUpload(
        blob,
        WEDDING_CONFIG.selfieGallery.maxDimensionPx,
        0.84
      );

      const formData = new FormData();
      formData.append("file", compressed);
      formData.append("guestName", guestName.trim() || "Tamu Undangan");
      formData.append("caption", caption.trim());

      const res = await fetch("/api/guest-photos", {
        method: "POST",
        body: formData,
      });

      const data = (await res.json()) as {
        photo?: GuestPhotoRecord;
        error?: string;
      };

      if (!res.ok || !data.photo) {
        throw new Error(data.error || "Gagal mengunggah foto.");
      }

      setPhotos((prev) => [data.photo!, ...prev]);
      setCaption("");
      setFetchError("");
      onShowToast("Foto berhasil diunggah ke Galeri Acara!");
    } catch (err) {
      const msg =
        err instanceof Error
          ? err.message
          : "Terjadi kesalahan saat mengunggah foto.";
      setUploadError(msg);
    } finally {
      setIsUploading(false);
    }
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    await uploadBlobToGallery(file);
  };

  const handleCaptureLiveFrame = () => {
    if (!videoRef.current || countdown !== null) return;
    setCountdown(3);

    let count = 3;
    const timer = window.setInterval(() => {
      count -= 1;
      if (count > 0) {
        setCountdown(count);
        return;
      }
      window.clearInterval(timer);
      setCountdown(null);

      const video = videoRef.current;
      if (!video) return;

      const canvas = document.createElement("canvas");
      canvas.width = video.videoWidth || 1080;
      canvas.height = video.videoHeight || 1080;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      if (facingMode === "user") {
        ctx.translate(canvas.width, 0);
        ctx.scale(-1, 1);
      }
      ctx.drawImage(video, 0, 0, canvas.width, canvas.height);

      canvas.toBlob(
        async (blob) => {
          if (!blob) return;
          setLiveCameraOpen(false);
          await uploadBlobToGallery(blob);
        },
        "image/jpeg",
        0.88
      );
    }, 850);
  };

  const formatTimestamp = (iso: string) => {
    try {
      return new Intl.DateTimeFormat("id-ID", {
        day: "numeric",
        month: "short",
        hour: "2-digit",
        minute: "2-digit",
      }).format(new Date(iso));
    } catch {
      return "";
    }
  };

  return (
    <section
      id="selfie-galeri"
      className="stage-perspective relative z-20 overflow-hidden bg-gradient-to-b from-[var(--surface-dark)]/75 via-[var(--primary-dark)]/75 to-[var(--surface-dark)]/75 px-4 py-16 sm:px-8 sm:py-24 scroll-mt-8"
    >
      <div className="mx-auto max-w-6xl">
        <div className="text-center">
          <p className="text-xs uppercase tracking-[0.26em] text-[var(--primary-gold)]">
            Abadikan Momen Bahagia
          </p>
          <h2 className="mt-2 font-heading-section text-3xl font-medium text-[var(--accent-cream)] sm:text-4xl">
            Kamera Selfie &amp; Galeri Acara
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-[var(--accent-cream)]/85">
            Ketuk tombol kamera di bawah untuk langsung membuka kamera HP Anda.
            Setelah selesai memotret, foto otomatis terunggah ke galeri momen
            pernikahan Shaila &amp; Kevin.
          </p>
          <BatikParangDivider />
        </div>

        <div
          data-animate-parchment="rise"
          className="relative mx-auto mt-8 max-w-2xl rounded-3xl border border-[var(--primary-gold)]/45 bg-[var(--surface-elevated)]/95 p-6 shadow-2xl sm:p-8"
        >
          <KawungCorner className="pointer-events-none absolute left-3 top-3 h-8 w-8 text-[var(--primary-gold)]/65" />
          <KawungCorner className="pointer-events-none absolute right-3 top-3 h-8 w-8 rotate-90 text-[var(--primary-gold)]/65" />

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="selfie-guest-name"
                className="block text-xs font-semibold uppercase tracking-[0.16em] text-[var(--primary-gold)]"
              >
                Nama Anda (Opsional)
              </label>
              <input
                id="selfie-guest-name"
                type="text"
                maxLength={50}
                value={guestName}
                onChange={(e) => setGuestName(e.target.value)}
                placeholder="Nama Anda atau keluarga"
                className="mt-1.5 w-full min-h-[46px] rounded-xl border border-[var(--primary-gold)]/40 bg-[var(--surface-footer)] px-4 py-2.5 text-base text-[var(--accent-cream)] placeholder:text-[var(--accent-cream)]/60 focus:border-[var(--primary-gold)] focus:outline-none focus:ring-2 focus:ring-[var(--primary-gold)]/40"
              />
            </div>

            <div>
              <label
                htmlFor="selfie-caption"
                className="block text-xs font-semibold uppercase tracking-[0.16em] text-[var(--primary-gold)]"
              >
                Catatan Singkat (Opsional)
              </label>
              <input
                id="selfie-caption"
                type="text"
                maxLength={140}
                value={caption}
                onChange={(e) => setCaption(e.target.value)}
                placeholder="Ucapan singkat momen acara"
                className="mt-1.5 w-full min-h-[46px] rounded-xl border border-[var(--primary-gold)]/40 bg-[var(--surface-footer)] px-4 py-2.5 text-base text-[var(--accent-cream)] placeholder:text-[var(--accent-cream)]/60 focus:border-[var(--primary-gold)] focus:outline-none focus:ring-2 focus:ring-[var(--primary-gold)]/40"
              />
            </div>
          </div>

          <input
            ref={selfieInputRef}
            type="file"
            accept="image/*"
            capture="user"
            onChange={handleFileChange}
            className="sr-only"
            aria-label="Buka kamera selfie HP"
          />
          <input
            ref={galleryInputRef}
            type="file"
            accept="image/*"
            onChange={handleFileChange}
            className="sr-only"
            aria-label="Pilih foto dari galeri atau kamera belakang"
          />

          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <button
              type="button"
              disabled={isUploading}
              onClick={() => selfieInputRef.current?.click()}
              className="inline-flex min-h-[50px] flex-1 items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-[var(--gold-grad-start)] via-[var(--gold-grad-end)] to-[var(--primary-gold)] px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-[var(--primary-dark)] shadow-[0_10px_28px_rgba(201,168,76,0.28)] transition hover:brightness-110 active:scale-95 disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary-gold-bright)]"
            >
              {isUploading ? (
                <>
                  <Loader2 aria-hidden="true" className="h-4 w-4 animate-spin" />
                  <span>Mengunggah Foto...</span>
                </>
              ) : (
                <>
                  <Camera aria-hidden="true" className="h-4 w-4" />
                  <span>Buka Kamera Selfie</span>
                </>
              )}
            </button>

            <button
              type="button"
              disabled={isUploading}
              onClick={() => setLiveCameraOpen(true)}
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-[var(--primary-gold)]/55 bg-[var(--surface-dark)] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--primary-gold-bright)] transition hover:bg-[var(--primary-gold)]/15 disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary-gold-bright)]"
            >
              <Video aria-hidden="true" className="h-4 w-4" />
              <span>Kamera Live</span>
            </button>

            <button
              type="button"
              disabled={isUploading}
              onClick={() => galleryInputRef.current?.click()}
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-[var(--primary-gold)]/40 bg-transparent px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--accent-cream)] transition hover:border-[var(--primary-gold)] hover:text-[var(--primary-gold)] disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary-gold-bright)]"
            >
              <ImagePlus aria-hidden="true" className="h-4 w-4" />
              <span>Pilih Foto</span>
            </button>
          </div>

          {uploadError && (
            <p
              role="alert"
              className="mt-4 flex items-center justify-center gap-2 rounded-xl border border-red-400/50 bg-[var(--accent-maroon)]/70 px-4 py-2.5 text-center text-sm text-[var(--accent-cream)]"
            >
              <AlertCircle aria-hidden="true" className="h-4 w-4 shrink-0" />
              <span>{uploadError}</span>
            </p>
          )}
        </div>

        <div className="mt-12">
          <div className="flex items-center justify-between gap-4 border-b border-[var(--primary-gold)]/20 pb-4">
            <div className="flex items-center gap-2.5">
              <Images aria-hidden="true" className="h-5 w-5 text-[var(--primary-gold)]" />
              <h3 className="font-heading-section text-xl font-medium text-[var(--accent-cream)] sm:text-2xl">
                Galeri Momen Tamu ({photos.length})
              </h3>
            </div>
            <button
              type="button"
              onClick={() => void fetchPhotos()}
              aria-label="Muat ulang galeri foto tamu"
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-[var(--primary-gold)]/45 bg-[var(--primary-dark)] px-4 py-2 text-xs font-medium text-[var(--primary-gold)] transition hover:bg-[var(--primary-gold)]/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary-gold-bright)]"
            >
              <RefreshCw
                aria-hidden="true"
                className={`h-3.5 w-3.5 ${isLoading ? "animate-spin" : ""}`}
              />
              <span>Segarkan</span>
            </button>
          </div>

          {isLoading && photos.length === 0 ? (
            <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
              {[1, 2, 3, 4].map((skeleton) => (
                <div
                  key={skeleton}
                  aria-label="Memuat galeri foto tamu"
                  className="aspect-[4/5] rounded-2xl border border-[var(--primary-gold)]/20 bg-[var(--surface-elevated)]"
                />
              ))}
            </div>
          ) : fetchError && photos.length === 0 ? (
            <div
              role="alert"
              className="mt-8 rounded-3xl border border-[var(--primary-gold)]/35 bg-[var(--surface-elevated)] px-6 py-10 text-center"
            >
              <AlertCircle
                aria-hidden="true"
                className="mx-auto h-9 w-9 text-[var(--primary-gold)]"
              />
              <p className="mt-3 font-heading-section text-lg text-[var(--accent-cream)]">
                Gagal Memuat Galeri Foto
              </p>
              <p className="mx-auto mt-1 max-w-md text-sm text-[var(--accent-cream)]/80">
                {fetchError}
              </p>
              <button
                type="button"
                onClick={() => void fetchPhotos()}
                className="mt-5 inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[var(--primary-gold)]/60 bg-[var(--primary-dark)] px-5 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--primary-gold-bright)] hover:bg-[var(--primary-gold)]/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary-gold-bright)]"
              >
                <RefreshCw aria-hidden="true" className="h-4 w-4" />
                <span>Coba Lagi</span>
              </button>
            </div>
          ) : photos.length === 0 ? (
            <div className="mt-8 rounded-3xl border border-dashed border-[var(--primary-gold)]/35 bg-[var(--primary-dark)]/70 px-6 py-12 text-center">
              <Camera
                aria-hidden="true"
                className="mx-auto h-9 w-9 text-[var(--primary-gold)]/80"
              />
              <p className="mt-3 font-heading-section text-lg text-[var(--accent-cream)]">
                Belum Ada Foto Tamu
              </p>
              <p className="mx-auto mt-1 max-w-md text-sm text-[var(--accent-cream)]/80">
                Jadilah yang pertama mengabadikan momen bahagia Anda di
                pernikahan Shaila &amp; Kevin lewat tombol kamera di atas.
              </p>
            </div>
          ) : (
            <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
              {photos.map((photo) => (
                <button
                  key={photo.id}
                  type="button"
                  onClick={() => setLightboxPhoto(photo)}
                  className="group overflow-hidden rounded-2xl border border-[var(--primary-gold)]/35 bg-[var(--primary-dark)] text-left shadow-xl transition hover:-translate-y-1 hover:border-[var(--primary-gold)]/75 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary-gold-bright)]"
                >
                  <div className="aspect-[4/5] w-full overflow-hidden bg-[var(--surface-footer)]">
                    <img
                      src={photo.url}
                      alt={`Foto momen oleh ${photo.guestName}`}
                      width={800}
                      height={1000}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-3 sm:p-3.5">
                    <p className="truncate text-xs font-semibold text-[var(--primary-gold-bright)] sm:text-sm">
                      {photo.guestName}
                    </p>
                    {photo.caption ? (
                      <p className="mt-1 line-clamp-2 text-xs text-[var(--accent-cream)]/85">
                        {photo.caption}
                      </p>
                    ) : null}
                    <p className="mt-1.5 text-xs text-[var(--accent-cream)]/75">
                      {formatTimestamp(photo.createdAt)}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {liveCameraOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Kamera Live Selfie"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4"
        >
          <div className="relative w-full max-w-lg overflow-hidden rounded-3xl border border-[var(--primary-gold)]/55 bg-[var(--primary-dark)] p-4 shadow-2xl sm:p-6">
            <div className="flex items-center justify-between pb-3">
              <p className="font-heading-section text-lg text-[var(--primary-gold-bright)]">
                Bingkai Selfie Pernikahan
              </p>
              <button
                type="button"
                onClick={() => setLiveCameraOpen(false)}
                aria-label="Tutup kamera"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-[var(--primary-gold)]/45 text-[var(--accent-cream)] hover:text-[var(--primary-gold)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary-gold-bright)]"
              >
                <X aria-hidden="true" className="h-5 w-5" />
              </button>
            </div>

            <div className="relative aspect-[3/4] w-full overflow-hidden rounded-2xl border border-[var(--primary-gold)]/45 bg-black">
              {cameraError ? (
                <div className="flex h-full items-center justify-center p-6 text-center text-sm text-[var(--accent-cream)]/85">
                  {cameraError}
                </div>
              ) : (
                <>
                  <video
                    ref={videoRef}
                    playsInline
                    muted
                    autoPlay
                    className={`h-full w-full object-cover ${
                      facingMode === "user" ? "-scale-x-100" : ""
                    }`}
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-3 rounded-xl border border-[var(--primary-gold)]/50"
                  >
                    <span className="absolute bottom-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-md bg-[var(--primary-dark)]/90 px-3 py-1 text-xs uppercase tracking-[0.18em] text-[var(--primary-gold-bright)]">
                      Shaila &amp; Kevin · 26 Des 2026
                    </span>
                  </div>
                </>
              )}

              {countdown !== null && (
                <div className="absolute inset-0 flex items-center justify-center bg-black/50">
                  <span className="font-display-couple text-7xl font-bold text-[var(--primary-gold-bright)]">
                    {countdown}
                  </span>
                </div>
              )}
            </div>

            <div className="mt-4 flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={() =>
                  setFacingMode((m) =>
                    m === "user" ? "environment" : "user"
                  )
                }
                className="inline-flex min-h-[46px] items-center gap-2 rounded-xl border border-[var(--primary-gold)]/45 px-4 py-2 text-xs font-medium text-[var(--accent-cream)] hover:bg-[var(--primary-gold)]/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary-gold-bright)]"
              >
                <SwitchCamera aria-hidden="true" className="h-4 w-4 text-[var(--primary-gold)]" />
                <span>Balik Kamera</span>
              </button>

              <button
                type="button"
                disabled={Boolean(cameraError) || countdown !== null}
                onClick={handleCaptureLiveFrame}
                className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[var(--gold-grad-start)] to-[var(--gold-grad-end)] px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-[var(--primary-dark)] shadow-lg disabled:opacity-45 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary-gold-bright)]"
              >
                <Camera aria-hidden="true" className="h-4 w-4" />
                <span>Jepret &amp; Upload</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {lightboxPhoto && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Pratinjau foto dari ${lightboxPhoto.guestName}`}
          onClick={() => setLightboxPhoto(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-lg overflow-hidden rounded-3xl border border-[var(--primary-gold)]/60 bg-[var(--primary-dark)] shadow-2xl"
          >
            <button
              type="button"
              onClick={() => setLightboxPhoto(null)}
              aria-label="Tutup pratinjau foto"
              className="absolute right-3 top-3 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-[var(--primary-gold)]/50 bg-[var(--primary-dark)] text-[var(--accent-cream)] hover:text-[var(--primary-gold)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary-gold-bright)]"
            >
              <X aria-hidden="true" className="h-5 w-5" />
            </button>
            <img
              src={lightboxPhoto.url}
              alt={`Foto oleh ${lightboxPhoto.guestName}`}
              width={1080}
              height={1350}
              className="max-h-[72vh] w-full bg-[var(--surface-footer)] object-contain"
            />
            <div className="p-5">
              <p className="font-heading-section text-lg text-[var(--primary-gold-bright)]">
                {lightboxPhoto.guestName}
              </p>
              {lightboxPhoto.caption ? (
                <p className="mt-1 text-sm text-[var(--accent-cream)]/85">
                  {lightboxPhoto.caption}
                </p>
              ) : null}
              <p className="mt-2 text-xs text-[var(--accent-cream)]/75">
                {formatTimestamp(lightboxPhoto.createdAt)}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
