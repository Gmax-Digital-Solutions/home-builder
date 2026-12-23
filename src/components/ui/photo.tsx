import Image from "next/image";
import { images, type ImageKey, type SitePhoto } from "@/config/images";

type Props = {
  image: ImageKey;
  /** Height and shape of the frame. */
  className?: string;
  /** For the photo at the top of a page: loads straight away and opens like a blind. */
  first?: boolean;
  sizes?: string;
};

/** A photo that fills its frame and settles as it comes into view. */
export function Photo({ image, className = "", first, sizes = "100vw" }: Props) {
  const photo: SitePhoto = images[image];
  return (
    <div
      data-m={first ? "curtain" : undefined}
      data-d={first ? 420 : undefined}
      className={`relative overflow-hidden bg-primer ${className}`}
    >
      <Image
        data-m="settle"
        data-d={first ? 420 : undefined}
        src={photo.src}
        alt={photo.alt}
        fill
        sizes={sizes}
        preload={first}
        className="object-cover"
        style={{ objectPosition: photo.focus }}
      />
    </div>
  );
}
