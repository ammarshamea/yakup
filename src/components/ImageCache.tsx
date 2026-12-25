"use client";

import { useEffect } from "react";
import { assetPath, basePath } from "@/lib/asset-path";

export function ImageCache() {
  useEffect(() => {
    if (!("serviceWorker" in navigator)) return;
    const scope = `${basePath}/`;
    navigator.serviceWorker.register(assetPath("/sw-images.js"), { scope, updateViaCache: "none" }).catch(() => undefined);
  }, []);

  return null;
}
