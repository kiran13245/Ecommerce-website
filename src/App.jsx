import React, { useEffect, useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { CartProvider } from "./context/CartContext";
import { WishlistProvider } from "./context/WishlistContext";
import routes from "./routes";
import Loading from "./components/common/components/Loading";
import ScrollToTop from "./components/common/components/ScrollToTop";
function App() {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    
    const fetchData = async () => {
      try {
       
        await new Promise((resolve) => setTimeout(resolve, 1000));
        setIsLoaded(true); 
      } catch (error) {
        console.error("Error loading data:", error);
       
      }
    };

    fetchData();
  }, []);
  return (
    <Router>
      <div dir="ltr" className={`font-poppins max-w-[2536px] mx-auto`}>
        <CartProvider>
          <WishlistProvider>
            {isLoaded ? (
              <React.Fragment>
                <Routes>
                  {routes.map((route, index) => (
                    <Route
                      key={index}
                      path={route.path}
                      element={<route.element />}
                    >
                      {route.children &&
                        route.children.map((childRoute, childIndex) => (
                          <Route
                            key={childIndex}
                            path={childRoute.path}
                            element={<childRoute.element />}
                          />
                        ))}
                    </Route>
                  ))}
                </Routes>
                <ScrollToTop />
              </React.Fragment>
            ) : (
              <Loading />
            )}
          </WishlistProvider>
        </CartProvider>
      </div>
    </Router>
  );
}
export default App;