
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { VitePWA } from "vite-plugin-pwa";

export default defineConfig({
    plugins: [
        react(),
        tailwindcss(),

        VitePWA({
            registerType: "autoUpdate",

            includeAssets: [
                "favicon.ico",
                "MZH Portfolio Glow Logo.png"
            ],

            manifest: {
                name: "MZH Portfolio",
                short_name: "MZH",
                description: "Personal Developer Portfolio",
                theme_color: "#0b1120",
                background_color: "#0b1120",
                display: "standalone",
                orientation: "portrait",
                start_url: "/",

                icons: [
                    {
                        src: "/pwa-192x192.png",
                        sizes: "192x192",
                        type: "image/png",
                        purpose: "any"
                    },
                    {
                        src: "/pwa-512x512.png",
                        sizes: "512x512",
                        type: "image/png",
                        purpose: "any"
                    },
                    {
                        src: "/pwa-512x512.png",
                        sizes: "512x512",
                        type: "image/png",
                        purpose: "maskable"
                    }
                ]
            }
        })
    ],
});
