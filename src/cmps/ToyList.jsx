import { Link } from 'react-router-dom';
import { ToyPreview } from './ToyPreview';
import { showErrorMsg } from '../services/event-bus.service';
import { removeToyOptimistic } from '../store/actions/toy.actions';
import { useEffect, useState } from 'react';

export function ToyList({ toys, sortBy }) {
   const [toyList, setToyList] = useState(toys);

   useEffect(() => {
      reloadToys();
   }, [toys]);

   useEffect(() => {
      sortToys();
   }, [sortBy]);

   function reloadToys() {
      setToyList([...toys]);
   }

   async function onRemoveToy(toyId) {
      try {
         await removeToyOptimistic(toyId);
      } catch (error) {
         showErrorMsg('Cannot remove toy');
      }
   }

   function sortToys() {
      setToyList([
         ...toyList.sort((t1, t2) => {
            let { field, isDesc } = sortBy;
            isDesc = isDesc ? -1 : 1;
            switch (typeof t1[field]) {
               case 'number':
                  return isDesc * (t1[field] - t2[field]);
               case 'string':
                  return isDesc * t1[field].localeCompare(t2[field]);
            }
         }),
      ]);
   }

   return (
      <ul className="toy-list">
         {toyList.map((toy) => (
            <li className="toy-card" key={toy._id}>
               <ToyPreview toy={toy} />
               <section className="toy-actions">
                  <button onClick={() => onRemoveToy(toy._id)}>Remove</button>
                  <Link to={`/toy/edit/${toy._id}`}>
                     <button>Edit</button>
                  </Link>
               </section>
            </li>
         ))}
      </ul>
   );
}
