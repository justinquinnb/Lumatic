import {StrictMode} from 'react'
import {createRoot} from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import {Provider} from "react-redux";
import {lumaticaStore} from "./store/LumaticaStore.ts";
import {DevSupport} from "@react-buddy/ide-toolbox";
import {ComponentPreviews, useInitial} from "@/dev";

createRoot(document.getElementById('root')!).render(
    <StrictMode>
      <Provider store={lumaticaStore}>
        <DevSupport ComponentPreviews={ComponentPreviews}
                    useInitialHook={useInitial}
        >
          <App />
        </DevSupport>
      </Provider>
    </StrictMode>,
)
