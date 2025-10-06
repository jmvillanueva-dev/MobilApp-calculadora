export interface CalculatorState {
  entry: string;
  result: string;
  operator: string | null;
  waitingForOperand: boolean;
}


export const initialState: CalculatorState = {
  entry: "0",
  result: "",
  operator: null,
  waitingForOperand: false,
};


const performOperation = (
  operand1: number,
  operator: string,
  operand2: number
): number => {
  switch (operator) {
    case "+":
      return operand1 + operand2;
    case "-":
      return operand1 - operand2;
    case "x":
      return operand1 * operand2;
    case "÷":
      return operand2 !== 0 ? operand1 / operand2 : NaN;
    default:
      return operand2;
  }
};


export const handleKey = (
  state: CalculatorState,
  key: string
): CalculatorState => {
  const { entry, result, operator, waitingForOperand } = state;

  // Manejo de números y punto decimal
  if (key.match(/[0-9.]/)) {
    if (waitingForOperand) {
      const newEntry = key === "." ? "0." : key;
      return {
        ...state,
        entry: newEntry,
        waitingForOperand: false,
      };
    }

    if (key === "." && entry.includes(".")) {
      return state;
    }

    const newEntry = entry === "0" && key !== "." ? key : entry + key;

    return {
      ...state,
      entry: newEntry,
    };
  }

  // Manejo de operadores y teclas especiales
  switch (key) {
    case "C":
      return initialState;

    case "del":
      if (entry.length === 1 || (entry.length === 2 && entry.startsWith("-"))) {
        return { ...state, entry: "0" };
      }
      return { ...state, entry: entry.slice(0, -1) };

    case "+/-":
      return { ...state, entry: String(parseFloat(entry) * -1) };

    case "+":
    case "-":
    case "x":
    case "÷":
      if (operator && !waitingForOperand) {
        const currentOperand = parseFloat(result.split(" ")[0]);
        const entryOperand = parseFloat(entry);
        const currentResult = performOperation(
          currentOperand,
          operator,
          entryOperand
        );

        return {
          entry: String(currentResult),
          result: `${currentResult} ${key}`,
          operator: key,
          waitingForOperand: true,
        };
      }

      return {
        ...state,
        result: `${entry} ${key}`,
        operator: key,
        waitingForOperand: true,
      };

    case "=":
      if (operator === null) {
        return state;
      }

      const resultParts = result.split(" ");
      const val1 = parseFloat(resultParts[0] || entry);
      const val2 = parseFloat(entry);
      const finalResult = performOperation(val1, operator, val2);

      return {
        entry: String(finalResult),
        result: `${val1} ${operator} ${val2}`,
        operator: null,
        waitingForOperand: true,
      };

    default:
      return state;
  }
};
