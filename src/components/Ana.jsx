import React from "react";
import { motion } from "framer-motion";
import koltuk from "../image/koltuk.png";

function Ana() {
    return (
        <div className="relative w-full overflow-hidden">
            <div className="absolute inset-0">
                <motion.div
                    animate={{
                        x: [0, 100, 0],
                        y: [0, -100, 0],
                    }}
                    transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                    className="absolute top-10 -left-52 w-96 h-96 bg-emerald-600 rounded-full mix-blend-multiply filter blur-3xl opacity-30"
                />
                <motion.div
                    animate={{
                        x: [0, -120, 0],
                        y: [0, 80, 0],
                    }}
                    transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
                    className="absolute bottom-0 -right-52 w-96 h-96 bg-green-700 rounded-full mix-blend-multiply filter blur-3xl opacity-25"
                />
            </div>

            <div className="container mx-auto px-4 sm:px-6 lg:px-8 h-screen flex flex-col justify-center relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center max-w-7xl mx-auto w-full">
                    <motion.div
                        initial={{ opacity: 0, x: -120 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 1.4, ease: "easeOut" }}
                        className="flex justify-center lg:justify-end order-2 lg:order-1"
                    >
                        <img
                            src={koltuk}
                            alt="Premium Koltuk"
                            className="w-full max-w-sm sm:max-w-md lg:max-w-lg xl:max-w-2xl drop-shadow-2xl object-contain filter brightness-110"
                        />
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 120 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 1.4, ease: "easeOut", delay: 0.3 }}
                        className="text-center lg:text-left order-1 lg:order-2"
                    >
                        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-extrabold leading-tight">
                            <motion.span
                                initial={{ opacity: 0, y: 50 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 1, delay: 0.6 }}
                                className="block text-emerald-400 mt-4 text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold"
                            >
                                KALİTELİ
                            </motion.span>
                            <motion.span
                                initial={{ opacity: 0, y: 50 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 1, delay: 0.8 }}
                                className="block text-white mt-2"
                            >
                                MOBİLYA
                            </motion.span>
                            <motion.span
                                initial={{ opacity: 0, y: 50 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 1, delay: 1 }}
                                className="block text-emerald-400 mt-4 text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold"
                            >
                                KONFORLU HAYAT
                            </motion.span>
                        </h1>
                    </motion.div>
                </div>

                <motion.p
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1.2, delay: 1.4 }}
                    className="text-center text-emerald-200 text-lg sm:text-xl lg:text-2xl mt-16 lg:mt-24 max-w-4xl mx-auto px-6 font-light tracking-wide"
                >
                    Zarafetin ve konforun buluştuğu eşsiz tasarımlar ile evinize değer katıyoruz.
                </motion.p>
            </div>
            <motion.div
                animate={{ opacity: [0.4, 1, 0.4] }}
                transition={{ duration: 4, repeat: Infinity }}
                className="absolute bottom-0 left-0 right-0 h-1 bg-linear-to-r from-transparent via-emerald-500 to-transparent"
            />
        </div>
    );
}

export default Ana;