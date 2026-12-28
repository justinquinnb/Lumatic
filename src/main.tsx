import {StrictMode} from 'react'
import {createRoot} from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import {Provider} from "react-redux";
import {lumaticStore} from "./store/LumaticStore.ts";
import {DevSupport} from "@react-buddy/ide-toolbox";
import {ComponentPreviews, useInitial} from "@/dev";
import a11y from '@colordx/core/plugins/a11y';
import {extend} from "@colordx/core";

extend([a11y]);

createRoot(document.getElementById('root')!).render(
    <StrictMode>
      <Provider store={lumaticStore}>
        <DevSupport ComponentPreviews={ComponentPreviews}
                    useInitialHook={useInitial}
        >
          <App />
        </DevSupport>
      </Provider>
    </StrictMode>,
)
