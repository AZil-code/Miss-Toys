import { useEffect, useState } from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
// import './App.css'
import './assets/css/index.css';
import { Home } from './pages/Home';
import { AppHeader } from './cmps/AppHeader';
import { ToyIndex } from './pages/ToyIndex';
import { loadToys } from './store/actions/toy.actions';
import { ToyEdit } from './pages/ToyEdit';
import { ToyDetails } from './pages/ToyDetails';
import { UserMsg } from './cmps/UserMsg';

function App() {
   const [count, setCount] = useState(0);

   useEffect(() => {
      loadToys();
   }, []);

   return (
      <Router>
         <AppHeader />
         <main>
            <Routes>
               <Route path="/" element={<Home count={count} setCount={setCount} />} />
               <Route path="/toy" element={<ToyIndex />} />
               <Route path="/toy/edit/:toyId?" element={<ToyEdit />} />
               <Route path="/toy/:toyId" element={<ToyDetails />} />
            </Routes>
         </main>
         <UserMsg />
      </Router>
   );
}

export default App;
