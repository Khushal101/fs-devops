// Shared validation for the bounded numeric text inputs (Octet, Netmask).
// Mirrors the original per-component logic so behaviour is unchanged:
//  - out of range     -> mark invalid, show message, still propagate change
//  - empty or NaN     -> keep previous value (no change)
//  - otherwise        -> mark valid, propagate change
export const validateBoundedNumber = (
  value,
  max,
  { setIsValid, setParentValid, setMessage, errorMessage },
) => {
  let change = false;
  if (value < 0 || value > max) {
    change = true;
    setIsValid(false);
    setParentValid(false);
    setMessage(errorMessage);
  } else if (value === "" || isNaN(value)) {
    change = false;
    //stay the same
  } else {
    change = true;
    setIsValid(true);
    setParentValid(true);
  }
  return change;
};
