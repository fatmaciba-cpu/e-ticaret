import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import "../css/global.css";
import logo from '../image/logo.png';
import { FaCartPlus, FaBars, FaTimes } from "react-icons/fa";
import { IoSearchSharp } from "react-icons/io5";

function Header() {
    const [open, setOpen] = useState(false);

    return (
        <header className="relative w-full bg-linear-to-r from-black via-gray-950 to-emerald-950 overflow-hidden">
            <div className="flex justify-between items-center px-4 md:px-12 py-3">
                <div>
                    <img src={logo} className='w-16 h-auto' alt="Logo" />
                </div>
                <div className="hidden md:flex items-center border-b border-green-700">
                    <input
                        type="text"
                        placeholder='Ara...'
                        className='outline-none text-color2 w-80 px-2 py-1'
                    />
                    <IoSearchSharp className='text-xl cursor-pointer ml-2' />
                </div>
                <div className="md:hidden flex items-center gap-4">
                    <button className='cursor-pointer' onClick={() => setOpen(!open)}>
                        {open ? <FaTimes size={24} /> : <FaBars size={24} />}
                    </button>
                </div>
                <nav className="hidden md:flex gap-8 font-bold text-color4 items-center">
                    <Link to="/">Ana Sayfa</Link>
                    <Link to="/ürünler">Ürünler</Link>
                    <Link to="/giris">Giriş</Link>
                    <Link to="/favorilerim">Favorilerim</Link>
                    <Link to="/sepet" className="flex items-center gap-2">
                        Sepet <FaCartPlus />
                    </Link>
                </nav>
            </div>
            {open && (
                <nav className="md:hidden relative w-full bg-linear-to-r from-black via-gray-950 to-emerald-950 overflow-hidden shadow-md px-4 py-4 flex flex-col">
                    <div className='flex flex-col gap-4 font-bold'>
                        <Link to="/" onClick={() => setOpen(false)}>Ana Sayfa</Link>
                        <Link to="/ürünler" onClick={() => setOpen(false)}>Ürünler</Link>
                        <Link to="/giris" onClick={() => setOpen(false)}>Giriş</Link>
                        <Link to="/favorilerim" onClick={() => setOpen(false)}>Favorilerim</Link>
                        <Link to="/sepet" className="flex items-center gap-2" onClick={() => setOpen(false)}>
                            Sepet <FaCartPlus />
                        </Link>
                    </div>
                    <div className="flex items-center border-b border-green-700 mt-2">
                        <input
                            type="text"
                            placeholder='Ara...'
                            className='outline-none text-color2 w-full px-2 py-1'
                        />
                        <IoSearchSharp className='text-xl cursor-pointer ml-2' />
                    </div>
                </nav>
            )}
        </header>
    );
}

export default Header;
