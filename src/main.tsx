import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { ThemeProvider } from '@emotion/react'
import theme from './theme/Theme'
import EstiloGlobal from './theme/EstiloGlobal.tsx'
import App from './App.tsx'
import { BrowserRouter } from 'react-router'
import AuthProvider from './context/AuthContext.tsx'


createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ThemeProvider theme={theme}>
      <EstiloGlobal />
        <BrowserRouter>
          <AuthProvider>
            <App />
          </AuthProvider>
        </BrowserRouter>
    </ThemeProvider>
  </StrictMode>
)
