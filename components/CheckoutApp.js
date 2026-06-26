"use client";
import { useEffect } from "react";
import { checkoutMarkup } from "@/lib/checkoutMarkup";
import { initCheckout } from "@/lib/initCheckout";

export default function CheckoutApp() {
  useEffect(() => {
    initCheckout();
  }, []);
  return <div dangerouslySetInnerHTML={{ __html: checkoutMarkup }} />;
}
