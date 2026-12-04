import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Temitope Aiyegbusi — Product Designer & Agentic Engineer",
    short_name: "Temitope",
    description:
      "I'm passionate about transforming ideas into clean, functional, and visually captivating products.",
    start_url: "/",
    display: "standalone",
    background_color: "#f7f7f7",
    theme_color: "#f7f7f7",
    icons: [
      {
        src: "/apple-icon.png",
        sizes: "256x256",
        type: "image/png",
        purpose: "any",
      },
    ],
  };
}
