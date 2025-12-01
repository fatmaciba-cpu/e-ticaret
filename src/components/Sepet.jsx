import React from 'react';
import { motion } from 'framer-motion';
import { MdDelete } from 'react-icons/md';
import { useCart } from '../context/CartContext';

function Sepet() {
    const { cart, removeFromCart, clearCart } = useCart();

    if (cart.length === 0) {
        return (
            <div className="min-h-screen py-20 text-center">
                <h2 className="text-4xl font-bold text-color3 mb-8">Sepetiniz Boş</h2>
                <p className="text-xl text-gray-600">Henüz ürün eklemediniz.</p>
            </div>
        );
    }

    const totalPrice = cart.reduce((total, item) => total + parseFloat(item.price.replace('₺', '').replace('.', '')) * item.quantity, 0);

    return (
        <div className="min-h-screen py-20">
            <div className="container mx-auto px-6">
                <h2 className="text-4xl font-bold text-color3 text-center mb-12">Sepetim</h2>

                <div className="grid gap-6 max-w-4xl mx-auto">
                    {cart.map((item, index) => (
                        <motion.div
                            key={item.id}
                            initial={{ opacity: 0, x: -50 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: index * 0.1 }}
                            className="p-6 flex items-center gap-6 relative"
                        >
                            <img src={item.img} alt="Ürün" className="w-32 h-32 object-contain" />
                            <div className="flex-1">
                                <p className="text-2xl font-bold text-color3">{item.price}</p>
                                <p className="text-color2">Adet: {item.quantity}</p>
                            </div>
                            <button
                                onClick={() => removeFromCart(item.id)}
                                className="absolute top-4 right-4 text-color3 hover:text-color1 cursor-pointer"
                            >
                                <MdDelete className="text-3xl" />
                            </button>
                        </motion.div>
                    ))}
                </div>

                <div className="text-center mt-12">
                    <p className="text-3xl font-bold text-color3">
                        Toplam: {totalPrice.toLocaleString()}₺
                    </p>
                    <button className="mt-6 px-12 py-4 bg-color3 text-white text-xl font-bold rounded-lg hover:bg-color1 transition cursor-pointer">
                        Satın Al
                    </button>
                </div>
            </div>
        </div>
    );
}

export default Sepet