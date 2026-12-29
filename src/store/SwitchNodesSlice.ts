import {createSlice, type PayloadAction} from "@reduxjs/toolkit";
import type SwitchNode from "@/types/SwitchNode.ts";
import type {SwitchInputRef} from "@/types/NodeInputs.ts";

export type SwitchNodesState = Record<string, SwitchNode>;

const initialState: SwitchNodesState = {
  "0": {
    id: "0",
    name: "Background",
    lightColor: {id: "0", type: "swatch"},
    darkColor: {id: "1", type: "swatch"}
  },
  "1": {
    id: "1",
    name: "Foreground",
    lightColor: {id: "1", type: "swatch"},
    darkColor: {id: "0", type: "swatch"}
  }
};

export const switchNodesSlice = createSlice({
  name: "switches",
  initialState,
  reducers: {
    addSwitch(state, action: PayloadAction<SwitchNode>) {
      state[action.payload.id] = action.payload;
    },
    removeSwitch(state, action: PayloadAction<string>) {
      delete state[action.payload];
    },
    editSwitchName(state, action: PayloadAction<{ id: string; name: string }>) {
      const switchNode = state[action.payload.id];
      if (switchNode) {
        switchNode.name = action.payload.name;
      }
    },
    editLightColorId(state, action: PayloadAction<{ id: string; lightColor: SwitchInputRef }>) {
      const switchNode = state[action.payload.id];
      if (switchNode) {
        switchNode.lightColor = action.payload.lightColor;
      }
    },
    editDarkColorId(state, action: PayloadAction<{ id: string; darkColor: SwitchInputRef }>) {
      const switchNode = state[action.payload.id];
      if (switchNode) {
        switchNode.darkColor = action.payload.darkColor;
      }
    },
    createNewSwitch(state, action: PayloadAction<{
      name?: string,
      lightColor: SwitchInputRef;
      darkColor: SwitchInputRef
    }>) {
      const newUUID = crypto.randomUUID();
      const newSwitch: SwitchNode = {
        id: newUUID,
        name: (action.payload.name) ? action.payload.name : `Switch ${Object.keys(state).length + 1}`,
        lightColor: action.payload.lightColor,
        darkColor: action.payload.darkColor,
      };
      state[newSwitch.id] = newSwitch
    }
  }
});

export default switchNodesSlice.reducer;
export const {
  addSwitch,
  editSwitchName,
  removeSwitch,
  editLightColorId,
  editDarkColorId,
  createNewSwitch
} = switchNodesSlice.actions;
