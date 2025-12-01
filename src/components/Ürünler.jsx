import React from 'react';
import { motion } from "framer-motion";
import { MdFavoriteBorder, MdOutlineFavorite } from "react-icons/md";
import sandalye1 from "../image/sandalye1.png";
import sandalye2 from "../image/sandalye2.png";
import sandalye3 from "../image/sandalye3.png";
import masa1 from "../image/masa1.png";
import masa2 from "../image/masa2.png";
import masa3 from "../image/masa3.png";
import saksı from "../image/saksı.png";
import saksı1 from "../image/saksı1.png";
import saksı2 from "../image/saksı2.png";
import { useFavorites } from "../Context/FavoritesContext";
import { useCart } from "../context/CartContext";

const sandalyeProducts = [
    { id: 1, img: sandalye1, price: "1.000₺" },
    { id: 2, img: sandalye2, price: "2.000₺" },
    { id: 3, img: sandalye3, price: "1.200₺" },
];
const masaProducts = [
    { id: 4, img: masa1, price: "15.500₺" },
    { id: 5, img: masa2, price: "18.700₺" },
    { id: 6, img: masa3, price: "20.000₺" },
];
const saksiProducts = [
    { id: 7, img: saksı, price: "500₺" },
    { id: 8, img: saksı1, price: "700₺" },
    { id: 9, img: saksı2, price: "1.000₺" },
];

function Ürünler() {
    const { favorites, toggleFavorite, cart, addToCart, removeFromCart } = useFavorites();
    const renderProducts = (productsArray, isMasa = false, isSaksi = false) => (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12 lg:gap-16 mt-10">
            {productsArray.map(product => {
                const isFavorite = favorites.some(p => p.id === product.id);

                return (
                    <motion.div
                        key={product.id}
                        initial={{ opacity: 0, y: -50 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1, delay: product.id * 0.1 }}
                        className="flex flex-col items-center relative"
                    >
                        <button
                            onClick={() => toggleFavorite(product)}
                            className="absolute top-0 right-5 z-10 cursor-pointer"
                        >
                            {isFavorite ? (
                                <MdOutlineFavorite className="text-4xl text-color3 transition-all duration-300" />
                            ) : (
                                <MdFavoriteBorder className="text-4xl text-white transition-all duration-300" />
                            )}
                        </button>

                        <img
                            src={product.img}
                            alt="Ürün"
                            className={
                                isMasa
                                    ? "w-[260px] h-[260px] object-contain drop-shadow-2xl"
                                    : isSaksi
                                        ? "w-[200px] h-[200px] object-contain drop-shadow-2xl"
                                        : "w-[220px] h-[240px] object-contain drop-shadow-2xl"
                            }
                        />

                        <motion.p
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            transition={{ duration: 0.8, delay: 0.4 }}
                            className="text-color3 text-3xl font-bold mt-5"
                        >
                            {product.price}
                        </motion.p>
                        <button
                            onClick={() => addToCart(product)}
                            className="mt-4 px-8 py-3 bg-color3 text-white font-semibold rounded-lg hover:bg-color1 cursor-pointer transition"
                        >
                            Sepete Ekle
                        </button>
                    </motion.div>
                );
            })}
        </div>
    );

    return (
        <div className="w-full py-20">
            <div className="container mx-auto px-6">
                <h2 className="text-3xl font-bold text-color3 mb-5 text-center">Sandalyeler</h2>
                {renderProducts(sandalyeProducts)}
                <h2 className="text-3xl font-bold text-color3 mt-20 mb-5 text-center">Masalar</h2>
                {renderProducts(masaProducts, true)}
                <h2 className="text-3xl font-bold text-color3 mt-20 mb-5 text-center">Dekoratif Saksılar</h2>
                {renderProducts(saksiProducts, false, true)}
            </div>
        </div>
    );
}

export default Ürünler;