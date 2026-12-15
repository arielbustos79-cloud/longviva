"use client";

import { useEffect } from "react";

// Restaura el tamaño de texto guardado en TODAS las páginas (no solo en la home).
export default function TextSizeRestore() {
  useEffect(() => {
    try {
      const size = localStorage.getItem("textSize");
      const root = document.documentElement;
      root.classList.remove("text-grande", "text-muy-grande");
      if (size === "grande") root.classList.add("text-grande");
      else if (size === "muy-grande") root.classList.add("text-muy-grande");
      else if (size !== null && size !== "normal") localStorage.setItem("textSize", "normal");
    } catch {
      /* almacenamiento no disponible */
    }
  }, []);
  return null;
}
