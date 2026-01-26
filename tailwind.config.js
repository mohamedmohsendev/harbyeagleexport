/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    darkMode: 'class', // Enable dark mode with class strategy
    theme: {
        extend: {
            colors: {
                primary: {
                    50: '#e6f4ff',
                    100: '#bae0ff',
                    200: '#91caff',
                    300: '#69b1ff',
                    400: '#4096ff',
                    500: '#1677ff',
                    600: '#0958d9',
                    700: '#003eb3',
                    800: '#002c8c',
                    900: '#001d66',
                },
                secondary: {
                    500: '#ff8c00',
                },
                dark: {
                    900: '#0a1628',
                    800: '#1a2332',
                    700: '#2a3442',
                },
                gold: {
                    50: '#fefce8',
                    100: '#fef9c3',
                    200: '#fef08a',
                    300: '#fde047',
                    400: '#facc15',
                    500: '#eab308',
                    600: '#ca8a04',
                    700: '#a16207',
                    800: '#854d0e',
                    900: '#713f12',
                }
            },
            fontFamily: {
                oswald: ['Oswald', 'sans-serif'],
                rubik: ['Rubik', 'sans-serif'],
                cairo: ['Cairo', 'sans-serif'],
            },
            boxShadow: {
                'glow': '0 0 20px rgba(22, 119, 255, 0.5)',
                'glow-orange': '0 0 20px rgba(255, 140, 0, 0.5)',
                'glow-gold': '0 0 30px rgba(234, 179, 8, 0.6)',
                'float': '0 10px 30px rgba(0, 0, 0, 0.15)',
                'float-lg': '0 20px 60px rgba(0, 0, 0, 0.25)',
                'gold': '0 10px 40px rgba(234, 179, 8, 0.3)',
            },
            animation: {
                'float': 'float 3s ease-in-out infinite',
                'float-slow': 'float 6s ease-in-out infinite',
                'slide-up': 'slideUp 0.5s ease-out',
                'fade-in': 'fadeIn 0.6s ease-out',
                'shimmer': 'shimmer 2s infinite',
            },
            keyframes: {
                float: {
                    '0%, 100%': { transform: 'translateY(0px)' },
                    '50%': { transform: 'translateY(-20px)' },
                },
                slideUp: {
                    '0%': { transform: 'translateY(30px)', opacity: '0' },
                    '100%': { transform: 'translateY(0)', opacity: '1' },
                },
                fadeIn: {
                    '0%': { opacity: '0' },
                    '100%': { opacity: '1' },
                },
                shimmer: {
                    '0%': { backgroundPosition: '-200% 0' },
                    '100%': { backgroundPosition: '200% 0' },
                },
            },
        },
    },
    plugins: [],
}
