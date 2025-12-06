import React from 'react';

const Footer = () => {
    return (
        <footer className="bg-[#0d0d0eec] text-white py-8">
            <div className="max-w-6xl mx-auto text-center">
                <h2 className="text-xl font-semibold">BookStore</h2>
                <p className="mt-2 text-gray-400">
                    Your favorite place to Store books online.
                </p>

                <p className="mt-4 text-sm text-gray-200 flex items-center justify-center">
                    <span className="mr-1">❣️</span>
                    from <span className="mx-1 font-semibold text-white">Sristhi</span>
                    © 2025 BookStore. All Rights Reserved.
                </p>

            </div>
        </footer>
    );
};

export default Footer;
