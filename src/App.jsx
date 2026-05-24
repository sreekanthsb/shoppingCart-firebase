// App.js
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { routes } from "./routes/routes";
import PrivateRoute from "./routes/PrivateRoute";
import { AuthProvider } from "./context/AuthContexts";
import ProductProvider, { ProductContext } from './context/ProductProvider';


function renderRoutes(routeList) {
  return routeList.map(({ path, element, isPrivate, children }) => {
    const wrappedElement = isPrivate ? (
      <PrivateRoute>{element}</PrivateRoute>
    ) : (
      element
    );

    if (children) {
      return (
        <Route key={path} path={path} element={wrappedElement}>
          {renderRoutes(children)}
        </Route>
      );
    }

    return <Route key={path} path={path} element={wrappedElement} />;
  });
}

function App() {
  return (
    <AuthProvider>
      <ProductProvider>
        <Router>
          <Routes>{renderRoutes(routes)}</Routes>
        </Router>
      </ProductProvider>
    </AuthProvider>
  );
}

export default App;
