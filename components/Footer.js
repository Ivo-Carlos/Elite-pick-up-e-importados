function Footer() {
    return (
        <footer className="bg-black py-12 border-t border-white/10">
            <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-6">
                <div className="flex flex-col md:flex-row items-center gap-6">
                    <div className="flex items-center gap-3">
                        <img src="https://app.trickle.so/storage/public/images/usr_1c29bd5318000001/61132c54-660c-4497-9b30-4b864a4962c3.png" alt="Logo" className="h-8 w-auto grayscale opacity-70" />
                        <span className="text-gray-500 font-tech font-bold text-lg">ELITE <span className="text-xs font-normal">PICK-UP</span></span>
                    </div>

                    <div className="flex items-center gap-4">
                        <a href="https://www.facebook.com/epimecanicaautomotiva/?locale=pt_BR" target="_blank" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-gray-400 hover:text-white hover:bg-[var(--primary-orange)] transition-all duration-300">
                            <span className="icon-facebook text-xl"></span>
                        </a>
                        <a href="https://www.instagram.com/epimecanicaautomotiva/" target="_blank" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-gray-400 hover:text-white hover:bg-[var(--primary-orange)] transition-all duration-300">
                            <span className="icon-instagram text-xl"></span>
                        </a>
                    </div>
                </div>
                
                <div className="text-center md:text-right">
                    <p className="text-gray-600 text-sm">
                        &copy; 2026 Elite Pick-up e Importados. Todos os direitos reservados.
                    </p>
                    <p className="text-gray-700 text-xs mt-1"></p>
                </div>
            </div>
        </footer>
    );
}