import React from 'react';
import galleryFacial from '../assets/images/gallery-facial.png';
import galleryTreatment from '../assets/images/gallery-treatment.png';
import galleryHair from '../assets/images/gallery-hair.png';

const Gallery = () => {
    const images = [
        { src: galleryFacial, alt: "Relaxing Facial Treatment" },
        { src: galleryTreatment, alt: "Advanced Skin Care" },
        { src: galleryHair, alt: "Professional Hair Styling" }
    ];

    return (
        <div className="pt-32 pb-20 container mx-auto px-4">
            <h1 className="text-4xl md:text-5xl font-bold mb-4 font-[var(--font-heading)] text-center">Our Gallery</h1>
            <p className="text-gray-400 text-center mb-16 max-w-2xl mx-auto">
                Explore our world of beauty and relaxation.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {images.map((img, index) => (
                    <div key={index} className="group relative overflow-hidden rounded-xl h-80 border border-gray-800 hover:border-[var(--color-gold)] transition-all duration-300">
                        <img
                            src={img.src}
                            alt={img.alt}
                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                        />
                        <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                            <span className="text-[var(--color-gold)] font-medium text-lg tracking-wider">
                                NEXUS SALON
                            </span>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Gallery;
