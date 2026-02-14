/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                gold: '#d4af37',
                'rose-gold': '#b76e79',
                charcoal: '#1a1a1a',
                dark: '#0f0f0f',
            },
            fontFamily: {
                heading: ['Playfair Display', 'serif'],
                body: ['Inter', 'sans-serif'],
            },
            backgroundImage: {
                'gradient-gold': 'linear-gradient(135deg, #d4af37, #b76e79)',
            }
        },
    },
    plugins: [],
}
