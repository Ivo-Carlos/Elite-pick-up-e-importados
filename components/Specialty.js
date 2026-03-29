function Specialty() {
    const cars = [
        { name: "Amarok", img: "https://app.trickle.so/storage/public/images/usr_1c29bd5318000001/348fb0b1-0696-408c-bc26-cc00069c92ab.jpeg" },
        { name: "S10", img: "https://app.trickle.so/storage/public/images/usr_1c29bd5318000001/71667bc0-c77b-40ee-b608-09265b0fd650.jpeg" },
        { name: "Hilux", img: "https://app.trickle.so/storage/public/images/usr_1c29bd5318000001/3b8cf8c8-163f-489d-8f7c-2458862218cc.jpeg" },
        { name: "RAM", img: "https://app.trickle.so/storage/public/images/usr_1c29bd5318000001/cf77ee82-ec8b-4945-b9d1-2a2488ffe63b.webp" },
        { name: "SW4", img: "https://app.trickle.so/storage/public/images/usr_1c29bd5318000001/75a7bc4a-c6d1-4c00-bbc7-ff25f8417fbc.webp" },
        { name: "Importados", img: "https://app.trickle.so/storage/public/images/usr_1c29bd5318000001/1797d105-2fa0-4d3b-8559-39583c8f3ad6.jpeg" }
    ];

    return (
        <section id="specialty" className="section-padding bg-[#0a0a0a]">
            <div className="max-w-7xl mx-auto">
                <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
                    <div>
                        <h2 className="text-3xl md:text-5xl font-bold text-white mb-6 leading-tight">
                            Feitos para os veículos que <span className="text-[var(--primary-orange)]">exigem mais</span>.
                        </h2>
                        <p className="text-gray-400 text-lg mb-8 leading-relaxed">
                            Não trabalhamos com tudo — trabalhamos muito bem com o que importa. Caminhonetes e importados têm especificidades técnicas que exigem conhecimento profundo e ferramentas específicas.
                        </p>
                        
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            {[
                                "Especialistas certificados", 
                                "Equipamentos de última geração", 
                                "Garantia nos serviços", 
                                "Atendimento personalizado"
                            ].map((item, i) => (
                                <div key={i} className="flex items-center gap-2 text-gray-300">
                                    <span className="icon-badge-check text-[var(--primary-orange)]"></span>
                                    <span>{item}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                    
                    <div className="relative">
                        {/* Central generic engine or main car image */}
                         <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-white/10 group">
                            <img src="https://app.trickle.so/storage/public/images/usr_1c29bd5318000001/3747f7e4-c461-4382-9926-1743b9e99f14.png" alt="Motor V8" className="w-full h-auto object-cover transform group-hover:scale-105 transition-transform duration-700" />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
                            <div className="absolute bottom-4 left-6">
                                <p className="text-white font-bold text-xl">Motor & Performance</p>
                                <p className="text-[var(--primary-orange)] text-sm">O coração da sua máquina</p>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="mt-12">
                    <p className="text-center text-gray-500 mb-8 uppercase tracking-widest text-xs">Modelos Especializados</p>
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
                        {cars.map((car, idx) => (
                            <div key={idx} className="relative group overflow-hidden rounded-lg aspect-[4/3] cursor-pointer">
                                <img src={car.img} alt={car.name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110 opacity-70 group-hover:opacity-100" />
                                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent"></div>
                                <div className="absolute bottom-2 left-0 w-full text-center">
                                    <span className="text-white font-bold text-sm tracking-wide bg-black/50 px-2 py-1 rounded backdrop-blur-sm">{car.name}</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}