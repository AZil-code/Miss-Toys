import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { showErrorMsg } from '../services/event-bus.service';
import { toyService } from '../services/toy.service';

export function ToyDetails() {
   const { toyId } = useParams();
   const [toy, setToy] = useState({});

   useEffect(() => {
      loadToy();
   }, []);

   async function loadToy() {
      try {
         console.log('loading');
         const toy = await toyService.get(toyId);
         console.log(toy);
         setToy(toy);
      } catch (error) {
         console.error('Cannot load toy', error);
         showErrorMsg('Failed loading toy!');
      }
   }

   return (
      <section className="toy-details">
         <h1>{toy.name}</h1>
         <h2>Price: {toy.price}</h2>
         <h2>In Stock: {toy.inStock ? 'Yes' : 'No'}</h2>
         <h2>Labels: {toy.labels?.join(', ')}</h2>
      </section>
   );
}
