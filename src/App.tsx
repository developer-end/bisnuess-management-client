import { BrowserRouter } from "react-router-dom";
import "./App.css";
// import './App.min.css'
import AppRouter from "./routes/AppRoutes";

function App() {
    return (
        <>
            <BrowserRouter>
                <AppRouter />
            </BrowserRouter>
        </>
    );
}

export default App;
