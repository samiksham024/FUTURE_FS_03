import React from 'react';
import { motion } from 'framer-motion';

const Button = ({ children, onClick, variant = 'primary', className = '' }) => {
    const baseStyle = "px-8 py-3 rounded-full font-semibold uppercase tracking-wider transition-all duration-300 transform hover:-translate-y-1 hover:shadow-lg active:scale-95";

    const variants = {
        primary: "bg-gradient-to-r from-[var(--color-gold)] to-[var(--color-rose-gold)] text-white shadow-[0_4px_15px_rgba(212,175,55,0.4)]",
        outline: "bg-transparent border-2 border-[var(--color-gold)] text-[var(--color-gold)] hover:bg-[var(--color-gold)] hover:text-white"
    };

    // Note: We are using custom CSS classes in index.css mostly, but inline styles or utility classes can work.
    // Since we defined .btn and .btn-outline in index.css, we can use those too, but here we can stick to the prop approach or map to those classes.

    // Let's use the className map directly or the classes from index.css?
    // Our index.css has .btn classes. Let's use those for consistency, or just inline the style logic here?
    // The user requested "premium design".
    // Let's use the CSS classes we defined in index.css for cleaner code.

    const btnClass = variant === 'outline' ? 'btn-outline' : 'btn';

    return (
        <motion.button
            className={`${btnClass} ${className}`}
            onClick={onClick}
            whileTap={{ scale: 0.95 }}
        >
            {children}
        </motion.button>
    );
};

export default Button;
