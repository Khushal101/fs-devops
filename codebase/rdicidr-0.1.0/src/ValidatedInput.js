import React, { useState } from "react";
import "./ValidatedInput.css";

// Presentational wrapper shared by Octet, Netmask and SubnetNumbersInput.
// It owns the common state (validity + error message) and markup, and
// delegates the actual validation to `onValueChange`, which receives the
// raw input value together with the `setIsValid`/`setMessage` setters.
const ValidatedInput = ({
  baseClassName,
  initialValid,
  value,
  label,
  onValueChange,
}) => {
  const [message, setMessage] = useState("");
  const [isValid, setIsValid] = useState(initialValid);

  const validClass = isValid ? "valid" : "invalid";
  const classes = `validated-input ${baseClassName} ${validClass}`;

  return (
    <div className={classes}>
      {label}
      <input
        type="text"
        value={value}
        onChange={(e) =>
          onValueChange(e.target.value, { setIsValid, setMessage })
        }
      />
      <div className="error-message">{message}</div>
    </div>
  );
};

export default ValidatedInput;
