export default interface ContextNode {
  id: string,
  name: string,
  states: Record<string, FgBgPair>
}

export interface NamedState {
  name: string,
  fgColorId: string,
  bgColorId: string
}