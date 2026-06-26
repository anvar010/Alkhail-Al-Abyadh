"use client";
import { useEffect } from "react";
import { homeMarkup } from "@/lib/homeMarkup";
import { initHome } from "@/lib/initHome";

export default function SiteHome() {
  useEffect(() => {
    initHome();
  }, []);
  return <div dangerouslySetInnerHTML={{ __html: homeMarkup }} />;
}
