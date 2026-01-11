import { Routes, Route } from 'react-router-dom';
import ProtectedRoute from './ProductedRoutes';
import Dashboard from '../components/Pages/Dashboard';
import PageNotFound from '../components/Pages/PageNotFound';
// import About from '../components/Pages/About';
// import Shop from '../components/Pages/Shop';

import Products from '../components/Pages/Products';
// import Reports from '../components/Pages/Reports';
import Cart from '../components/Pages/Cart';
import { MainLayout } from '../components/Layout/MainLayout';



const AppRoutes = () => {

    // const navigate = useNavigate()

    return (
        <Routes>

            <Route path="/" element={<ProtectedRoute><MainLayout /></ProtectedRoute>}>
                <Route index element={<Products />} />
                {/* <Route path='/home' element={<Home />} /> */}
                <Route path='/dashboard' element={<Dashboard />} />
                <Route path='/products' element={<Products />} />
                <Route path='/cart' element={<Cart />} />
                {/* <Route path='/reports' element={<Reports />} /> */}
                {/* <Route path='/about' element={<About />} /> */}
                {/* <Route path='/shop' element={<Shop />} /> */}
            </Route>

            {/* Catch-all route for undefined pages - without layout */}
            <Route path="*" element={<PageNotFound />} />

        </Routes>
    )

}

export default AppRoutes;
