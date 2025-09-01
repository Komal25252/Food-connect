
function Header() {
    return (
        <header className="bg-white shadow-md fixed w-full z-10">
            <nav className="container mx-auto px-6 py-4 flex justify-between items-center">
                <div className="text-2xl font-bold text-green-600">FoodConnect</div>
                <div className="hidden md:flex items-center space-x-6">
                    <a href="#how-it-works" className="text-gray-600 hover:text-green-600">How It Works</a>
                    <a href="#impact" className="text-gray-600 hover:text-green-600">Our Impact</a>
                    <a href="#testimonials" className="text-gray-600 hover:text-green-600">Testimonials</a>
                </div>
                <div className="flex items-center space-x-3">
                    <button className="text-gray-600 hover:text-green-600 font-semibold py-2 px-4 rounded-lg transition-colors">Log In </button>
                    <button className="bg-green-500 hover:bg-green-600 text-white font-bold py-2 px-4 rounded-lg shadow-lg transition-transform transform hover:scale-105">Sign Up</button>
                </div>
            </nav>
        </header>
    );
}

export default Header;
