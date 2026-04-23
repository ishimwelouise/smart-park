import { Link } from "react-router-dom";

function Home() {
    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-900 via-blue-800 to-indigo-900">
            <nav className="bg-emerald-800/90 backdrop-blur-md shadow-xl fixed w-full z-50 py-4 px-6">
                <div className="max-w-6xl mx-auto flex justify-center items-center gap-4">
                    <Link
                        to="/"
                        className="px-6 py-3 bg-emerald-700 hover:bg-emerald-600 text-emerald-100 hover:text-white font-bold rounded-2xl shadow-xl transition-all duration-300 transform hover:scale-105 border border-emerald-600"
                    >
                        🏠 Home
                    </Link>
                    <Link
                        to="/login"
                        className="px-6 py-3 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-2xl shadow-xl transition-all duration-300 transform hover:scale-105"
                    >
                        🔑 Login
                    </Link>
                    <Link
                        to="/register"
                        className="px-6 py-3 bg-emerald-500 hover:bg-emerald-400 text-white font-bold rounded-2xl shadow-xl transition-all duration-300 transform hover:scale-105"
                    >
                        📝 Register
                    </Link>
                </div>
            </nav>

            <div className="pt-24 pb-12 px-4 sm:px-6 lg:px-8">
                <div className="max-w-4xl mx-auto text-center">
                    <h1 className="text-5xl md:text-7xl font-black bg-gradient-to-r from-blue-200 to-white bg-clip-text text-transparent mb-8 drop-shadow-2xl">
                        SmartPark EPMS
                    </h1>
                    <p className="text-xl md:text-2xl text-blue-100 mb-12 max-w-2xl mx-auto leading-relaxed drop-shadow-lg">
                        Complete Employee Payroll Management System for SmartPark
                    </p>

                    <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto mb-16">
                        <div className="bg-blue-800/80 backdrop-blur-xl rounded-3xl p-8 shadow-2xl hover:scale-105 transition-all duration-500 border border-blue-700 hover:border-blue-600">
                            <div className="text-4xl mb-4 text-blue-300">👥</div>
                            <h3 className="text-2xl font-bold text-blue-100 mb-4">Employee Management</h3>
                            <p className="text-blue-200">Full CRUD operations for employees and departments</p>
                        </div>
                        <div className="bg-blue-800/80 backdrop-blur-xl rounded-3xl p-8 shadow-2xl hover:scale-105 transition-all duration-500 border border-blue-700 hover:border-blue-600">
                            <div className="text-4xl mb-4 text-blue-300">💰</div>
                            <h3 className="text-2xl font-bold text-blue-100 mb-4">Payroll & Reports</h3>
                            <p className="text-blue-200">Salary management with CSV export and monthly reports</p>
                        </div>
                    </div>

                    <div className="space-y-4 max-w-md mx-auto">
                        <Link
                            to="/register"
                            className="block w-full bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-500 hover:to-blue-400 text-white font-bold py-4 px-8 rounded-3xl text-lg shadow-2xl hover:shadow-3xl transition-all duration-300 transform hover:-translate-y-1 mx-auto max-w-md"
                        >
                            🚀 Get Started - Register
                        </Link>
                        <Link
                            to="/login"
                            className="block w-full bg-blue-700 hover:bg-blue-600 backdrop-blur-xl text-blue-100 font-bold py-4 px-8 rounded-2xl text-lg border-2 border-blue-600 hover:border-blue-500 transition-all duration-300 mx-auto max-w-md"
                        >
                            🔑 Login
                        </Link>
                    </div>

                    <div className="mt-20 text-blue-300">
                        <p className="text-lg">Ready to manage SmartPark payroll? <span className="font-bold text-white">Start now!</span></p>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Home;

