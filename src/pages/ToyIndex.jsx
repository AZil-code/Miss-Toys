import { useSelector } from 'react-redux';
import { ToyList } from '../cmps/ToyList.jsx';
import { Link } from 'react-router-dom';

export function ToyIndex() {
   const toys = useSelector((storeState) => storeState.toyModule.toys);

   return (
      <>
         <h1>Toy Index</h1>
         <section className="toy-index">
            {toys.length === 0 ? <div>No toys to load!</div> : <ToyList toys={toys} />}
            <Link to={`/toy/edit`}>
               <button>Add</button>
            </Link>
         </section>
      </>
   );
}
