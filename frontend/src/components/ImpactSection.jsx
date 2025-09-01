import React, { useEffect, useRef } from 'react';

// You can create a separate CSS file for these styles if you wish
const styles = `
    .stat-card {
        transition: transform 0.3s ease, box-shadow 0.3s ease;
    }
    .stat-card:hover {
        transform: translateY(-10px);
        box-shadow: 0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1);
    }
`;

function ImpactSection() {
    // A ref to the section itself to trigger the animation
    const sectionRef = useRef(null);

    // This hook contains all the animation logic. It runs once when the component is visible.
    useEffect(() => {
        const observer = new IntersectionObserver((entries) => {
            if (entries[0].isIntersecting) {
                const counters = sectionRef.current.querySelectorAll('.counter');
                counters.forEach(counter => {
                    animateCounter(counter);
                });
                observer.disconnect(); // Stop observing once animation has started
            }
        }, { threshold: 0.5 });

        if (sectionRef.current) {
            observer.observe(sectionRef.current);
        }

        return () => observer.disconnect(); // Cleanup on component unmount
    }, []);

    // The animation function
    const animateCounter = (counter) => {
        const target = +counter.getAttribute('data-target');
        const duration = 2000;
        const stepTime = 20;
        const totalSteps = duration / stepTime;
        const increment = target / totalSteps;
        let current = 0;

        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                clearInterval(timer);
                counter.innerText = target.toLocaleString() + '+';
            } else {
                counter.innerText = Math.ceil(current).toLocaleString();
            }
        }, stepTime);
    };

    return (
        <>
            <style>{styles}</style>
            <section id="impact" ref={sectionRef} className="py-20 bg-gray-100">
                <div className="container mx-auto px-6 text-center">
                    <h2 className="text-3xl font-bold mb-12">Our Collective Impact</h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <div className="stat-card bg-white p-8 rounded-xl shadow-lg">
                            <div className="text-5xl font-extrabold text-green-500 mb-3 counter" data-target="150000">0</div>
                            <div className="text-lg font-semibold text-gray-700">Meals Donated</div>
                        </div>
                        <div className="stat-card bg-white p-8 rounded-xl shadow-lg">
                            <div className="text-5xl font-extrabold text-blue-500 mb-3 counter" data-target="500">0</div>
                            <div className="text-lg font-semibold text-gray-700">Restaurant Partners</div>
                        </div>
                        <div className="stat-card bg-white p-8 rounded-xl shadow-lg">
                            <div className="text-5xl font-extrabold text-yellow-500 mb-3 counter" data-target="250">0</div>
                            <div className="text-lg font-semibold text-gray-700">NGOs Onboard</div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}

export default ImpactSection;
