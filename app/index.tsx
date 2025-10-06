import React, { useState } from "react";
import { Text, View } from "react-native";
import FAB from "../components/FAB";
import { Colors } from "@/constants/theme";
import { handleKey, initialState, CalculatorState } from "../utils/calculatorLogic";


// Función para formatear números y limitar decimales
const formatNumber = (num: string): string => {
  if (num === "" || num === "NaN" || num === "Infinity") return num;

  const number = parseFloat(num);
  if (isNaN(number)) return num;

  if (Number.isInteger(number)) {
    return number.toString();
  }

  const rounded = Number(number.toFixed(8));

  return parseFloat(rounded.toString()).toString();
};


export default function CalculatorApp() {
  const [calculatorState, setCalculatorState] = useState<CalculatorState>(initialState);
  const { entry: displayEntry, result: displayResult } = calculatorState;

  const onKey = (d: string) => {
    const newState = handleKey(calculatorState, d);
    setCalculatorState(newState);
  }

  // Formatear los valores para display
  const formattedEntry = formatNumber(displayEntry);
  const formattedResult = displayResult.split(' ')
    .map(part => {
      if (part.match(/^-?\d*\.?\d+$/)) {
        return formatNumber(part);
      }
      return part;
    })
    .join(' ');

  const Row = ({ children }: { children: React.ReactNode }) => (
    <View
      style={{
        flexDirection: "row",
        gap: 12,
        marginBottom: 12,
        justifyContent: "space-between",
        flexWrap: "nowrap",
        flex: 1,
      }}
    >
      {children}
    </View>
  );


  return (
    <View
      style={{
        flex: 1,
        backgroundColor: Colors.background,
        paddingHorizontal: 25,
        paddingBottom: 32,
        justifyContent: "flex-end",
      }}
    >
      <View
        style={{
          flex: 1,  
          justifyContent: "flex-end",
          alignItems: "flex-end",
          marginBottom: 24,
          paddingRight: 4,
        }}
      >
        <Text
          style={{
            color: Colors.textPrimary,
            fontSize: 64,
            fontWeight: "300",
            textAlign: "right",
            flexWrap: "nowrap",
          }}
          numberOfLines={1}
        >
          {formattedResult || " "}
        </Text>

        <Text
          style={{
            color: Colors.textSecondary,
            fontSize: 40,
            fontWeight: "300",
          }}
        >
          {formattedEntry}
        </Text>
      </View>

      <Row>
        <FAB digit="C" label="C" bg={Colors.lightGray} onKey={onKey} />
        <FAB digit="+/-" label="+/-" bg={Colors.lightGray} onKey={onKey} />
        <FAB digit="del" label="del" bg={Colors.lightGray} onKey={onKey} />
        <FAB digit="÷" label="÷" bg={Colors.orange} onKey={onKey} />
      </Row>
      <Row>
        <FAB digit="7" onKey={onKey} />
        <FAB digit="8" onKey={onKey} />
        <FAB digit="9" onKey={onKey} />
        <FAB digit="x" label="x" bg={Colors.orange} onKey={onKey} />
      </Row>
      <Row>
        <FAB digit="4" onKey={onKey} />
        <FAB digit="5" onKey={onKey} />
        <FAB digit="6" onKey={onKey} />
        <FAB digit="-" label="-" bg={Colors.orange} onKey={onKey} />
      </Row>
      <Row>
        <FAB digit="1" onKey={onKey} />
        <FAB digit="2" onKey={onKey} />
        <FAB digit="3" onKey={onKey} />
        <FAB digit="+" label="+" bg={Colors.orange} onKey={onKey} />
      </Row>
      <Row>
        <FAB digit="0" extended={true} onKey={onKey} />
        <FAB digit="." onKey={onKey} />
        <FAB digit="=" label="=" bg={Colors.orange} onKey={onKey} />
      </Row>
    </View>
  );
}
