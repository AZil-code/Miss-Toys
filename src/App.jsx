import { useState } from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
// import './App.css'
import './assets/css/index.css';
import { Home } from './pages/Home';
import { AppHeader } from './cmps/AppHeader';

function App() {
   const [count, setCount] = useState(0);

   return (
      <Router>
         <AppHeader />
         <Routes>
            <Route path="/" element={<Home count={count} setCount={setCount} />} />
         </Routes>
      </Router>
   );
}

export default App;
