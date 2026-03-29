function Contact() {
    return (
        <section id="contact" className="relative py-20 bg-[#0a0a0a] overflow-hidden">
            {/* Map Background visual */}
            <div className="absolute inset-0 opacity-20 pointer-events-none grayscale invert">
                 {/* Static map placeholder or iframe if requested. Using image for design consistency */}
                 <img src="https://images.unsplash.com/photo-1524661135-423995f22d0b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1774&q=80" alt="Map Background" className="w-full h-full object-cover" />
                 <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-[#0a0a0a]/80 to-transparent"></div>
            </div>

            <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-8">
                <div className="bg-[#111]/90 backdrop-blur-lg border border-white/10 rounded-2xl p-8 md:p-12 shadow-2xl max-w-4xl mx-auto">
                    <div className="grid md:grid-cols-2 gap-12">
                        <div className="space-y-8">
                            <div>
                                <h2 className="text-3xl font-bold text-white mb-2">Agende sua visita</h2>
                                <p className="text-gray-400">Seu veículo merece o melhor cuidado.</p>
                            </div>
                            
                            <ul className="space-y-6">
                                <li className="flex items-start gap-4">
                                    <div className="w-10 h-10 rounded-full bg-[var(--primary-orange)]/10 flex items-center justify-center flex-shrink-0 mt-1">
                                        <span className="icon-map-pin text-[var(--primary-orange)]"></span>
                                    </div>
                                    <div>
                                        <p className="text-white font-medium">Localização</p>
                                        <p className="text-gray-400 text-sm">Av. Bandeirantes, 3170 — Campo Grande, MS</p>
                                    </div>
                                </li>
                                <li className="flex items-start gap-4">
                                    <div className="w-10 h-10 rounded-full bg-[var(--primary-orange)]/10 flex items-center justify-center flex-shrink-0 mt-1">
                                        <span className="icon-phone text-[var(--primary-orange)]"></span>
                                    </div>
                                    <div>
                                        <p className="text-white font-medium">Telefone / WhatsApp</p>
                                        <p className="text-gray-400 text-sm">(67) 98127-4882</p>
                                    </div>
                                </li>
                                <li className="flex items-start gap-4">
                                    <div className="w-10 h-10 rounded-full bg-[var(--primary-orange)]/10 flex items-center justify-center flex-shrink-0 mt-1">
                                        <span className="icon-clock text-[var(--primary-orange)]"></span>
                                    </div>
                                    <div>
                                        <p className="text-white font-medium">Horário de Atendimento</p>
                                        <p className="text-gray-400 text-sm">Segunda a Sexta, das 08h às 18h</p>
                                    </div>
                                </li>
                            </ul>
                        </div>
                        
                        <div className="flex flex-col justify-center items-start space-y-6 border-l border-white/10 md:pl-12">
                            <h3 className="text-xl font-bold text-white">Pronto para agendar?</h3>
                            <p className="text-gray-400 text-sm leading-relaxed">
                                Atendimento rápido, diagnóstico preciso e serviço com garantia. É assim que trabalhamos desde 2009.
                            </p>
                            
                            <a href="https://wa.me/5567981274882?text=Olá, gostaria de agendar uma revisão na Elite Pick-up." 
                               target="_blank"
                               className="btn-primary w-full text-center group">
                                <span className="icon-message-circle text-xl"></span>
                                Falar no WhatsApp agora
                                <span className="icon-arrow-right group-hover:translate-x-1 transition-transform"></span>
                            </a>
                            
                            <p className="text-xs text-gray-500 text-center w-full">
                                Clique para abrir o WhatsApp Web/App diretamente.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}