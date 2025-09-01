import React from 'react';

// You can place these styles in a separate CSS file or a style tag if you prefer
const styles = `
    .hero-bg {
        background-image: linear-gradient(rgba(0, 0, 0, 0.6), rgba(0, 0, 0, 0.6)), url('https://placehold.co/1920x1080/4A5568/FFFFFF?text=Helping+Hands');
        background-size: cover;
        background-position: center;
    }
`;

function HeroSection() {
    return (
        <>
            <style>{styles}</style>
            <section id="hero" className="hero-bg text-white h-[calc(100vh-64px)] flex items-center justify-center">
                <div className="text-center p-8 max-w-4xl mx-auto">
                    <h1 className="text-4xl md:text-6xl font-extrabold mb-4 leading-tight">Connecting Surplus Food with Those Who Need It Most.</h1>
                    <p className="text-lg md:text-xl mb-8 text-gray-200">The seamless bridge between restaurants with excess food and the NGOs that nourish our communities.</p>
                    <div className="flex flex-col md:flex-row justify-center items-center gap-4">
                        <button className="w-full md:w-auto bg-green-500 hover:bg-green-600 text-white font-bold py-4 px-8 rounded-lg text-lg shadow-xl transition-transform transform hover:scale-105">I'm a Restaurant / Donor</button>
                        <button className="w-full md:w-auto bg-blue-500 hover:bg-blue-600 text-white font-bold py-4 px-8 rounded-lg text-lg shadow-xl transition-transform transform hover:scale-105">I'm an NGO</button>
                    </div>
                </div>
            </section>
        </>
    );
}

export default HeroSection;
