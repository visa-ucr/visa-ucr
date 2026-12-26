import Image from "next/image";

export function Photo({
  name,
  alt,
  small = false,
}: {
  name: string;
  alt: string;
  small?: boolean;
}) {
  const prefix = "/club-preview/" + name + "-";
  const width = small ? 480 : 720;
  const large = small ? 900 : 1600;
  return (
    <picture>
      <source
        srcSet={`${prefix}${width}.webp ${width}w, ${prefix}${large}.webp ${large}w`}
        sizes={
          small
            ? "(max-width: 740px) 76vw, 32vw"
            : "(max-width: 740px) 90vw, 52vw"
        }
      />
      <Image
        unoptimized
        src={prefix + width + ".webp"}
        alt={alt}
        width={width}
        height={name === "backdrop" ? 720 : (width * 2) / 3}
      />
    </picture>
  );
}
