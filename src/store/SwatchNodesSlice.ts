import {createSlice, type PayloadAction} from "@reduxjs/toolkit";
import type SwatchNode from "../types/SwatchNode";
import {getRandomHexCode} from "../utils/color.ts";

export type SwatchNodesState = Record<string, SwatchNode>;

const initialState: SwatchNodesState = {
  "0": {id: "0", name: "White", code: "#FFFFFF"},
  "1": {id: "1", name: "Black", code: "#000000"},
};

export const swatchNodesSlice = createSlice({
  name: "swatches",
  initialState,
  reducers: {
    addSwatch(state, action: PayloadAction<SwatchNode>) {
      state[action.payload.id] = action.payload;
    },
    removeSwatch(state, action: PayloadAction<string>) {
      delete state[action.payload];
    },
    editColorName(state, action: PayloadAction<{ id: string; name: string }>) {
      const swatchNode = state[action.payload.id];
      if (swatchNode) {
        swatchNode.name = action.payload.name;
      }
    },
    editColorCode(state, action: PayloadAction<{ id: string; code: string }>) {
      const swatchNode = state[action.payload.id];
      if (swatchNode) {
        swatchNode.code = action.payload.code;
      }
    },
    createNewSwatch(state) {
      const newUUID = crypto.randomUUID();
      const newSwatch: SwatchNode = {
        id: newUUID,
        name: `Color ${Object.keys(state).length + 1}`,
        code: getRandomHexCode()
      };
      state[newSwatch.id] = newSwatch;
    }
  }
});

export default swatchNodesSlice.reducer;
export const {
  addSwatch,
  removeSwatch,
  editColorName,
  editColorCode,
  createNewSwatch
} = swatchNodesSlice.actions;
