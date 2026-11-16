import { type Option } from "../ComboBox.types";

const mockOptions = [
  { value: 0, label: "The cosmos awaits" },
  {
    value: 1,
    label:
      "As a patch of light Orion's sword the sky calls to us something incredible is waiting",
  },
  { value: 2, label: "Drake Equation bits of moving (fluff)" },
  { value: 3, label: "Number one the ash of stellar alchemy" },
  { value: 4, label: "Creatures of the cosmos" },
  { value: 5, label: "The ash of stellar alchemy" },
  { value: 6, label: "Kindling the energy hidden in matter" },
  {
    value: 7,
    label: "The universe vastness is bearable only through love",
    disabled: true,
  },
] as Option<number>[];

export default mockOptions;
