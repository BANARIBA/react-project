import { useEffect, useRef, useState } from "react";

enum Operator {
  add = "+",
  substract = "-",
  multiply = "x",
  divide = "/",
}

export const useCalulator = () => {
  const [formula, setFormula] = useState<string>("0");
  const [number, setNumber] = useState<string>("0");
  const [prevNumber, setPrevNumber] = useState<string>("0");

  const lastOperation = useRef<Operator | undefined>(undefined);

  const calculateResult = () => {
    const result = calculateSubresult();
    setFormula(result.toString());
    lastOperation.current = undefined;
    setPrevNumber("0");
  };

  const buildNumber = (numberString: string) => {
    // TODO: verificar si hay o existe un punto decimal . no hacer nada
    if (number.includes(".") && numberString === ".") return;

    // TODO: su el numero inicia en 0 o el numbero es-0
    if (number.startsWith("0") || number.startsWith("-0")) {
      if (numberString === ".") {
        return setNumber(number + numberString);
      }

      // TODO: si es otro cero pero no hay punto
      if (numberString === "0" && number.includes(".")) {
        return setNumber(number + numberString);
      }

      // TODO: si es diferente de 0 y no hay . y es el primer numero
      if (numberString !== "0" && !number.includes(".")) {
        return setNumber(numberString);
      }

      if (numberString === "0" && !number.includes(".")) return;
    }

    setNumber(number + numberString);
  };

  const clean = () => {
    setNumber("0");
    setPrevNumber("0");
    setFormula("0");
    lastOperation.current = undefined;
  };

  const toogleSign = () => {
    if (number.includes("-")) return setNumber(number.replace("-", ""));
    return setNumber("-" + number);
  };

  const deleteLastNumber = () => {
    let currentSign = "";
    let temporalNumber = number;

    if (number.includes("-")) {
      currentSign = "-";
      temporalNumber = number.substring(1);
    }
    if (temporalNumber.length > 1) {
      return setNumber(currentSign + temporalNumber.slice(0, -1));
    }
    setNumber("0");
  };

  const setLastNumber = () => {
    calculateResult();
    if (number.endsWith(".")) {
      setPrevNumber(number.slice(0, -1));
    }
    setPrevNumber(number);
    setNumber("0");
  };

  const divideOperation = () => {
    setLastNumber();
    lastOperation.current = Operator.divide;
  };

  const multiplyOperation = () => {
    setLastNumber();
    lastOperation.current = Operator.multiply;
  };

  const addOperation = () => {
    setLastNumber();
    lastOperation.current = Operator.add;
  };

  const substractOperation = () => {
    setLastNumber();
    lastOperation.current = Operator.substract;
  };

  const calculateSubresult = () => {
    const [firstValue, operation, secondValue] = formula.split(" ");
    const numOne = Number(firstValue);
    const numTwo = Number(secondValue);

    if (isNaN(numTwo)) return numOne;
    switch (operation) {
      case Operator.add:
        return numOne + numTwo;
      case Operator.substract:
        return numOne - numTwo;
      case Operator.multiply:
        return numOne * numTwo;
      case Operator.divide:
        return numOne / numTwo;
      default:
        throw new Error(`Operation ${operation} not implemented yet`);
    }
  };

  useEffect(() => {
    const subResult: number = calculateSubresult();
    setPrevNumber(subResult.toString());
  }, [formula]);

  useEffect(() => {
    const firsFormulaPart = formula.split(" ").at(0);
    if (lastOperation.current) {
      setFormula(`${firsFormulaPart} ${lastOperation.current} ${number}`);
    } else {
      setFormula(number);
    }
  }, [number]);

  return {
    // Properties
    formula,
    number,
    prevNumber,
    // Methods
    buildNumber,
    clean,
    toogleSign,
    deleteLastNumber,
    divideOperation,
    multiplyOperation,
    addOperation,
    substractOperation,
    calculateSubresult,
    calculateResult,
  };
};
