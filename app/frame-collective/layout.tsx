import type { Metadata } from "next"
import type React from "react"
import { Archivo } from "next/font/google"
import "./collective.css"

const archivo = Archivo({
  subsets: ["latin"],
  variable: "--font-archivo",
  display: "swap",
})

export const metadata: Metadata = {
  metadataBase: new URL("https://mrcstreetvisuals.com"),
  title: "MRC Frame Collective — Six Days. Six Photographers. One Collective. | mrcstreetvisuals",
  description:
    "MRC Frame Collective is a six-day creative photography experience in Morocco, organized by MrcStreetVisuals in collaboration with Desart Hostel. Put down the camera. Get in the frame.",
  keywords:
    "MRC Frame Collective, photography retreat Morocco, photography retreat Tamraght, Taghazout photography, creative retreat Morocco, MrcStreetVisuals, Desart Hostel",
  alternates: {
    canonical: "https://mrcstreetvisuals.com/frame-collective",
  },
  openGraph: {
    title: "MRC Frame Collective — A creative photography experience in Morocco",
    description:
      "Six days. Six photographers. One collective. Put down the camera. Get in the frame.",
    url: "https://mrcstreetvisuals.com/frame-collective",
    siteName: "mrcstreetvisuals",
    type: "website",
    images: [
      {
        url: "/images/shop/sunset-couple-surfboards.jpg",
        alt: "Two surfers sitting on their boards as the sun sets over the Moroccan coast",
      },
    ],
  },
}

export default function FrameCollectiveLayout({ children }: { children: React.ReactNode }) {
  return <div className={`mfc-page ${archivo.variable}`}>{children}</div>
}
