import React from 'react';

const Branches = () => {
    return (
        <div className="pt-24 container mx-auto px-4">
            <h1 className="text-4xl font-bold mb-8 font-[var(--font-heading)] text-gradient">Our Locations</h1>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {['Downtown Luxury', 'Westside Studio', 'North Hills Spa'].map(branch => (
                    <div key={branch} className="bg-[var(--bg-charcoal)] p-6 rounded-xl border border-gray-800">
                        <h2 className="text-2xl font-bold text-[var(--color-gold)] mb-4">{branch}</h2>
                        <p className="text-gray-400">123 Street Name, City</p>
                        <p className="text-gray-400">+1 555-000-0000</p>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Branches;
