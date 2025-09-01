import React from 'react';  

function TestimonialsSection() {
    return (
        <section id="testimonials" className="py-20 bg-white">
            <div className="container mx-auto px-6">
                <h2 className="text-3xl font-bold text-center mb-12">What Our Partners Say</h2>
                <div className="grid md:grid-cols-2 gap-12">
                    <div className="bg-gray-50 p-8 rounded-xl shadow-lg border border-gray-200">
                        <p className="text-gray-600 mb-6 italic">"FoodConnect has revolutionized how we handle surplus. What used to be waste is now a valuable community resource. The platform is incredibly intuitive and the impact is immediate."</p>
                        <div className="flex items-center">
                            <img src="https://placehold.co/50x50/ffa500/fff?text=AS" alt="Avatar" className="h-12 w-12 rounded-full mr-4" />
                            <div>
                                <p className="font-bold">Aarav Sharma</p>
                                <p className="text-sm text-gray-500">Owner, Delhi Spice House</p>
                            </div>
                        </div>
                    </div>
                    <div className="bg-gray-50 p-8 rounded-xl shadow-lg border border-gray-200">
                        <p className="text-gray-600 mb-6 italic">"Access to timely and quality food donations was always a challenge. With FoodConnect, we get notified instantly and can arrange pickups smoothly. It helps us serve so many more people."</p>
                        <div className="flex items-center">
                            <img src="https://placehold.co/50x50/3498db/fff?text=PK" alt="Avatar" className="h-12 w-12 rounded-full mr-4" />
                            <div>
                                <p className="font-bold">Priya Kapoor</p>
                                <p className="text-sm text-gray-500">Director, Seva Foundation</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default TestimonialsSection;
