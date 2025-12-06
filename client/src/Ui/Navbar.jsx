import React, { useState } from 'react';

const Navbar = () => {
    const [open, setOpen] = useState(false);

    return (
        <div className=''>
            <div className="bg-[#30809b5e] h-[50px] rounded-4xl md:ml-[300px] md:mr-[340px] ml-2 mr-2 ">
                <div className="flex flex-wrap justify-between items-center h-[50px] pl-5 pr-2 max-w-6xl mx-auto">
                    <div className="logo font-semibold md:text-[20px]">
                        BookStore
                    </div>

                    <div className="links flex gap-7 font-mono md:flex hidden md:text-[18px]">
                        <a href="/">Home</a>
                        <a href="/ViewAllBook">View</a>
                        <a href="/AddBook">AddBook</a>
                    </div>

                    <div className="log font-semibold md:flex hidden pr-2">
                        <a href="/Login">Login/Register</a>
                    </div>

                    <button className="md:hidden lg:hidden" onClick={() => setOpen(!open)}>
                        ☰
                    </button>

                    {open && (
                        
                        <div className="md:hidden text-center absolute top-[100px] left-0 w-6/7 ml-7 bg-[#30749b] rounded-2xl p-5">
                            <div className="links flex flex-col gap-4 font-mono text-[17px] items-center">
                                <a href="/">Home</a>
                                <a href="/ViewAllBook">View</a>
                                <a href="/AddBook">AddBook</a>
                                <div className="log font-semibold text-[15px]">
                                    <a href="/Login">Login/Register</a>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}

export default Navbar;
