import { render, screen, fireEvent } from "@testing-library/react";
import Netmask from "../Netmask";

const renderNetmask = (value = 24) => {
  const setValid = jest.fn();
  const changeFunction = jest.fn();
  render(
    <Netmask
      value={value}
      setValid={setValid}
      changeFunction={changeFunction}
    />,
  );
  const input = screen.getByRole("textbox");
  return { input, setValid, changeFunction };
};

test("renders with the provided value", () => {
  const { input } = renderNetmask(21);
  expect(input.value).toBe("21");
});

test("starts with the valid class", () => {
  renderNetmask();
  expect(document.querySelector(".netmask")).toHaveClass("valid");
});

test("accepts a valid netmask and reports it as valid", () => {
  const { input, setValid, changeFunction } = renderNetmask();
  fireEvent.change(input, { target: { value: "20" } });
  expect(setValid).toHaveBeenCalledWith(true);
  expect(changeFunction).toHaveBeenCalledWith("20", true);
  expect(screen.queryByText("incorrect value")).not.toBeInTheDocument();
  expect(document.querySelector(".netmask")).toHaveClass("valid");
});

test("rejects a value greater than 32 and shows an error", () => {
  const { input, setValid, changeFunction } = renderNetmask();
  fireEvent.change(input, { target: { value: "40" } });
  expect(setValid).toHaveBeenCalledWith(false);
  expect(changeFunction).toHaveBeenCalledWith("40", true);
  expect(screen.getByText("incorrect value")).toBeInTheDocument();
  expect(document.querySelector(".netmask")).toHaveClass("invalid");
});

test("does not signal a change for an empty value", () => {
  const { input, setValid, changeFunction } = renderNetmask();
  fireEvent.change(input, { target: { value: "" } });
  expect(changeFunction).toHaveBeenCalledWith("", false);
  expect(setValid).not.toHaveBeenCalled();
});

test("does not signal a change for a non-numeric value", () => {
  const { input, setValid, changeFunction } = renderNetmask();
  fireEvent.change(input, { target: { value: "abc" } });
  expect(changeFunction).toHaveBeenCalledWith("abc", false);
  expect(setValid).not.toHaveBeenCalled();
});
