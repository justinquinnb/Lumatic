import {createSlice, type PayloadAction} from "@reduxjs/toolkit";
import type ContextNode from "@/types/ContextNode.ts";
import type { NamedState } from "@/types/ContextNode.ts";

export type ContextNodesState = Record<string, ContextNode>;

const initialState: ContextNodesState = {
  "0": {
    id: "0",
    name: "Default Text on Page",
    states: {"base": {bgColorId: "0", fgColorId: "1"}}
  }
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
    editContextName(state, action: PayloadAction<{ id: string; name: string }>) {
      const contextNode = state[action.payload.id];
      if (contextNode) {
        contextNode.name = action.payload.name;
      }
    },
    addState(state, action: PayloadAction<{ id: string; state: NamedState }>) {
      const contextNode = state[action.payload.id];
      if (contextNode && !(action.payload.state.name in contextNode.states)) {
        contextNode.states[action.payload.state.name] = action.payload.state.fgBgPair;
      }
    },
    removeState(state, action: PayloadAction<{ id: string; name: string }>) {
      const contextNode = state[action.payload.id];
      if (contextNode && action.payload.name in contextNode.states) {
        delete contextNode.states[action.payload.name];
      }
    },
    editStateBg(state, action: PayloadAction<{ id: string; name: string; bgColorId: string }>) {
      const contextNode = state[action.payload.id];
      if (contextNode && action.payload.name in contextNode.states) {
        contextNode.states[action.payload.name].bgColorId = action.payload.bgColorId;
      }
    },
    editStateFg(state, action: PayloadAction<{ id: string; name: string; fgColorId: string }>) {
      const contextNode = state[action.payload.id];
      if (contextNode && action.payload.name in contextNode.states) {
        contextNode.states[action.payload.name].fgColorId = action.payload.fgColorId;
      }
    },
    editStateName(state, action: PayloadAction<{ id: string; oldName: string; newName: string }>) {
      const contextNode = state[action.payload.id];
      if (contextNode && action.payload.oldName in contextNode.states && !(action.payload.newName in contextNode.states)) {
        contextNode.states[action.payload.newName] = contextNode.states[action.payload.oldName];
        delete contextNode.states[action.payload.oldName];
      }
    },
    createNewContext(state, action: PayloadAction<{
      fgColorId: string, bgColorId: string
    }>) {
      const newUUID = crypto.randomUUID();
      const newContext: ContextNode = {
        id: newUUID,
        name: `Context ${Object.keys(state).length + 1}`,
        states: {"base": {fgColorId: action.payload.fgColorId, bgColorId: action.payload.bgColorId}}
      };
      state[newContext.id] = newContext
    }
  }
});

export default contextNodesSlice.reducer;
export const {
  addContext,
  removeContext,
  editContextName,
  addState,
  removeState,
  editStateBg,
  editStateFg,
  editStateName,
  createNewContext
} = contextNodesSlice.actions;
