/** @type {import('tailwindcss').Config} */
export default {
    content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
    theme: {
        extend: {
            colors: {
                'main-blue': '#415BE7',
                'main-blue-hover': '#2F45B9',
                'text-dark': '#000000',
                'brand-gray': '#F9FAFB',
                'span-gray': '#525252',
                'input-border': '#DBDDE3',
                'img-border': '#D4D4D4',
                'text-plc': '#818EA1',
                'special-text': '#737373',
            },
        },
    },
    plugins: [],
}