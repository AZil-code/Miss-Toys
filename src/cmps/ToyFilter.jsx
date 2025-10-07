import { useEffect, useRef, useState } from 'react';
import { labels, toyService } from '../services/toy.service';
import { debounce, handleMutliSelectChange } from '../services/util.service';
import { showSuccessMsg } from '../services/event-bus.service';
import downArrow from '../assets/down-arrow.svg';

export function ToyFilter({ filterBy, onSetFilterBy, onSortBy, sortBy }) {
   const [filterToEdit, setFilterToEdit] = useState(filterBy);
   const onSetFilterByDebounce = useRef(debounce(onSetFilterBy, 500)).current;

   useEffect(() => {
      onSetFilterByDebounce(filterToEdit);
   }, [filterToEdit]);

   function handleChange({ target }) {
      let { name: field, value, type } = target;
      switch (type) {
         case 'number':
         case 'range':
            value = +value;
            break;
         case 'checkbox':
            value = target.checked;
            break;
         case 'radio':
            {
               //   Has a bug - when clicking btn1 -> btn2 -> btn1, btn1 doesn't get checked because prev is 'true'
               const prev = target.getAttribute('previous');
               if (prev) target.checked = false;
               target.setAttribute('previous', prev ? '' : 'true');
               value = !target.checked ? undefined : value === '1' ? true : false;
            }
            break;
         case 'select-multiple':
            value = handleMutliSelectChange(target);
            break;
      }
      setFilterToEdit({ ...filterToEdit, [field]: value });
   }

   function resetFilter() {
      showSuccessMsg('Filter reset!');
      setFilterToEdit(toyService.getDefaultFilter());
      onSortBy(toyService.getDefaultSort());
   }

   function onSort({ target }) {
      let { name: field, value, checked, type } = target;
      value = type === 'checkbox' ? checked : value; // When using checkbox for asc/desc
      onSortBy({ [field]: value });
   }

   function onSortOrder(ev) {
      ev.preventDefault();
      onSortBy({ isDesc: !sortBy.isDesc });
   }

   return (
      <section className="toy-filter">
         <h3>Filter</h3>
         <form className="filter-fields">
            <label htmlFor="name">Name</label>
            <input
               onChange={handleChange}
               type="text"
               value={filterToEdit.name || ''}
               name="name"
               id="name"
               placeholder="Toy name"
            />
            <label htmlFor="maxPrice">Price</label>
            <input
               onChange={handleChange}
               type="range"
               value={filterToEdit.maxPrice}
               name="maxPrice"
               id="maxPrice"
               min="0"
               max="3000"
            />
            <label htmlFor="labels">Labels</label>
            <select multiple onChange={handleChange} name="labels" id="labels">
               {labels.map((label) => (
                  <option key={label} selected={filterToEdit.labels.includes(label)}>
                     {label}
                  </option>
               ))}
            </select>
            <div className="radio-group">
               In Stock?
               <div>
                  <input
                     onClick={handleChange}
                     type="radio"
                     checked={filterToEdit.inStock === true}
                     id="in-stock-true"
                     name="inStock"
                     value="1"
                     previous=""
                  />
                  <label htmlFor="in-stock-true">Yes</label>
               </div>
               <div>
                  <input
                     onClick={handleChange}
                     type="radio"
                     checked={filterToEdit.inStock === false}
                     id="in-stock-false"
                     name="inStock"
                     value="0"
                     previous=""
                  />
                  <label htmlFor="in-stock-false">No</label>
               </div>
            </div>
         </form>
         <form className="sort-by-from">
            <label htmlFor="field">Sort By</label>
            <select onChange={onSort} name="field" id="field" value={sortBy.field}>
               <option value="">--</option>
               <option value="name">Name</option>
               <option value="price">Price</option>
               <option value="createdAt">Created Date</option>
            </select>
            <label htmlFor="isDesc">Descending?</label>
            {/* <input type="checkbox" name="isDesc" onChange={onSort} checked={sortBy.isDesc} /> */}
            <button onClick={onSortOrder} disabled={sortBy.field ? false : true} className="simple-button">
               <img
                  src={downArrow}
                  className={`icon ${sortBy.isDesc ? '' : 'asc'}`}
                  alt={sortBy.isDesc ? 'Descending' : 'Ascending'}
               />
            </button>
         </form>
         <button onClick={resetFilter}>Reset</button>
      </section>
   );
}
