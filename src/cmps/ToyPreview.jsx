import { Link } from 'react-router-dom';

export function ToyPreview({ toy }) {
   return (
      <section className="toy-preview">
         <h2>
            <Link to={`/toy/${toy._id}`}>{toy.name}</Link>
         </h2>
         <p>Price: {toy.price}</p>
         <p>In Stock: {toy.inStock ? 'Yes' : 'No'}</p>
      </section>
   );
}
