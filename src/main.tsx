import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { Provider } from 'react-redux'
import { ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'
import './index.min.css'
import App from './App.tsx'
import store from './service/store'
import { loadCart } from './service/cart/cartSlice'
import { loadCartFromLocalStorage } from './service/cart/saga'

// Load cart from localStorage on app initialization
const savedCart = loadCartFromLocalStorage()
if (savedCart.length > 0) {
  store.dispatch(loadCart(savedCart))
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Provider store={store}>
      <App />
      <ToastContainer
        position="bottom-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop
        closeOnClick
        pauseOnHover
        theme="dark"
      />
    </Provider>
  </StrictMode>,
)
