import React from "react";
import ValidatedInput from "./ValidatedInput";
import { validateBoundedNumber } from "./lib/validation";
import "./Octet.css";

const Octet = (props) => {
  return (
    <ValidatedInput
      baseClassName="octet"
      initialValid={props.value < 255}
      value={props.value}
      onValueChange={(value, { setIsValid, setMessage }) => {
        const change = validateBoundedNumber(value, 255, {
          setIsValid,
          setParentValid: props.setValid,
          setMessage,
          errorMessage: "incorrect value",
        });
        props.changeFunction(value, props.index, change);
      }}
    />
  );
};

export default Octet;
