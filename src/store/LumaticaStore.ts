import {configureStore} from "@reduxjs/toolkit";
import swatchNodesReducer from "./SwatchNodesSlice.ts";
import variableNodesReducer from "./VariableNodesSlice.ts";
import contextNodesReducer from "./ContextNodesSlice.ts";
import viewSettingsReducer from "./ViewSettingsSlice.ts";

import { useDispatch, useSelector } from 'react-redux'

export const lumaticaStore = configureStore({
  reducer: {
    swatchNodes: swatchNodesReducer,
    variableNodes: variableNodesReducer,
    contextNodes: contextNodesReducer,
    viewSettings: viewSettingsReducer
  },
});

export type RootState = ReturnType<typeof lumaticaStore.getState>;
export type AppDispatch = typeof lumaticaStore.dispatch;

export const getSwatches = (state: RootState) => state.swatchNodes;

export const useAppDispatch = useDispatch.withTypes<AppDispatch>()
export const useAppSelector = useSelector.withTypes<RootState>()