import {createSlice, type PayloadAction} from "@reduxjs/toolkit";
import type ContextNode from "../types/ContextNode";
import type { NamedState } from "../types/ContextNode";

export type ContextNodesState = Record<string, ContextNode>;

const initialState: ContextNodesState = {
  "0": {
    id: "0",
    name: "Default Text on Page",
    states: {base: "Base", bgColorId: "0", fgColorId: "1"}
  },
};

export const contextNodesSlice = createSlice({
  name: "contexts",
  initialState,
  reducers: {
    addContext(state, action: PayloadAction<ContextNode>) {
      state[action.payload.id] = action.payload;
    },
    removeContext(state, action: PayloadAction<string>) {
      delete state[action.payload];
    },
    editName(state, action: PayloadAction<{id: string; name: string}>) {
      const contextNode = state[action.payload.id];
      if (contextNode) {
        contextNode.name = action.payload.name;
      }
    },
    addState(state, action: PayloadAction<{id: string; state: NamedState}>) {
      const contextNode = state[action.payload.id];
      if (contextNode) {
        contextNode.states.push(action.payload.state);
      }
    },
    removeState(state, action: PayloadAction<{id: string; name: string}>) {
      const contextNode = state[action.payload.id];
      if (contextNode) {
        delete contextNode.states[action.payload.name];
      }
    },
    editStateBg(state, action: PayloadAction<{id: string; name: string; bgColorId: string}>) {
      const contextNode = state[action.payload.id];
      if (contextNode) {
        contextNode.states[action.payload.name].bgColorId = action.payload.bgColorId;
      }
    },
    editStateFg(state, action: PayloadAction<{id: string; name: string; fgColorId: string}>) {
      const contextNode = state[action.payload.id];
      if (contextNode) {
        contextNode.states[action.payload.name].fgColorId = action.payload.fgColorId;
      }
    }
  }
});

export default contextNodesSlice.reducer;
