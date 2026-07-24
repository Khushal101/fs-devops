import React from "react";
import ValidatedInput from "./ValidatedInput";
import { validateBoundedNumber } from "./lib/validation";
import "./Netmask.css";

const Netmask = (props) => {
  return (
    <ValidatedInput
      baseClassName="netmask"
      initialValid={true}
      value={props.value}
      onValueChange={(value, { setIsValid, setMessage }) => {
        const change = validateBoundedNumber(value, 32, {
          setIsValid,
          setParentValid: props.setValid,
          setMessage,
          errorMessage: "incorrect value",
        });
        props.changeFunction(value, change);
      }}
    />
  );
};

export default Netmask;
