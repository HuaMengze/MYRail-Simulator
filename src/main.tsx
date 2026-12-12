import { createRoot } from 'react-dom/client'
import { App } from './ui/app'
import './ui/styles.css'
import './ui/cab-layout.css'
import './ui/dialogs.css'
import './ui/route-map.css'
import './ui/photo.css'

createRoot(document.getElementById('root')!).render(<App />)
