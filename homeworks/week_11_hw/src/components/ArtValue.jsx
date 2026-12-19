import {useSelector} from 'react-redux'
import {selectTotalValue, selectVisibleCount} from '../store'


const ArtValue = () => {
    // The total of what is VISIBLE, not of everything. Search for one artist
  // and this number answers "how much is that part of the collection worth".
//   const total = useSelector((state) =>
//     state.art.data
//       .filter((art) =>
//         art.name.toLowerCase().includes(state.art.searchTerm.toLowerCase())
//       )
//       .reduce((running, art) => running + art.price, 0)
//   )

  const total = useSelector(selectTotalValue)
  const count = useSelector(selectVisibleCount)


  return (
    <section className="flex items-center justify-between bg-ink px-5 py-3 text-paper">
      <span className="text-xs font-black uppercase tracking-widest">
        Total value
      </span>
      <span className="text-lg font-black">$ {total.toFixed(2)}</span>
      <span className="text-lg font-black">
      {count} pieces
      </span>
      
    </section>
  )
}

export default ArtValue