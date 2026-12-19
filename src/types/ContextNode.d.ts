export default interface ContextNode {
  id: string,
  name: string,
  states: Record<string, FgBgPair>
}

export interface NamedState {
  name: string,
  fgBgPair: FgBgPair
}

export interface FgBgPair {
  fgColorId: string,
  bgColorId: string
}