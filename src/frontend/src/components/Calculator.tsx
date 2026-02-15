import { useEffect } from 'react';
import { useCalculator } from '../hooks/useCalculator';
import { Delete, X } from 'lucide-react';

export default function Calculator() {
  const {
    display,
    handleDigit,
    handleOperator,
    handleDecimal,
    handleEquals,
    handleClear,
    handleDelete,
    error,
  } = useCalculator();

  // Keyboard support
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Prevent default for calculator keys
      if (
        /^[0-9.]$/.test(e.key) ||
        ['+', '-', '*', '/', 'Enter', 'Escape', 'Backspace', '='].includes(e.key)
      ) {
        e.preventDefault();
      }

      if (/^[0-9]$/.test(e.key)) {
        handleDigit(e.key);
      } else if (e.key === '.') {
        handleDecimal();
      } else if (['+', '-', '*', '/'].includes(e.key)) {
        handleOperator(e.key as '+' | '-' | '*' | '/');
      } else if (e.key === 'Enter' || e.key === '=') {
        handleEquals();
      } else if (e.key === 'Escape') {
        handleClear();
      } else if (e.key === 'Backspace') {
        handleDelete();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleDigit, handleOperator, handleDecimal, handleEquals, handleClear, handleDelete]);

  const buttonClass = (variant: 'default' | 'operator' | 'equals' | 'clear' | 'delete') => {
    const base =
      'h-14 sm:h-16 rounded-xl font-semibold text-base sm:text-lg transition-all duration-150 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background';

    const variants = {
      default:
        'bg-card hover:bg-accent text-foreground border border-border shadow-sm hover:shadow',
      operator:
        'bg-primary/10 hover:bg-primary/20 text-primary border border-primary/20 font-bold shadow-sm hover:shadow',
      equals:
        'bg-primary hover:bg-primary/90 text-primary-foreground border-0 shadow-md hover:shadow-lg font-bold',
      clear:
        'bg-destructive/10 hover:bg-destructive/20 text-destructive border border-destructive/20 font-bold shadow-sm hover:shadow',
      delete:
        'bg-muted hover:bg-accent text-muted-foreground border border-border shadow-sm hover:shadow',
    };

    return `${base} ${variants[variant]}`;
  };

  return (
    <div className="w-full max-w-md mx-auto">
      <div className="bg-card rounded-2xl shadow-2xl border border-border p-4 sm:p-6 space-y-4 sm:space-y-6">
        {/* Display */}
        <div className="bg-accent/30 rounded-xl p-4 sm:p-6 border border-border min-h-[80px] sm:min-h-[100px] flex items-end justify-end">
          <div className="calculator-display text-right w-full overflow-x-auto">
            {error ? (
              <div className="text-destructive text-xl sm:text-2xl font-semibold">
                {error}
              </div>
            ) : (
              <div className="text-foreground text-3xl sm:text-4xl md:text-5xl font-bold break-all">
                {display || '0'}
              </div>
            )}
          </div>
        </div>

        {/* Button Grid */}
        <div className="grid grid-cols-4 gap-2 sm:gap-3">
          {/* Row 1: AC, DEL, ÷ */}
          <button
            onClick={handleClear}
            className={buttonClass('clear')}
            aria-label="Clear all"
          >
            AC
          </button>
          <button
            onClick={handleDelete}
            className={buttonClass('delete')}
            aria-label="Delete last character"
          >
            <Delete className="w-5 h-5 mx-auto" />
          </button>
          <button
            onClick={() => handleOperator('/')}
            className={buttonClass('operator')}
            aria-label="Divide"
          >
            ÷
          </button>
          <button
            onClick={() => handleOperator('*')}
            className={buttonClass('operator')}
            aria-label="Multiply"
          >
            <X className="w-5 h-5 mx-auto" />
          </button>

          {/* Row 2: 7, 8, 9, - */}
          <button onClick={() => handleDigit('7')} className={buttonClass('default')}>
            7
          </button>
          <button onClick={() => handleDigit('8')} className={buttonClass('default')}>
            8
          </button>
          <button onClick={() => handleDigit('9')} className={buttonClass('default')}>
            9
          </button>
          <button
            onClick={() => handleOperator('-')}
            className={buttonClass('operator')}
            aria-label="Subtract"
          >
            −
          </button>

          {/* Row 3: 4, 5, 6, + */}
          <button onClick={() => handleDigit('4')} className={buttonClass('default')}>
            4
          </button>
          <button onClick={() => handleDigit('5')} className={buttonClass('default')}>
            5
          </button>
          <button onClick={() => handleDigit('6')} className={buttonClass('default')}>
            6
          </button>
          <button
            onClick={() => handleOperator('+')}
            className={buttonClass('operator')}
            aria-label="Add"
          >
            +
          </button>

          {/* Row 4: 1, 2, 3, = (spans 2 rows) */}
          <button onClick={() => handleDigit('1')} className={buttonClass('default')}>
            1
          </button>
          <button onClick={() => handleDigit('2')} className={buttonClass('default')}>
            2
          </button>
          <button onClick={() => handleDigit('3')} className={buttonClass('default')}>
            3
          </button>
          <button
            onClick={handleEquals}
            className={`${buttonClass('equals')} row-span-2`}
            aria-label="Equals"
          >
            =
          </button>

          {/* Row 5: 0 (spans 2 cols), . */}
          <button
            onClick={() => handleDigit('0')}
            className={`${buttonClass('default')} col-span-2`}
          >
            0
          </button>
          <button
            onClick={handleDecimal}
            className={buttonClass('default')}
            aria-label="Decimal point"
          >
            .
          </button>
        </div>

        {/* Keyboard hint */}
        <div className="text-center text-xs text-muted-foreground pt-2">
          Keyboard shortcuts: Numbers, operators, Enter (=), Esc (AC), Backspace (DEL)
        </div>
      </div>
    </div>
  );
}
