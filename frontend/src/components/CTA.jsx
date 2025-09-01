import React from 'react';

function CTASection() {
    return (
        <section id="cta" className="py-20 bg-green-600 text-white">
            <div className="container mx-auto px-6 text-center">
                <h2 className="text-4xl font-extrabold mb-4">Ready to Join the Movement?</h2>
                <p className="text-lg mb-8 max-w-2xl mx-auto">Become a part of the solution to food waste and hunger in our community. Sign up today in less than two minutes.</p>
                <div className="flex flex-col md:flex-row justify-center items-center gap-4">
                     <button className="w-full md:w-auto bg-white hover:bg-gray-200 text-green-600 font-bold py-4 px-8 rounded-lg text-lg shadow-xl transition-transform transform hover:scale-105">Sign Up as a Donor</button>
                     <button className="w-full md:w-auto bg-blue-500 hover:bg-blue-600 text-white font-bold py-4 px-8 rounded-lg text-lg shadow-xl transition-transform transform hover:scale-105 border-2 border-transparent hover:border-white">Register Your NGO</button>
                </div>
            </div>
        </section>
    );
}

export default CTASection;
