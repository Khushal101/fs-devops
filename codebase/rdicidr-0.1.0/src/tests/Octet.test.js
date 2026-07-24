import { render, screen, fireEvent } from "@testing-library/react";
import Octet from "../Octet";

const renderOctet = (value = 10) => {
  const setValid = jest.fn();
  const changeFunction = jest.fn();
  render(
    <Octet
      value={value}
      index={0}
      setValid={setValid}
      changeFunction={changeFunction}
    />,
  );
  const input = screen.getByRole("textbox");
  return { input, setValid, changeFunction };
};

test("renders with the provided value", () => {
  const { input } = renderOctet(42);
  expect(input.value).toBe("42");
});

test("starts with the valid class when value is below 255", () => {
  renderOctet(10);
  expect(document.querySelector(".octet")).toHaveClass("valid");
});

test("starts with the invalid class when value is 255 or greater", () => {
  renderOctet(255);
  expect(document.querySelector(".octet")).toHaveClass("invalid");
});

test("accepts a valid octet and reports it as valid", () => {
  const { input, setValid, changeFunction } = renderOctet();
  fireEvent.change(input, { target: { value: "100" } });
  expect(setValid).toHaveBeenCalledWith(true);
  expect(changeFunction).toHaveBeenCalledWith("100", 0, true);
  expect(screen.queryByText("incorrect value")).not.toBeInTheDocument();
  expect(document.querySelector(".octet")).toHaveClass("valid");
});

test("rejects a value greater than 255 and shows an error", () => {
  const { input, setValid, changeFunction } = renderOctet();
  fireEvent.change(input, { target: { value: "300" } });
  expect(setValid).toHaveBeenCalledWith(false);
  expect(changeFunction).toHaveBeenCalledWith("300", 0, true);
  expect(screen.getByText("incorrect value")).toBeInTheDocument();
  expect(document.querySelector(".octet")).toHaveClass("invalid");
});

test("does not signal a change for an empty value", () => {
  const { input, setValid, changeFunction } = renderOctet();
  fireEvent.change(input, { target: { value: "" } });
  expect(changeFunction).toHaveBeenCalledWith("", 0, false);
  expect(setValid).not.toHaveBeenCalled();
});

test("does not signal a change for a non-numeric value", () => {
  const { input, setValid, changeFunction } = renderOctet();
  fireEvent.change(input, { target: { value: "abc" } });
  expect(changeFunction).toHaveBeenCalledWith("abc", 0, false);
  expect(setValid).not.toHaveBeenCalled();
});
