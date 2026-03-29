function Services() {
    const services = [
        {
            icon: "icon-move-3d", // Alignment
            title: "Alinhamento",
            desc: "Geometria corrigida. Rodas em equilíbrio. Direção segura. Eliminamos vibrações e garantimos a estabilidade total."
        },
        {
            icon: "icon-droplets", // Oil
            title: "Troca de Óleo e Câmbio",
            desc: "Lubrificação de alta performance. Utilizamos óleos e fluídos selecionados para máxima longevidade do motor."
        },
        {
            icon: "icon-activity", // Suspension
            title: "Suspensão e Freios",
            desc: "Conforto e segurança em cada curva. Diagnóstico completo de amortecedores, buchas e sistema de frenagem."
        },
        {
            icon: "icon-scan-search", // Scanner
            title: "Injeção e Diagnóstico",
            desc: "Scanner automotivo de última geração. A tecnologia do seu veículo nas mãos certas para diagnósticos precisos."
        },
        {
            icon: "icon-cog", // Engine
            title: "Motor e Mecânica",
            desc: "Potência, economia e longevidade. Cuidamos do coração do seu veículo, do cabeçote ao virabrequim."
        },
        {
            icon: "icon-clipboard-check", // Review
            title: "Revisão Completa",
            desc: "O check-up geral que seu veículo precisa. De ponta a ponta, verificamos mais de 50 itens de segurança."
        }
    ];

    return (
        <section id="services" className="section-padding bg-[#0f0f0f] relative border-t border-white/5">
            <div className="max-w-7xl mx-auto">
                <div className="text-center mb-16">
                    <span className="text-[var(--primary-orange)] font-bold tracking-widest uppercase text-sm mb-2 block">Nossa Expertise</span>
                    <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">Expertise completa para o seu veículo</h2>
                    <p className="text-gray-400 max-w-2xl mx-auto text-lg">
                        Cada serviço executado com precisão, equipamentos de ponta e profissionais certificados.
                    </p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {services.map((service, index) => (
                        <div key={index} className="group p-8 rounded-xl bg-[#1a1a1a] border border-white/5 hover:border-[var(--primary-orange)]/50 transition-all duration-300 hover:shadow-2xl hover:shadow-[var(--primary-orange)]/10 hover:-translate-y-1 relative overflow-hidden">
                            {/* Hover Effect Background */}
                            <div className="absolute inset-0 bg-gradient-to-br from-[var(--primary-orange)]/0 to-[var(--primary-orange)]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                            
                            <div className="relative z-10">
                                <div className="w-14 h-14 bg-[#2a2a2a] rounded-lg flex items-center justify-center mb-6 group-hover:bg-[var(--primary-orange)] transition-colors duration-300">
                                    <span className={`${service.icon} text-3xl text-[var(--primary-orange)] group-hover:text-white transition-colors duration-300`}></span>
                                </div>
                                <h3 className="text-xl font-bold text-white mb-3 group-hover:text-[var(--primary-orange)] transition-colors">{service.title}</h3>
                                <p className="text-gray-400 leading-relaxed text-sm">
                                    {service.desc}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="mt-12 text-center">
                    <a href="https://wa.me/5567981274882?text=Olá, tenho uma dúvida sobre os serviços." 
                       target="_blank"
                       className="inline-flex items-center gap-2 text-gray-300 hover:text-white border-b border-[var(--primary-orange)] pb-1 transition-colors">
                        <span>Ver lista completa de serviços</span>
                        <span className="icon-arrow-right text-sm"></span>
                    </a>
                </div>
            </div>
        </section>
    );
}