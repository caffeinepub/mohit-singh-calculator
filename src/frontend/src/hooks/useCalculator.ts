import { useState, useCallback } from 'react';

type Operator = '+' | '-' | '*' | '/';

interface CalculatorState {
  display: string;
  previousValue: number | null;
  operator: Operator | null;
  waitingForOperand: boolean;
  error: string | null;
}

export function useCalculator() {
  const [state, setState] = useState<CalculatorState>({
    display: '0',
    previousValue: null,
    operator: null,
    waitingForOperand: false,
    error: null,
  });

  const handleDigit = useCallback((digit: string) => {
    setState((prev) => {
      if (prev.error) {
        // Start fresh after error
        return {
          display: digit,
          previousValue: null,
          operator: null,
          waitingForOperand: false,
          error: null,
        };
      }

      if (prev.waitingForOperand) {
        return {
          ...prev,
          display: digit,
          waitingForOperand: false,
        };
      }

      return {
        ...prev,
        display: prev.display === '0' ? digit : prev.display + digit,
      };
    });
  }, []);

  const handleDecimal = useCallback(() => {
    setState((prev) => {
      if (prev.error) {
        // Start fresh with "0."
        return {
          display: '0.',
          previousValue: null,
          operator: null,
          waitingForOperand: false,
          error: null,
        };
      }

      if (prev.waitingForOperand) {
        return {
          ...prev,
          display: '0.',
          waitingForOperand: false,
        };
      }

      if (prev.display.includes('.')) {
        return prev; // Already has decimal
      }

      return {
        ...prev,
        display: prev.display + '.',
      };
    });
  }, []);

  const performCalculation = useCallback(
    (prevValue: number, nextValue: number, operator: Operator): number => {
      switch (operator) {
        case '+':
          return prevValue + nextValue;
        case '-':
          return prevValue - nextValue;
        case '*':
          return prevValue * nextValue;
        case '/':
          if (nextValue === 0) {
            throw new Error('Cannot divide by zero');
          }
          return prevValue / nextValue;
        default:
          return nextValue;
      }
    },
    []
  );

  const handleOperator = useCallback(
    (nextOperator: Operator) => {
      setState((prev) => {
        if (prev.error) {
          return prev; // Don't allow operations in error state
        }

        const inputValue = parseFloat(prev.display);

        if (prev.previousValue === null) {
          return {
            ...prev,
            previousValue: inputValue,
            operator: nextOperator,
            waitingForOperand: true,
          };
        }

        if (prev.operator && prev.waitingForOperand) {
          // Just change the operator
          return {
            ...prev,
            operator: nextOperator,
          };
        }

        try {
          const result = performCalculation(prev.previousValue, inputValue, prev.operator!);
          return {
            display: String(result),
            previousValue: result,
            operator: nextOperator,
            waitingForOperand: true,
            error: null,
          };
        } catch (error) {
          return {
            ...prev,
            error: error instanceof Error ? error.message : 'Error',
          };
        }
      });
    },
    [performCalculation]
  );

  const handleEquals = useCallback(() => {
    setState((prev) => {
      if (prev.error || prev.operator === null || prev.previousValue === null) {
        return prev;
      }

      const inputValue = parseFloat(prev.display);

      try {
        const result = performCalculation(prev.previousValue, inputValue, prev.operator);
        return {
          display: String(result),
          previousValue: null,
          operator: null,
          waitingForOperand: true,
          error: null,
        };
      } catch (error) {
        return {
          ...prev,
          error: error instanceof Error ? error.message : 'Error',
        };
      }
    });
  }, [performCalculation]);

  const handleClear = useCallback(() => {
    setState({
      display: '0',
      previousValue: null,
      operator: null,
      waitingForOperand: false,
      error: null,
    });
  }, []);

  const handleDelete = useCallback(() => {
    setState((prev) => {
      if (prev.error) {
        // Clear error on delete
        return {
          display: '0',
          previousValue: null,
          operator: null,
          waitingForOperand: false,
          error: null,
        };
      }

      if (prev.waitingForOperand) {
        return prev;
      }

      const newDisplay = prev.display.slice(0, -1);
      return {
        ...prev,
        display: newDisplay === '' || newDisplay === '-' ? '0' : newDisplay,
      };
    });
  }, []);

  return {
    display: state.display,
    error: state.error,
    handleDigit,
    handleDecimal,
    handleOperator,
    handleEquals,
    handleClear,
    handleDelete,
  };
}
