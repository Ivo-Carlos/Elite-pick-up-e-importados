function Hero() {
    // Using one of the provided car images as background, darkened
    const bgImage = "https://app.trickle.so/storage/public/images/usr_1c29bd5318000001/348fb0b1-0696-408c-bc26-cc00069c92ab.jpeg"; // Amarok

    return (
        <section id="home" className="relative min-h-screen flex items-center overflow-hidden">
            {/* Background Image with Overlay */}
            <div className="absolute inset-0 z-0">
                <img src={bgImage} alt="Background" className="w-full h-full object-cover transform scale-x-[-1]" />
                <div className="absolute inset-0 bg-gradient-to-r from-black via-black/90 to-black/60"></div>
                {/* Texture overlay */}
                <div className="absolute inset-0 opacity-20" style={{backgroundImage: 'radial-gradient(circle at 2px 2px, rgba(255,255,255,0.15) 1px, transparent 0)', backgroundSize: '24px 24px'}}></div>
            </div>

            <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full pt-48 md:pt-52">
                <div className="grid md:grid-cols-2 gap-12 items-center">
                    <div className="space-y-8 animate-fade-in-up">
                        <h1 className="text-4xl md:text-6xl font-bold text-white leading-tight">
                            Mais de uma década cuidando do que há de <span className="text-transparent bg-clip-text bg-gradient-to-r from-gray-100 to-gray-500">mais robusto</span> nas estradas.
                        </h1>
                        
                        <p className="text-gray-400 text-lg md:text-xl max-w-lg leading-relaxed border-l-4 border-[var(--primary-orange)] pl-6">
                            Desde 2009, a Elite Pick-up e Importados é referência em mecânica especializada para caminhonetes e importados em Campo Grande.
                        </p>

                        <div className="flex flex-col sm:flex-row gap-4 pt-4">
                            <a href="https://wa.me/5567981274882?text=Olá, gostaria de agendar uma revisão na Elite Pick-up." 
                               target="_blank" 
                               className="btn-primary">
                                <span className="icon-message-circle text-xl"></span>
                                Agendar no WhatsApp
                            </a>
                            <a href="#services" className="btn-outline border-gray-600 text-gray-300 hover:bg-white hover:text-black hover:border-white">
                                Conhecer Serviços
                            </a>
                        </div>
                        
                        <div className="pt-8 flex items-center gap-6 text-sm text-gray-500 font-medium">
                            <div className="flex items-center gap-2">
                                <span className="icon-shield-check text-[var(--primary-orange)]"></span>
                                Garantia Certificada
                            </div>
                            <div className="flex items-center gap-2">
                                <span className="icon-wrench text-[var(--primary-orange)]"></span>
                                Peças Originais
                            </div>
                        </div>
                    </div>

                    {/* Right side visual - perhaps the Engine or abstract high tech look */}
                    <div className="hidden md:block relative h-full min-h-[500px]">
                        {/* We use a decorative composition here */}
                         <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-[var(--primary-orange)]/20 blur-[120px] rounded-full pointer-events-none"></div>
                         
                         {/* Card floating */}
                         <div className="relative z-10 bg-white/5 backdrop-blur-md border border-white/10 p-6 rounded-2xl max-w-sm ml-auto mt-20 transform rotate-3 hover:rotate-0 transition-transform duration-500">
                            <div className="flex items-center gap-4 mb-4">
                                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-gray-700 to-black flex items-center justify-center border border-gray-600">
                                    <span className="icon-star text-[var(--primary-orange)]"></span>
                                </div>
                                <div>
                                    <h3 className="font-bold text-white">Excelência</h3>
                                    <p className="text-xs text-gray-400">Padrão Concessionária</p>
                                </div>
                            </div>
                            <div className="h-1 w-full bg-gray-700 rounded-full overflow-hidden mb-2">
                                <div className="h-full bg-[var(--primary-orange)] w-[98%]"></div>
                            </div>
                            <p className="text-right text-xs text-[var(--primary-orange)] font-bold">98% Satisfação</p>
                         </div>
                    </div>
                </div>
            </div>
            
            {/* Scroll Indicator */}
            <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex flex-col items-center animate-bounce">
                <span className="text-[10px] uppercase tracking-widest text-gray-500 mb-2">Role para baixo</span>
                <span className="icon-chevron-down text-gray-500"></span>
            </div>
        </section>
    );
}