import { PROFILE_IMAGE } from "@/lib/data";

const PROFILE_IMAGE_WEBP_SRCSET = [
  "/images/Zelalem_Belay-96.webp 96w",
  "/images/Zelalem_Belay-192.webp 192w",
  "/images/Zelalem_Belay-320.webp 320w",
  "/images/Zelalem_Belay-640.webp 640w",
  "/images/Zelalem_Belay-1024.webp 1024w",
].join(", ");

export function ProfileImage({
  alt,
  className,
  sizes,
  loading = "lazy",
  fetchPriority,
}: {
  alt: string;
  className: string;
  sizes: string;
  loading?: "eager" | "lazy";
  fetchPriority?: "high" | "low" | "auto";
}) {
  return (
    <picture className="block h-full w-full">
      <source
        type="image/webp"
        srcSet={PROFILE_IMAGE_WEBP_SRCSET}
        sizes={sizes}
      />
      <img
        src={PROFILE_IMAGE}
        alt={alt}
        width={1024}
        height={1024}
        sizes={sizes}
        loading={loading}
        decoding="async"
        fetchPriority={fetchPriority}
        className={`block ${className}`}
      />
    </picture>
  );
}
