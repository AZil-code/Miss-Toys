import { useEffect, useState } from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
// import './App.css'
import './assets/css/index.css';
import { Home } from './pages/Home';
import { AppHeader } from './cmps/AppHeader';
import { ToyIndex } from './pages/ToyIndex';
import { loadToys } from './store/actions/toy.actions';
import { useSelector } from 'react-redux';
import { ToyEdit } from './pages/ToyEdit';

function App() {
   const [count, setCount] = useState(0);
   const filterBy = useSelector((storeState) => storeState.toyModule.filterBy);

   useEffect(() => {
      loadToys(filterBy);
   }, []);

   return (
      <Router>
         <AppHeader />
         <Routes>
            <Route path="/" element={<Home count={count} setCount={setCount} />} />
            <Route path="/toy" element={<ToyIndex />} />
            <Route path="/toy/edit/:toyId?" element={<ToyEdit />} />
         </Routes>
      </Router>
   );
}

export default App;
