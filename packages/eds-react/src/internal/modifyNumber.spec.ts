import { modifyNumber } from "./modifyNumber";

describe("modifyNumber", () => {
  describe("plus direction", () => {
    it("increments value by 1 when no step is provided", () => {
      const onChange = jest.fn();
      modifyNumber({
        stringValue: "5",
        direction: "plus",
        inputProps: {},
        onChange,
      });
      expect(onChange).toHaveBeenCalledWith("6");
    });

    it("increments value by custom step", () => {
      const onChange = jest.fn();
      modifyNumber({
        stringValue: "5",
        direction: "plus",
        inputProps: { step: 3 },
        onChange,
      });
      expect(onChange).toHaveBeenCalledWith("8");
    });

    it("respects max boundary", () => {
      const onChange = jest.fn();
      modifyNumber({
        stringValue: "9",
        direction: "plus",
        inputProps: { max: 10 },
        onChange,
      });
      expect(onChange).toHaveBeenCalledWith("10");
    });

    it("clamps to max when increment would exceed it", () => {
      const onChange = jest.fn();
      modifyNumber({
        stringValue: "9",
        direction: "plus",
        inputProps: { max: 10, step: 5 },
        onChange,
      });
      expect(onChange).toHaveBeenCalledWith("10");
    });

    it("respects min boundary when min > incremented value", () => {
      const onChange = jest.fn();
      modifyNumber({
        stringValue: "-10",
        direction: "plus",
        inputProps: { min: 0 },
        onChange,
      });
      expect(onChange).toHaveBeenCalledWith("0");
    });

    it("returns number when valueAsNumber is true", () => {
      const onChange = jest.fn();
      modifyNumber({
        stringValue: "5",
        direction: "plus",
        inputProps: {},
        valueAsNumber: true,
        onChange,
      });
      expect(onChange).toHaveBeenCalledWith(6);
    });

    it("returns string when valueAsNumber is false", () => {
      const onChange = jest.fn();
      modifyNumber({
        stringValue: "5",
        direction: "plus",
        inputProps: {},
        valueAsNumber: false,
        onChange,
      });
      expect(onChange).toHaveBeenCalledWith("6");
    });

    it("treats empty string as 0", () => {
      const onChange = jest.fn();
      modifyNumber({
        stringValue: "",
        direction: "plus",
        inputProps: {},
        onChange,
      });
      expect(onChange).toHaveBeenCalledWith("1");
    });

    it("respects both min and max", () => {
      const onChange = jest.fn();
      modifyNumber({
        stringValue: "5",
        direction: "plus",
        inputProps: { min: 0, max: 6 },
        onChange,
      });
      expect(onChange).toHaveBeenCalledWith("6");
    });
  });

  describe("minus direction", () => {
    it("decrements value by 1 when no step is provided", () => {
      const onChange = jest.fn();
      modifyNumber({
        stringValue: "5",
        direction: "minus",
        inputProps: {},
        onChange,
      });
      expect(onChange).toHaveBeenCalledWith("4");
    });

    it("decrements value by custom step", () => {
      const onChange = jest.fn();
      modifyNumber({
        stringValue: "10",
        direction: "minus",
        inputProps: { step: 3 },
        onChange,
      });
      expect(onChange).toHaveBeenCalledWith("7");
    });

    it("respects min boundary", () => {
      const onChange = jest.fn();
      modifyNumber({
        stringValue: "1",
        direction: "minus",
        inputProps: { min: 0 },
        onChange,
      });
      expect(onChange).toHaveBeenCalledWith("0");
    });

    it("clamps to min when decrement would go below it", () => {
      const onChange = jest.fn();
      modifyNumber({
        stringValue: "1",
        direction: "minus",
        inputProps: { min: 0, step: 5 },
        onChange,
      });
      expect(onChange).toHaveBeenCalledWith("0");
    });

    it("respects max boundary on minus when max < decremented value", () => {
      const onChange = jest.fn();
      modifyNumber({
        stringValue: "100",
        direction: "minus",
        inputProps: { max: 50 },
        onChange,
      });
      expect(onChange).toHaveBeenCalledWith("50");
    });

    it("returns number when valueAsNumber is true", () => {
      const onChange = jest.fn();
      modifyNumber({
        stringValue: "5",
        direction: "minus",
        inputProps: {},
        valueAsNumber: true,
        onChange,
      });
      expect(onChange).toHaveBeenCalledWith(4);
    });

    it("returns string when valueAsNumber is false", () => {
      const onChange = jest.fn();
      modifyNumber({
        stringValue: "5",
        direction: "minus",
        inputProps: {},
        valueAsNumber: false,
        onChange,
      });
      expect(onChange).toHaveBeenCalledWith("4");
    });

    it("treats empty string as 0", () => {
      const onChange = jest.fn();
      modifyNumber({
        stringValue: "",
        direction: "minus",
        inputProps: {},
        onChange,
      });
      expect(onChange).toHaveBeenCalledWith("-1");
    });

    it("respects both min and max", () => {
      const onChange = jest.fn();
      modifyNumber({
        stringValue: "5",
        direction: "minus",
        inputProps: { min: 4, max: 10 },
        onChange,
      });
      expect(onChange).toHaveBeenCalledWith("4");
    });
  });

  describe("edge cases", () => {
    it("handles step as string", () => {
      const onChange = jest.fn();
      modifyNumber({
        stringValue: "5",
        direction: "plus",
        inputProps: { step: "2" },
        onChange,
      });
      expect(onChange).toHaveBeenCalledWith("7");
    });

    it("handles min as string", () => {
      const onChange = jest.fn();
      modifyNumber({
        stringValue: "1",
        direction: "minus",
        inputProps: { min: "0", step: 5 },
        onChange,
      });
      expect(onChange).toHaveBeenCalledWith("0");
    });

    it("handles max as string", () => {
      const onChange = jest.fn();
      modifyNumber({
        stringValue: "9",
        direction: "plus",
        inputProps: { max: "10", step: 5 },
        onChange,
      });
      expect(onChange).toHaveBeenCalledWith("10");
    });
  });

  describe("valueAsNumber with min and max", () => {
    it("plus: returns number when valueAsNumber is true with min and max", () => {
      const onChange = jest.fn();
      modifyNumber({
        stringValue: "5",
        direction: "plus",
        inputProps: { min: 0, max: 10 },
        valueAsNumber: true,
        onChange,
      });
      expect(onChange).toHaveBeenCalledWith(6);
    });

    it("minus: returns number when valueAsNumber is true with min and max", () => {
      const onChange = jest.fn();
      modifyNumber({
        stringValue: "5",
        direction: "minus",
        inputProps: { min: 0, max: 10 },
        valueAsNumber: true,
        onChange,
      });
      expect(onChange).toHaveBeenCalledWith(4);
    });

    it("minus: clamps to max when decremented value exceeds max", () => {
      const onChange = jest.fn();
      modifyNumber({
        stringValue: "200",
        direction: "minus",
        inputProps: { max: 100 },
        valueAsNumber: true,
        onChange,
      });
      expect(onChange).toHaveBeenCalledWith(100);
    });

    it("plus: clamps to min when incremented value is below min", () => {
      const onChange = jest.fn();
      modifyNumber({
        stringValue: "-100",
        direction: "plus",
        inputProps: { min: 0, max: 10 },
        valueAsNumber: true,
        onChange,
      });
      expect(onChange).toHaveBeenCalledWith(0);
    });

    it("minus: returns string when valueAsNumber is false with min", () => {
      const onChange = jest.fn();
      modifyNumber({
        stringValue: "5",
        direction: "minus",
        inputProps: { min: 0 },
        valueAsNumber: false,
        onChange,
      });
      expect(onChange).toHaveBeenCalledWith("4");
    });

    it("plus: uses step=1 fallback when step is 0", () => {
      const onChange = jest.fn();
      modifyNumber({
        stringValue: "5",
        direction: "plus",
        inputProps: { step: 0 },
        onChange,
      });
      // step || 1 => 0 || 1 => 1, so 5+1=6
      expect(onChange).toHaveBeenCalledWith("6");
    });

    it("minus: uses step=1 fallback when step is 0", () => {
      const onChange = jest.fn();
      modifyNumber({
        stringValue: "5",
        direction: "minus",
        inputProps: { step: 0 },
        onChange,
      });
      // step || 1 => 0 || 1 => 1, so 5-1=4
      expect(onChange).toHaveBeenCalledWith("4");
    });

    it("plus: returns number when valueAsNumber=true with max only", () => {
      const onChange = jest.fn();
      modifyNumber({
        stringValue: "5",
        direction: "plus",
        inputProps: { max: 10 },
        valueAsNumber: true,
        onChange,
      });
      expect(onChange).toHaveBeenCalledWith(6);
    });

    it("minus: returns number when valueAsNumber=true with min only", () => {
      const onChange = jest.fn();
      modifyNumber({
        stringValue: "5",
        direction: "minus",
        inputProps: { min: 0 },
        valueAsNumber: true,
        onChange,
      });
      expect(onChange).toHaveBeenCalledWith(4);
    });

    it("plus: returns string when no min or max and no valueAsNumber", () => {
      const onChange = jest.fn();
      modifyNumber({
        stringValue: "5",
        direction: "plus",
        inputProps: {},
        onChange,
      });
      expect(onChange).toHaveBeenCalledWith("6");
    });

    it("minus: returns string when no min or max and no valueAsNumber", () => {
      const onChange = jest.fn();
      modifyNumber({
        stringValue: "5",
        direction: "minus",
        inputProps: {},
        onChange,
      });
      expect(onChange).toHaveBeenCalledWith("4");
    });
  });
});
