import { ToyPreview } from './ToyPreview';

export function ToyList({ toys }) {
   return (
      <ul className="toy-list">
         {toys.map((toy) => (
            <li className="toy-card" key={toy._id}>
               <ToyPreview toy={toy} />
               <section className="toy-actions">
                  <button>Placeholder!</button>
               </section>
            </li>
         ))}
      </ul>
   );
}
