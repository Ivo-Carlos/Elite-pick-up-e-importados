function Header() {
    const [scrolled, setScrolled] = React.useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);

    React.useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const scrollToSection = (id) => {
        setMobileMenuOpen(false);
        const element = document.getElementById(id);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
        }
    };

    // Asset Logo URL
    const logoUrl = "https://app.trickle.so/storage/public/images/usr_1c29bd5318000001/61132c54-660c-4497-9b30-4b864a4962c3.png";

    return (
        <header className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-[#0a0a0a]/95 backdrop-blur-md shadow-lg border-b border-white/5 py-3' : 'bg-transparent py-5'}`}>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center">
                    {/* Logo */}
                    <div className="flex-shrink-0 flex items-center cursor-pointer" onClick={() => window.scrollTo({top: 0, behavior: 'smooth'})}>
                        <img src={logoUrl} alt="Elite Pick-up Logo" className="h-[136px] md:h-[170px] w-auto object-contain transition-all duration-300" />
                        <div className="ml-4 hidden sm:block">
                            <h1 className="text-4xl md:text-5xl font-bold font-tech text-white leading-none tracking-wider transition-all duration-300">ELITE</h1>
                            <span className="text-lg md:text-xl text-[var(--primary-orange)] tracking-[0.2em] font-semibold transition-all duration-300">PICK-UP E IMPORTADOS</span>
                        </div>
                    </div>

                    {/* Desktop Navigation */}
                    <div className="hidden md:flex items-center space-x-8">
                        <nav className="flex space-x-6 text-sm font-medium text-gray-300">
                            <button onClick={() => scrollToSection('services')} className="hover:text-[var(--primary-orange)] transition-colors">SERVIÇOS</button>
                            <button onClick={() => scrollToSection('specialty')} className="hover:text-[var(--primary-orange)] transition-colors">ESPECIALIDADE</button>
                            <button onClick={() => scrollToSection('about')} className="hover:text-[var(--primary-orange)] transition-colors">SOBRE</button>
                        </nav>
                        
                        <div className="flex items-center gap-4 border-l border-gray-700 pl-6">
                            <a href="https://wa.me/5567981274882?text=Olá, gostaria de agendar uma revisão na Elite Pick-up." 
                               target="_blank" 
                               className="flex flex-col items-end group">
                                <span className="text-[10px] text-gray-400 uppercase tracking-widest group-hover:text-[var(--primary-orange)] transition-colors">Agendar Agora</span>
                                <span className="text-sm font-bold text-white flex items-center gap-1">
                                    <span className="icon-calendar text-[var(--primary-orange)] text-xs"></span> (67) 98127-4882
                                </span>
                            </a>
                        </div>
                    </div>

                    {/* Mobile Menu Button */}
                    <div className="md:hidden">
                        <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="text-white p-2">
                            <span className={mobileMenuOpen ? "icon-x text-2xl" : "icon-menu text-2xl"}></span>
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu */}
            {mobileMenuOpen && (
                <div className="md:hidden bg-[#0a0a0a] border-t border-gray-800 absolute w-full">
                    <div className="px-4 pt-2 pb-6 space-y-2">
                        <button onClick={() => scrollToSection('services')} className="block w-full text-left px-3 py-4 text-base font-medium text-gray-300 hover:text-white hover:bg-white/5 rounded-md">SERVIÇOS</button>
                        <button onClick={() => scrollToSection('specialty')} className="block w-full text-left px-3 py-4 text-base font-medium text-gray-300 hover:text-white hover:bg-white/5 rounded-md">ESPECIALIDADE</button>
                        <button onClick={() => scrollToSection('about')} className="block w-full text-left px-3 py-4 text-base font-medium text-gray-300 hover:text-white hover:bg-white/5 rounded-md">SOBRE</button>
                        <button onClick={() => scrollToSection('contact')} className="block w-full text-left px-3 py-4 text-base font-medium text-[var(--primary-orange)] bg-[var(--primary-orange)]/10 rounded-md">CONTATO</button>
                    </div>
                </div>
            )}
        </header>
    );
}