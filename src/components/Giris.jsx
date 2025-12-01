import React, { useState } from 'react';
import { motion } from 'framer-motion';

function Giris() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log('Giriş yapılıyor:', { email, password });
        alert('Giriş başarılı! (Gerçek sistemde yönlendirme olur)');
    };

    return (
        <div className="min-h-screen flex items-center justify-center py-12 px-4">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="max-w-md w-full bg-color1 rounded-2xl shadow-2xl p-8"
            >
                <div className="text-center mb-8">
                    <h2 className="text-4xl font-bold text-color3">Hoş Geldiniz</h2>
                    <p className="text-color2 mt-2">Hesabınıza giriş yapın</p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                        <label className="block text-sm font-medium text-color2 mb-2">
                            E-posta Adresi
                        </label>
                        <input
                            type="email"
                            required
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-color3 focus:border-transparent outline-none transition"
                            placeholder="ornek@mail.com"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-color2 mb-2">
                            Şifre
                        </label>
                        <input
                            type="password"
                            required
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-color3 focus:border-transparent outline-none transition"
                            placeholder="••••••••"
                        />
                    </div>

                    <div className="flex items-center justify-between">
                        <label className="flex items-center">
                            <input type="checkbox" className="w-4 h-4 text-color3 rounded cursor-pointer" />
                            <span className="ml-2 text-sm text-color2">Beni hatırla</span>
                        </label>
                        <a href="#" className="text-sm text-color3 hover:text-color4 transition">
                            Şifremi unuttum?
                        </a>
                    </div>

                    <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        type="submit"
                        className="w-full py-4 bg-color3 text-white font-bold text-lg rounded-lg hover:bg-color1 transition shadow-lg cursor-pointer"
                    >
                        Giriş Yap
                    </motion.button>
                </form>

                <div className="mt-8 text-center">
                    <p className="text-color2">
                        Hesabınız yok mu?{' '}
                        <a href="#" className="text-color3 font-bold hover:text-color4 transition">
                            Kayıt Ol
                        </a>
                    </p>
                </div>
            </motion.div>
        </div>
    );
}

export default Giris;