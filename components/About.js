function About() {
    const logoUrl = "https://app.trickle.so/storage/public/images/usr_1c29bd5318000001/61132c54-660c-4497-9b30-4b864a4962c3.png";

    return (
        <section id="about" className="section-padding bg-[#111] relative overflow-hidden">
             {/* Background decorative elements */}
             <div className="absolute top-0 right-0 w-full h-full opacity-5 pointer-events-none">
                <div className="absolute right-0 top-1/4 w-96 h-96 bg-[var(--primary-orange)] rounded-full blur-[150px]"></div>
            </div>

            <div className="max-w-7xl mx-auto relative z-10">
                <div className="grid md:grid-cols-2 gap-16 items-center">
                    <div className="order-2 md:order-1 flex justify-center">
                         {/* Interactive Logo Container */}
                         <div className="relative group perspective-1000">
                            {/* Glow effect behind */}
                            <div className="absolute inset-0 bg-[var(--primary-orange)]/20 blur-3xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
                            
                            {/* Card container with 3D tilt-like hover effect */}
                            <div className="relative w-full max-w-md aspect-square flex items-center justify-center p-8 
                                          bg-gradient-to-br from-white/5 to-transparent border border-white/10 rounded-2xl 
                                          transform transition-all duration-500 ease-out
                                          group-hover:scale-105 group-hover:-rotate-2 group-hover:shadow-2xl group-hover:shadow-[var(--primary-orange)]/10">
                                
                                {/* The Logo itself */}
                                <img 
                                    src={logoUrl} 
                                    alt="Elite Pick-up Logo" 
                                    className="w-3/4 h-auto object-contain drop-shadow-2xl filter brightness-110 
                                               transform transition-transform duration-700 group-hover:scale-110 group-hover:rotate-3" 
                                />
                                
                                {/* Decorative tech lines */}
                                <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-[var(--primary-orange)] opacity-50 rounded-tl-lg group-hover:opacity-100 transition-opacity"></div>
                                <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-[var(--primary-orange)] opacity-50 rounded-br-lg group-hover:opacity-100 transition-opacity"></div>
                            </div>

                            {/* Floating badge */}
                            <div className="absolute -bottom-6 -right-6 bg-[var(--primary-orange)] text-white px-6 py-3 rounded-lg shadow-xl 
                                          transform translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 delay-100">
                                <span className="font-bold font-tech text-lg">SINCE 2009</span>
                            </div>
                         </div>
                    </div>
                    
                    <div className="order-1 md:order-2">
                        <span className="text-[var(--primary-orange)] font-bold tracking-widest uppercase text-sm mb-2 block">Nossa História</span>
                        <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">Mais de uma década de história.<br/>Zero margem para o improviso.</h2>
                        <div className="space-y-4 text-gray-400 text-lg leading-relaxed">
                            <p>
                                A <strong>Elite Pick-up e Importados</strong> nasceu da paixão por mecânica e do compromisso inegociável com a qualidade. O que começou em 2009 como uma pequena oficina, hoje é referência tecnológica em Campo Grande.
                            </p>
                            <p>
                                Vimos a evolução dos motores, do carburador à injeção direta de alta pressão. E evoluímos junto.
                            </p>
                            <p>
                                Nosso objetivo nunca mudou: <strong>entregar o seu veículo melhor do que ele chegou.</strong>
                            </p>
                        </div>
                        
                        <div className="mt-8 flex gap-8">
                            <div className="text-center">
                                <span className="block text-4xl font-bold text-white font-tech">10+</span>
                                <span className="text-xs text-gray-500 uppercase tracking-wider">Anos de Experiência</span>
                            </div>
                            <div className="text-center">
                                <span className="block text-4xl font-bold text-white font-tech">15k+</span>
                                <span className="text-xs text-gray-500 uppercase tracking-wider">Veículos Atendidos</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}