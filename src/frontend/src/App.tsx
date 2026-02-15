import Calculator from './components/Calculator';
import { Heart } from 'lucide-react';

function App() {
  const appIdentifier = encodeURIComponent(
    typeof window !== 'undefined' ? window.location.hostname : 'mohit-singh-calculator'
  );

  return (
    <div className="min-h-screen flex flex-col bg-background">
      {/* Header */}
      <header className="w-full border-b border-border bg-card/50 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-4 sm:py-6">
          <div className="flex items-center justify-center gap-3 sm:gap-4">
            <img
              src="/assets/generated/mohit-singh-calculator-logo.dim_512x512.png"
              alt="Mohit Singh Calculator Logo"
              className="w-10 h-10 sm:w-12 sm:h-12 rounded-lg shadow-sm"
            />
            <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-foreground tracking-tight">
              Mohit Singh Calculator
            </h1>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex items-center justify-center p-4 sm:p-6 md:p-8">
        <Calculator />
      </main>

      {/* Footer */}
      <footer className="w-full border-t border-border bg-card/30 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-4 sm:py-6">
          <div className="flex flex-col sm:flex-row items-center justify-center gap-2 text-sm text-muted-foreground">
            <span>© {new Date().getFullYear()} Mohit Singh Calculator</span>
            <span className="hidden sm:inline">•</span>
            <span className="flex items-center gap-1.5">
              Built with{' '}
              <Heart className="w-3.5 h-3.5 fill-primary text-primary inline-block" />{' '}
              using{' '}
              <a
                href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${appIdentifier}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary hover:underline font-medium"
              >
                caffeine.ai
              </a>
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
