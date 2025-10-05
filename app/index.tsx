import React, { useState } from "react";
import { Text, View } from "react-native";
import FAB from "../components/FAB";
import { Colors } from "@/constants/theme"

export default function CalculatorApp() {
  const [displayResult, setDisplayResult] = useState("111");
  const [displayEntry, setDisplayEntry] = useState("0");

  const onKey = (d: string) => {

      if (d.match(/[0-9.+x]/)) {
        setDisplayEntry((prev) => {
          if (prev === "0" && d !== ".") return d;
          if (d === "." && prev.includes(".")) return prev;
          return prev + d;
        });
      } else if (d === "C") {
        setDisplayResult("");
        setDisplayEntry("0");
      }
  }

  const Row = ({ children }: { children: React.ReactNode }) => (
    <View
      style={{
        flexDirection: "row",
        gap: 12,
        marginBottom: 12,
        justifyContent: "space-between",
        flexWrap: "nowrap",
      }}
    >
      {children}
    </View>
  );


  return (
    <View
      style={{
        flex: 1,
        backgroundColor: "#000",
        paddingHorizontal: 25,
        paddingBottom: 32,
        justifyContent: "flex-end",
      }}
    >
      <View
        style={{
          minHeight: 200,
          justifyContent: "flex-end",
          alignItems: "flex-end",
          marginBottom: 24,
          paddingRight: 4,
        }}
      >
        <Text style={{ color: "#fff", fontSize: 64, fontWeight: "300" }}>
          {displayEntry}
        </Text>
        <Text style={{ color: Colors.textSecondary, fontSize: 40, fontWeight: "300" }}>
          {displayResult}
        </Text>
      </View>

      <Row>
        <FAB digit="C" label="C" bg={Colors.lightGray} onKey={onKey} />
        <FAB digit="0" label="+/-" bg={Colors.lightGray} onKey={onKey} />
        <FAB digit="0" label="del" bg={Colors.lightGray} onKey={onKey} />
        <FAB digit="÷" label="÷" bg={Colors.orange} onKey={onKey} />
      </Row>
      <Row>
        <FAB digit="7" onKey={onKey} />
        <FAB digit="8" onKey={onKey} />
        <FAB digit="9" onKey={onKey} />
        <FAB digit="x" label="x" bg="orange" onKey={onKey} />
      </Row>
      <Row>
        <FAB digit="4" onKey={onKey} />
        <FAB digit="5" onKey={onKey} />
        <FAB digit="6" onKey={onKey} />
        <FAB digit="-" label="-" bg="orange" onKey={onKey} />
      </Row>
      <Row>
        <FAB digit="1" onKey={onKey} />
        <FAB digit="2" onKey={onKey} />
        <FAB digit="3" onKey={onKey} />
        <FAB digit="+" label="+" bg="orange" onKey={onKey} />
      </Row>
      <Row>
        <FAB digit="0" extended={true} onKey={onKey} />
        <FAB digit="." onKey={onKey} />
        <FAB digit="=" label="=" bg="orange" onKey={onKey} />
      </Row>
    </View>
  );
}
