import {configureStore} from "@reduxjs/toolkit";
import swatchNodesReducer from "./SwatchNodesSlice.ts";
import switchNodesReducer from "./SwitchNodesSlice.ts";
import contextNodesReducer from "./ContextNodesSlice.ts";
import appSettingsReducer from "./AppSettingsSlice.ts";

import { useDispatch, useSelector } from 'react-redux'

export const lumaticStore = configureStore({
  reducer: {
    swatchNodes: swatchNodesReducer,
    switchNodes: switchNodesReducer,
    contextNodes: contextNodesReducer,
    appSettings: appSettingsReducer
  },
});

export type RootState = ReturnType<typeof lumaticStore.getState>;
export type AppDispatch = typeof lumaticStore.dispatch;

export const getSwatches = (state: RootState) => state.swatchNodes;

export const useAppDispatch = useDispatch.withTypes<AppDispatch>()
export const useAppSelector = useSelector.withTypes<RootState>()