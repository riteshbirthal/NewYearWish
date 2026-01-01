import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import WishPage from './pages/WishPage';
import './App.css';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/wish/:uniqueId" element={<WishPage />} />
      </Routes>
    </Router>
  );
}

export default App;
