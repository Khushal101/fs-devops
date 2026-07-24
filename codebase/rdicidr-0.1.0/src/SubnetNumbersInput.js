import React from "react";
import ValidatedInput from "./ValidatedInput";
import "./SubnetNumbersInput.css";

const SubnetNumbersInput = (props) => {
  return (
    <ValidatedInput
      baseClassName="subnet-numbers"
      initialValid={props.value < props.maxNumberOfSubnets}
      value={props.value}
      label="Number of subnets:"
      onValueChange={(value, { setIsValid, setMessage }) => {
        let change = false;
        if (value < 0 || value > props.maxNumberOfSubnets) {
          change = true;
          setIsValid(false);
          setMessage("incorrect number of subnets");
        } else if (value === "") {
          change = true;
        } else if (isNaN(value)) {
          change = false;
          //stay the same
        } else {
          change = true;
          setIsValid(true);
        }
        props.onChange(value, change);
      }}
    />
  );
};

export default SubnetNumbersInput;
