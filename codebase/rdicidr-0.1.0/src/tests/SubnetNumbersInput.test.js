import { render, screen, fireEvent } from "@testing-library/react";
import SubnetNumbersInput from "../SubnetNumbersInput";

const renderInput = (value = 0, maxNumberOfSubnets = 16) => {
  const onChange = jest.fn();
  render(
    <SubnetNumbersInput
      value={value}
      onChange={onChange}
      maxNumberOfSubnets={maxNumberOfSubnets}
    />,
  );
  const input = screen.getByRole("textbox");
  return { input, onChange };
};

test("renders with the provided value", () => {
  const { input } = renderInput(4);
  expect(input.value).toBe("4");
});

test("starts with the valid class when value is below the maximum", () => {
  renderInput(2, 16);
  expect(document.querySelector(".subnet-numbers")).toHaveClass("valid");
});

test("starts with the invalid class when value is at or above the maximum", () => {
  renderInput(16, 16);
  expect(document.querySelector(".subnet-numbers")).toHaveClass("invalid");
});

test("accepts a valid number of subnets and reports it as valid", () => {
  const { input, onChange } = renderInput(0, 16);
  fireEvent.change(input, { target: { value: "8" } });
  expect(onChange).toHaveBeenCalledWith("8", true);
  expect(
    screen.queryByText("incorrect number of subnets"),
  ).not.toBeInTheDocument();
  expect(document.querySelector(".subnet-numbers")).toHaveClass("valid");
});

test("rejects a value greater than the maximum and shows an error", () => {
  const { input, onChange } = renderInput(0, 16);
  fireEvent.change(input, { target: { value: "32" } });
  expect(onChange).toHaveBeenCalledWith("32", true);
  expect(screen.getByText("incorrect number of subnets")).toBeInTheDocument();
  expect(document.querySelector(".subnet-numbers")).toHaveClass("invalid");
});

test("signals a change for an empty value", () => {
  const { input, onChange } = renderInput(0, 16);
  fireEvent.change(input, { target: { value: "" } });
  expect(onChange).toHaveBeenCalledWith("", true);
});

test("does not signal a change for a non-numeric value", () => {
  const { input, onChange } = renderInput(0, 16);
  fireEvent.change(input, { target: { value: "abc" } });
  expect(onChange).toHaveBeenCalledWith("abc", false);
});
