import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { Provider } from 'react-redux' // optional - if using Redux
import App from './App.jsx'
import './index.css'

// Optional: Global styles or theme provider
// import { ThemeProvider } from './contexts/ThemeContext'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      {/* <Provider store={store}> */}
        {/* <ThemeProvider> */}
          <App />
        {/* </ThemeProvider> */}
      {/* </Provider> */}
    </BrowserRouter>
  </React.StrictMode>,
)