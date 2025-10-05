import { useSelector } from 'react-redux';
import { ToyList } from '../cmps/ToyList.jsx';
import { Link, useSearchParams } from 'react-router-dom';
import { ToyFilter } from '../cmps/ToyFilter.jsx';
import { useEffect, useState } from 'react';
import { loadToys, setFilter } from '../store/actions/toy.actions.js';
import { toyService } from '../services/toy.service.js';
import { getExistingProperties } from '../services/util.service.js';

export function ToyIndex() {
   const toys = useSelector((storeState) => storeState.toyModule.toys);
   const filterBy = useSelector((storeState) => storeState.toyModule.filterBy);
   const [searchParams, setSearchParams] = useSearchParams();
   const [sortBy, setSortBy] = useState(toyService.getDefaultSort());

   useEffect(() => {
      setFilter(toyService.getFilterFromSearchParams(searchParams));
   }, []);

   useEffect(() => {
      setSearchParams(getExistingProperties(filterBy));
      loadToys();
   }, [filterBy]);

   function onSetFilterBy(newFilter) {
      setFilter(newFilter);
   }

   function onSortBy(newSort) {
      setSortBy((prev) => ({ ...prev, ...newSort }));
   }

   return (
      <>
         <h1>Toys</h1>
         <ToyFilter filterBy={filterBy} onSetFilterBy={onSetFilterBy} onSortBy={onSortBy} sortBy={sortBy} />
         <section className="toy-index">
            {toys.length === 0 ? <div>No toys to load!</div> : <ToyList toys={toys} sortBy={sortBy} />}
            <Link to={`/toy/edit`}>
               <button>Add</button>
            </Link>
         </section>
      </>
   );
}
