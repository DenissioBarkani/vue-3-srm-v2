// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
    compatibilityDate: "2025-07-15",
    devtools: { enabled: false },
    modules: [
        "@nuxt/image",
        "nuxt-icons",
        "@nuxtjs/tailwindcss",
        "shadcn-nuxt",
        [
            "@nuxtjs/google-fonts",
            {
                families: {
                    Lato: {
                        wght: [300, 400, 700],
                        ital: [300],
                    },
                },
            },
        ],
        "@nuxt/icon",
        "@nuxt/ui",
        "@pinia/nuxt",
        [
            "@vee-validate/nuxt",
            {
                autoImports: true,
            },
        ],
    ],
    css: ["~/assets/css/tailwind.css"],
    shadcn: {
        prefix: "",
        componentDir: "./components/ui",
    },
    pinia: {
        storesDirs: ["./store/**"],
    },
});
