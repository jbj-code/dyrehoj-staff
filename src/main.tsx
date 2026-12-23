import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { HashRouter } from 'react-router-dom'
import '@fontsource-variable/newsreader'
import './styles.css'
import { AppProvider } from './data/store'
import App from './App'
createRoot(document.getElementById('root')!).render(<StrictMode><AppProvider><HashRouter><App /></HashRouter></AppProvider></StrictMode>)
