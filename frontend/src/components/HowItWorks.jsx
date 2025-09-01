import React from 'react';

function HowItWorksSection() {
    return (
        <section id="how-it-works" className="py-20 bg-white">
            <div className="container mx-auto px-6 text-center">
                <h2 className="text-3xl font-bold mb-2">Making a Difference is Easy</h2>
                <p className="text-gray-600 mb-12 max-w-2xl mx-auto">We've simplified the process of donating and receiving food. Follow three simple steps based on who you are.</p>
                <div className="grid md:grid-cols-2 gap-12">
                    {/* For Donors */}
                    <div className="text-left p-8 bg-gray-50 rounded-xl shadow-lg border border-gray-200">
                        <h3 className="text-2xl font-bold text-green-600 mb-6">For Restaurants & Donors</h3>
                        <div className="space-y-6">
                            <div className="flex items-start">
                                <div className="bg-green-500 text-white rounded-full h-8 w-8 flex items-center justify-center font-bold mr-4 flex-shrink-0">1</div>
                                <div>
                                    <h4 className="font-semibold text-lg">List Surplus Food</h4>
                                    <p className="text-gray-600">In just a few clicks, post details about your available surplus food.</p>
                                </div>
                            </div>
                            <div className="flex items-start">
                                <div className="bg-green-500 text-white rounded-full h-8 w-8 flex items-center justify-center font-bold mr-4 flex-shrink-0">2</div>
                                <div>
                                    <h4 className="font-semibold text-lg">Get Matched with an NGO</h4>
                                    <p className="text-gray-600">Our system instantly notifies nearby verified NGOs.</p>
                                </div>
                            </div>
                            <div className="flex items-start">
                                <div className="bg-green-500 text-white rounded-full h-8 w-8 flex items-center justify-center font-bold mr-4 flex-shrink-0">3</div>
                                <div>
                                    <h4 className="font-semibold text-lg">Coordinate a Pickup</h4>
                                    <p className="text-gray-600">The NGO arranges a convenient pickup time. Done!</p>
                                </div>
                            </div>
                        </div>
                    </div>
                    {/* For NGOs */}
                    <div className="text-left p-8 bg-gray-50 rounded-xl shadow-lg border border-gray-200">
                        <h3 className="text-2xl font-bold text-blue-600 mb-6">For NGOs</h3>
                        <div className="space-y-6">
                            <div className="flex items-start">
                                <div className="bg-blue-500 text-white rounded-full h-8 w-8 flex items-center justify-center font-bold mr-4 flex-shrink-0">1</div>
                                <div>
                                    <h4 className="font-semibold text-lg">Browse Donations</h4>
                                    <p className="text-gray-600">Receive real-time alerts or browse a map of available donations.</p>
                                </div>
                            </div>
                            <div className="flex items-start">
                                <div className="bg-blue-500 text-white rounded-full h-8 w-8 flex items-center justify-center font-bold mr-4 flex-shrink-0">2</div>
                                <div>
                                    <h4 className="font-semibold text-lg">Claim Food You Need</h4>
                                    <p className="text-gray-600">See all the details and claim a donation with a single click.</p>
                                </div>
                            </div>
                            <div className="flex items-start">
                                <div className="bg-blue-500 text-white rounded-full h-8 w-8 flex items-center justify-center font-bold mr-4 flex-shrink-0">3</div>
                                <div>
                                    <h4 className="font-semibold text-lg">Collect & Distribute</h4>
                                    <p className="text-gray-600">Pick up the food and continue your vital work.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default HowItWorksSection;
