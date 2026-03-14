import { BrowserRouter, Routes, Route, Outlet } from 'react-router-dom';
import Home from './Pages/Home';
import Shop from './Pages/Shop'
import Admin from './Pages/Admin'
import { CoffeeOptionsProvider } from './hooks/CoffeeContext';


function App() {
  return (
    <CoffeeOptionsProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" index element={<Home />} />
          <Route path="shop" element={<Shop />} />
          <Route path="admin" element={<Admin />} />
        </Routes>
      </BrowserRouter>
    </CoffeeOptionsProvider>
  );
}

export default App;