// Important: DO NOT remove this `ErrorBoundary` component.
class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error('ErrorBoundary caught an error:', error, errorInfo.componentStack);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-[#0a0a0a] text-white">
          <div className="text-center p-8">
            <h1 className="text-2xl font-bold mb-4 text-[var(--primary-orange)]">Algo deu errado</h1>
            <p className="text-gray-400 mb-6">Desculpe, ocorreu um erro inesperado.</p>
            <button
              onClick={() => window.location.reload()}
              className="bg-[var(--primary-orange)] text-white px-6 py-2 rounded hover:bg-orange-700 transition"
            >
              Recarregar Página
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

function App() {
  try {
    return (
      <div className="min-h-screen bg-[var(--bg-dark)] text-white selection:bg-[var(--primary-orange)] selection:text-white" data-name="app" data-file="app.js">
        <Header />
        <main>
            <Hero />
            <Services />
            <Specialty />
            <About />
            <Contact />
        </main>
        <Footer />
        
        {/* Floating WhatsApp Button */}
        <a href="https://wa.me/5567981274882?text=Olá, gostaria de agendar uma revisão na Elite Pick-up." 
           target="_blank"
           className="fixed bottom-6 right-6 z-50 bg-[#25D366] text-white w-14 h-14 rounded-full shadow-2xl flex items-center justify-center hover:scale-110 transition-transform duration-300 group">
            <span className="icon-message-circle text-3xl"></span>
            <span className="absolute right-full mr-4 bg-white text-black px-3 py-1 rounded-md text-sm font-bold opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap shadow-lg">
                Agende Agora
            </span>
        </a>
      </div>
    );
  } catch (error) {
    console.error('App component error:', error);
    return null;
  }
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <ErrorBoundary>
    <App />
  </ErrorBoundary>
);