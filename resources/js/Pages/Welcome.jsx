import { Head, Link } from '@inertiajs/react';

export default function Welcome({ auth }) {
    return (
        <>
            <Head title="CV Builder - Craft Your Perfect Resume" />
            <div className="bg-gradient-to-br from-blue-50 to-indigo-100 text-gray-900 dark:bg-gradient-to-br dark:from-gray-900 dark:to-gray-800 dark:text-gray-100 min-h-screen flex flex-col">
                <header className="relative z-10 flex items-center justify-between px-6 py-4 lg:px-8">
                    <div className="flex items-center">
                      <img
                            src="/assets/images/cvtron.png"
                            alt="CVtron Logo"
                            className="h-10 w-50 object-contain"
                        />
                        {/* <h1 className="ml-3 text-2xl font-bold">CVTRON</h1> */}
                    </div>
                    <nav className="flex space-x-4">
                        {auth.user ? (
                            <Link
                                href={route('dashboard')}
                                className="rounded-md px-4 py-2 bg-indigo-600 text-white hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition"
                            >
                                Dashboard
                            </Link>
                        ) : (
                            <>
                                <Link
                                    href={route('login')}
                                    className="rounded-md px-4 py-2 text-indigo-600 ring-1 ring-indigo-600 hover:text-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:text-indigo-400 dark:ring-indigo-400 dark:hover:text-indigo-300 transition"
                                >
                                    Log in
                                </Link>
                                <Link
                                    href={route('register')}
                                    className="rounded-md px-4 py-2 bg-indigo-600 text-white hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition"
                                >
                                    Get Started
                                </Link>
                            </>
                        )}
                    </nav>
                </header>

                <main className="flex-1 flex flex-col items-center justify-center px-6 lg:px-8 relative overflow-hidden">
                    {/* 3D Animated Background Element */}
                    <div className="absolute inset-0 z-0 pointer-events-none">
                        <div className="animate-float absolute top-10 left-20 w-32 h-32 bg-indigo-200 rounded-full opacity-20 blur-xl transform-style-preserve-3d"></div>
                        <div className="animate-float-delayed absolute bottom-20 right-20 w-48 h-48 bg-blue-200 rounded-full opacity-20 blur-xl transform-style-preserve-3d"></div>
                        <div className="animate-rotate-3d absolute top-1/2 left-1/2 w-64 h-64 bg-gradient-to-r from-indigo-300 to-blue-300 rounded-lg opacity-10 blur-2xl transform -translate-x-1/2 -translate-y-1/2"></div>
                    </div>

                    <div className="relative z-10 text-center max-w-4xl">
                        <h2 className="text-5xl font-extrabold tracking-tight sm:text-6xl animate-fade-in">
                            Build World-Class CVs in Minutes
                        </h2>
                        <p className="mt-6 text-xl leading-8 animate-fade-in-delayed">
                            Create tailored resumes for multiple career paths. Reuse global content from our library, customize for any tech stack, and let our AI agent handle the heavy lifting.
                        </p>
                        <div className="mt-10 flex justify-center space-x-4">
                            <Link
                                href={route('register')}
                                className="rounded-md px-6 py-3 bg-indigo-600 text-white font-semibold hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 shadow-lg transform hover:scale-105 transition-transform duration-300"
                            >
                                Start Building Now
                            </Link>
                            <button
                                className="rounded-md px-6 py-3 bg-white text-indigo-600 ring-1 ring-indigo-600 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-indigo-500 shadow-lg transform hover:scale-105 transition-transform duration-300 dark:bg-gray-800 dark:text-indigo-400 dark:ring-indigo-400 dark:hover:bg-gray-700"
                            >
                                Learn More
                            </button>
                        </div>
                    </div>

                    {/* Feature Sections */}
                    <div className="mt-20 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3 max-w-7xl w-full relative z-10">
                        <div className="p-6 bg-white rounded-lg shadow-xl ring-1 ring-gray-200 transform hover:rotate-y-12 transition-transform duration-500 dark:bg-gray-800 dark:ring-gray-700 animate-fade-in">
                            <h3 className="text-2xl font-semibold">Multiple Career Paths</h3>
                            <p className="mt-4 text-gray-600 dark:text-gray-400">
                                Craft CVs optimized for different roles and industries with ease.
                            </p>
                        </div>
                        <div className="p-6 bg-white rounded-lg shadow-xl ring-1 ring-gray-200 transform hover:rotate-y-12 transition-transform duration-500 dark:bg-gray-800 dark:ring-gray-700 animate-fade-in-delayed">
                            <h3 className="text-2xl font-semibold">Content Library</h3>
                            <p className="mt-4 text-gray-600 dark:text-gray-400">
                                Reuse pre-built sections and phrases that fit various career stacks.
                            </p>
                        </div>
                        <div className="p-6 bg-white rounded-lg shadow-xl ring-1 ring-gray-200 transform hover:rotate-y-12 transition-transform duration-500 dark:bg-gray-800 dark:ring-gray-700 animate-fade-in-extra-delayed">
                            <h3 className="text-2xl font-semibold">AI Assistance</h3>
                            <p className="mt-4 text-gray-600 dark:text-gray-400">
                                Get instant help from our AI to polish and complete your CV quickly.
                            </p>
                        </div>
                    </div>
                </main>

                <footer className="py-6 text-center text-sm text-gray-500 dark:text-gray-400">
                    © 2026 CV Builder. All rights reserved.
                </footer>
            </div>

            <style jsx>{`
                @keyframes fade-in {
                    from { opacity: 0; transform: translateY(20px); }
                    to { opacity: 1; transform: translateY(0); }
                }
                .animate-fade-in {
                    animation: fade-in 1s ease-out;
                }
                .animate-fade-in-delayed {
                    animation: fade-in 1.2s ease-out;
                }
                .animate-fade-in-extra-delayed {
                    animation: fade-in 1.4s ease-out;
                }
                @keyframes float {
                    0% { transform: translateZ(0) translateY(0); }
                    50% { transform: translateZ(50px) translateY(-20px); }
                    100% { transform: translateZ(0) translateY(0); }
                }
                .animate-float {
                    animation: float 6s ease-in-out infinite;
                    perspective: 1000px;
                }
                .animate-float-delayed {
                    animation: float 6s ease-in-out infinite 2s;
                }
                @keyframes rotate-3d {
                    0% { transform: rotateY(0deg); }
                    100% { transform: rotateY(360deg); }
                }
                .animate-rotate-3d {
                    animation: rotate-3d 20s linear infinite;
                    transform-style: preserve-3d;
                }
                .transform-style-preserve-3d {
                    transform-style: preserve-3d;
                }
                .hover\\:rotate-y-12:hover {
                    transform: perspective(1000px) rotateY(12deg);
                }
            `}</style>
        </>
    );
}