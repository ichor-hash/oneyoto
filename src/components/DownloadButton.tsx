"use client";

import { Download } from "lucide-react";
import { useLead } from "./LeadProvider";

export default function DownloadButton({
  slug,
  title,
  source,
  label = "Download TOC (PDF)",
  className = "btn btn-primary",
}: {
  slug?: string;
  title?: string;
  source: string;
  label?: string;
  className?: string;
}) {
  const { download } = useLead();
  return (
    <button type="button" className={className} onClick={() => download({ slug, title, source })}>
      <Download size={18} /> {label}
    </button>
  );
}
