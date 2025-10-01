export function ToyPreview({ toy }) {
   return (
      <section className="toy-preview">
         <h3>{toy.name}</h3>
         <p>Price: {toy.price}</p>
         <p>In Stock: {toy.inStock ? 'Yes' : 'No'}</p>
      </section>
   );
}
