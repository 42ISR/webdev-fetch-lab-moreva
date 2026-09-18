import { Route, Routes } from "react-router-dom"
import Header from './components/Header/Header';
import Footer from './components/Footer/Footer';
import HomePage from './pages/HomePage/HomePage';

function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Main />} />
              <Route path="favorites" element={<Favorites />} />
              <Route path="search" element={<Search />} />
              <Route path="book/:id" element={<Book />} />
      
      </Route>
    </Routes>
  );
}

export default App;
