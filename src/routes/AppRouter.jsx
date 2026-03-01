import { createBrowserRouter } from "react-router-dom";
import MainLayout from "../components/layouts/MainLayout";
import Home from "../pages/Home";
import AddCoffee from "../pages/AddCoffee";
import Coffee from "../pages/Coffee";

const router = createBrowserRouter([
    {
        path: '/',
        element: <MainLayout />,
        errorElement: <h1>404 Error!</h1>,
        children: [
            {
                index: true,
                element: <Home />,
                loader: async () => {
                    const response = await fetch('/coffee.json');
                    return response.json();
                },
            },
            { path: '/add-coffee', element: <AddCoffee /> },
            {
                path: '/coffee/:id',
                element: <Coffee />,
                loader: async () => {
                    const response = await fetch('/coffee.json');
                    return response.json();
                }
            },
        ]
    }
])

export default router;