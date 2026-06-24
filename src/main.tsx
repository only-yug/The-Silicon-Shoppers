import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { appStore } from "./store/AppStore.tsx";
import { Provider } from "react-redux";
import { ToastProvider } from "./context/ToastContext";
import '@fontsource/dm-sans/index.css';
createRoot(document.getElementById('root')!).render(
    <StrictMode>
        <Provider store={appStore}>
            <ToastProvider>
                <App />
            </ToastProvider>
        </Provider>
    </StrictMode>,
)
