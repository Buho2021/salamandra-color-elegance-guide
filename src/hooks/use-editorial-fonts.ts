import { useEffect } from "react";

export const useEditorialFonts = () => {
  useEffect(() => {
    if (document.getElementById("monthly-showcase-fonts")) return;
    const link = document.createElement("link");
    link.id = "monthly-showcase-fonts";
    link.rel = "stylesheet";
    link.href = "https://fonts.googleapis.com/css2?family=Fraunces:ital,wght@0,400;0,500;0,600;1,400&family=IBM+Plex+Mono:wght@400;500&display=swap";
    document.head.appendChild(link);
  }, []);
};