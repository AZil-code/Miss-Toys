import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { labels, toyService } from '../services/toy.service';
import { showErrorMsg, showSuccessMsg } from '../services/event-bus.service';
import { saveToy } from '../store/actions/toy.actions';
import { handleMutliSelectChange } from '../services/util.service';

export function ToyEdit() {
   const { toyId } = useParams();
   const navigate = useNavigate();
   const [toyToEdit, setToyToEdit] = useState(toyService.getDefaultToy());

   console.log(toyToEdit);

   useEffect(() => {
      if (toyId) loadToy();
   }, []);

   async function loadToy() {
      try {
         const toy = await toyService.get(toyId);
         setToyToEdit(toy);
      } catch (error) {
         showErrorMsg('Failed loading toy!');
         console.error('Cannot load toy', error);
      }
   }

   function handleChange({ target }) {
      let { name: field, value, type } = target;
      //   console.log(target.type);

      switch (type) {
         case 'number':
         case 'range':
            value = +value;
            break;
         case 'checkbox':
            value = target.checked;
            break;
         case 'select-multiple':
            value = handleMutliSelectChange(target);
            break;
      }

      setToyToEdit((prev) => ({ ...prev, [field]: value }));
   }

   async function onSubmit(ev) {
      ev.preventDefault();
      try {
         const toy = await saveToy(toyToEdit);
         showSuccessMsg('Toy saved!');
         navigate(`/toy`);
         //  navigate(`/toy/${toy._id}`);
      } catch (error) {
         showErrorMsg('Failed saving toy!');
      }
   }

   return (
      <section className="toy-edit">
         <h1>{toyId ? 'Edit' : 'Add'} Toy</h1>
         <form onSubmit={onSubmit}>
            <label htmlFor="name">Name</label>
            <input
               onChange={handleChange}
               type="text"
               value={toyToEdit.name || ''}
               name="name"
               id="name"
               placeholder="Toy name"
            />
            <label htmlFor="price">Price</label>
            <input onChange={handleChange} type="number" value={toyToEdit.price || ''} name="price" id="price" />
            <label htmlFor="labels">Labels</label>
            <select multiple onChange={handleChange} name="labels" id="labels">
               {labels.map((label) => (
                  <option selected={toyToEdit.labels.includes(label)}>{label}</option>
               ))}
            </select>
            <label htmlFor="inStock">In Stock?</label>
            <input onChange={handleChange} type="checkbox" checked={toyToEdit.inStock} name="inStock" id="inStock" />

            <button type="submit">Save</button>
         </form>
      </section>
   );
}
