import {createSlice, type PayloadAction} from "@reduxjs/toolkit";
import type VariableNode from "../types/VariableNode";

export type VariableNodesState = Record<string, VariableNode>;

const initialState: VariableNodesState = {
  "0": {id: "0", lightColorId: "0", darkColorId: "1"},
};

export const variableNodesSlice = createSlice({
  name: "variables",
  initialState,
  reducers: {
    addVariable(state, action: PayloadAction<VariableNode>) {
      state[action.payload.id] = action.payload;
    },
    removeVariable(state, action: PayloadAction<string>) {
      delete state[action.payload];
    },
    editLightColorId(state, action: PayloadAction<{ id: string; lightColorId: string }>) {
      const variableNode = state[action.payload.id];
      if (variableNode) {
        variableNode.lightColorId = action.payload.lightColorId;
      }
    },
    editDarkColorId(state, action: PayloadAction<{ id: string; darkColorId: string }>) {
      const variableNode = state[action.payload.id];
      if (variableNode) {
        variableNode.darkColorId = action.payload.darkColorId;
      }
    }
  }
});

export default variableNodesSlice.reducer;
