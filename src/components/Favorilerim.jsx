import React from 'react';
import { motion } from 'framer-motion';
import { MdDelete } from 'react-icons/md';
import { useFavorites } from "../Context/FavoritesContext";

function Favorilerim() {
    const { favorites, toggleFavorite, addToCart } = useFavorites();

    if (favorites.length === 0) {
        return (
            <div className="w-full py-20 text-center">
                <h2 className="text-4xl font-bold text-color3 mb-8">Favorilerim</h2>
                <p className="text-2xl text-gray-600">Henüz favori ürün eklemediniz.</p>
            </div>
        );
    }

    return (
        <div className="w-full py-20">
            <div className="container mx-auto px-6">
                <h2 className="text-4xl font-bold text-color3 text-center mb-12">Favorilerim</h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12">
                    {favorites.map((product, index) => (
                        <motion.div
                            key={product.id}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1 }}
                            className="relative overflow-hidden group"
                        >
                            <img
                                src={product.img}
                                alt="Favori ürün"
                                className="w-full h-64 object-contain mt-16"
                            />
                            <div className="p-6 text-center space-y-4">
                                <p className="text-3xl font-bold text-color3">{product.price}</p>

                                <button
                                    onClick={() => addToCart(product)}
                                    className="w-full px-6 py-3 bg-color3 text-white font-semibold rounded-lg hover:bg-color1 transition"
                                >
                                    Sepete Ekle
                                </button>
                            </div>

                            <button
                                onClick={() => toggleFavorite(product)}
                                className="absolute top-4 right-4 bg-color3 text-white p-3 rounded-full opacity-0 group-hover:opacity-100 transition-all duration-300 hover:bg-color1 cursor-pointer"
                            >
                                <MdDelete className="text-2xl" />
                            </button>
                        </motion.div>
                    ))}
                </div>
            </div>
        </div>
    );
}

export default Favorilerim;