import type { ComponentPropsWithoutRef } from "react";

type SiteLinkProps = Omit<ComponentPropsWithoutRef<"a">, "href" | "target" | "rel"> & {
  href: string;
};

function isExternalWebsite(href: string) {
  // Use the same base during server rendering and hydration, including on /vi.
  try {
    const url = new URL(href, "https://visaucr.com/");
    const host = url.hostname.replace(/\.$/, "");
    return (
      (url.protocol === "https:" || url.protocol === "http:") &&
      host !== "visaucr.com" &&
      host !== "www.visaucr.com"
    );
  } catch {
    return false;
  }
}

export function SiteLink({ href, download, ...props }: SiteLinkProps) {
  const isDownload = download != null && download !== false;
  const external = !isDownload && isExternalWebsite(href);

  return (
    <a
      {...props}
      href={href}
      download={download}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
    />
  );
}
