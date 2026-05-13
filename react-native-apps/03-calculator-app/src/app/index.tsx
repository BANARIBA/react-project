import React from "react";
import { View } from "react-native";

import CalculatorBottom from "@/components/CalculatorBottom";
import ThemeText from "@/components/ThemeText";
import { Colors } from "@/constants/colors";
import { useCalulator } from "@/hooks/useCalculator";
import { globalStyles } from "@/shared/styles/global.style";

const CalculatorApp = () => {
  const {
    formula,
    buildNumber,
    number,
    clean,
    toogleSign,
    deleteLastNumber,
    prevNumber,
    divideOperation,
    multiplyOperation,
    addOperation,
    substractOperation,
    calculateSubresult,
    calculateResult,
  } = useCalulator();
  return (
    <View style={globalStyles.calculatorContainer}>
      {/* Resultados de operaciones de la computadora */}
      <View style={{ paddingHorizontal: 30, marginBottom: 20 }}>
        <ThemeText variant="h1">{formula}</ThemeText>
        {formula === prevNumber ? (
          <ThemeText variant="h2"> </ThemeText>
        ) : (
          <ThemeText variant="h2">{prevNumber}</ThemeText>
        )}
      </View>

      {/* Filas de los botones de la calculatora */}
      <View style={globalStyles.row}>
        <CalculatorBottom
          label="C"
          blackText
          color={Colors.lightGray}
          onPress={clean}
        />
        <CalculatorBottom
          label="+/-"
          blackText
          color={Colors.lightGray}
          onPress={toogleSign}
        />
        <CalculatorBottom
          label="del"
          blackText
          color={Colors.lightGray}
          onPress={deleteLastNumber}
        />
        <CalculatorBottom
          label="/"
          color={Colors.orange}
          onPress={divideOperation}
        />
      </View>

      <View style={globalStyles.row}>
        <CalculatorBottom label="7" onPress={() => buildNumber("7")} />
        <CalculatorBottom label="8" onPress={() => buildNumber("8")} />
        <CalculatorBottom label="9" onPress={() => buildNumber("9")} />
        <CalculatorBottom
          label="X"
          color={Colors.orange}
          onPress={multiplyOperation}
        />
      </View>

      <View style={globalStyles.row}>
        <CalculatorBottom label="4" onPress={() => buildNumber("4")} />
        <CalculatorBottom label="5" onPress={() => buildNumber("5")} />
        <CalculatorBottom label="6" onPress={() => buildNumber("6")} />
        <CalculatorBottom
          label="-"
          color={Colors.orange}
          onPress={substractOperation}
        />
      </View>

      <View style={globalStyles.row}>
        <CalculatorBottom label="1" onPress={() => buildNumber("1")} />
        <CalculatorBottom label="2" onPress={() => buildNumber("2")} />
        <CalculatorBottom label="3" onPress={() => buildNumber("3")} />
        <CalculatorBottom
          label="+"
          color={Colors.orange}
          onPress={addOperation}
        />
      </View>

      <View style={globalStyles.row}>
        <CalculatorBottom
          label="0"
          doubleSize
          onPress={() => buildNumber("0")}
        />
        <CalculatorBottom label="." onPress={() => buildNumber(".")} />
        <CalculatorBottom
          label="="
          color={Colors.orange}
          onPress={calculateResult}
        />
      </View>
    </View>
  );
};

export default CalculatorApp;
