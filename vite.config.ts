import { defineConfig } from "vite";
import { VitePWA } from "vite-plugin-pwa";

export default defineConfig({

    base: "/daily_math/",

    plugins: [
        VitePWA({

            registerType: "autoUpdate",

            manifest: {
                name: "Daily Math",
                short_name: "Daily Math",
                description: "Daily Math Practice Application",

                theme_color: "#E4D9F7",
                background_color: "#FFFFFF",

                display: "standalone",
                start_url: "./",
                scope: "./",

                icons: [
                    {
                        src: "icon-192.png",
                        sizes: "192x192",
                        type: "image/png"
                    },
                    {
                        src: "icon-512.png",
                        sizes: "512x512",
                        type: "image/png"
                    }
                ]
            },

            workbox: {
                globPatterns: [
                    "**/*.{js,css,html,png,svg,ico}"
                ]
            }
        })
    ]
});