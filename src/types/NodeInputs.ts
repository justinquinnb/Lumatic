export type SwatchRef = { type: "swatch"; id: string };
export type SwitchRef = { type: "switch"; id: string };

export type SwitchInputRef = SwatchRef;
export type AnyInputRef = SwatchRef | SwitchRef;
export type ContextInputRef = AnyInputRef;
