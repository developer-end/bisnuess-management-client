interface ProtectedRouteProps {
    children: React.ReactNode;
}

const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ children }) => {
    // Render children (MainLayout) which contains <Outlet /> for nested routes
    return <>{children}</>
}

export default ProtectedRoute 