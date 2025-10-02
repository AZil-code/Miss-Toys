export function ToyPreview({ toy }) {
   return (
      <section className="toy-preview">
         <h2>{toy.name}</h2>
         <p>Price: {toy.price}</p>
         <p>In Stock: {toy.inStock ? 'Yes' : 'No'}</p>
      </section>
   );
}
