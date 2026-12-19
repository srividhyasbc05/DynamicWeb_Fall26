// the sort order would be state because the user selects how they want to sort the list from the UI, and the list is in state.art.data. 
// The selector would take those two pieces of state and return a sorted array. The component would then render that array.
// the sorted array itself would be derived, not its own piece of state. 
// It would be calculated at render time from sort order and the list of art
import {useSelector, useDispatch} from 'react-redux'
import {removeArt, selectVisibleArt, selectVisibleCount, selectSortedArt, startEdit} from '../store'

const ArtList = () => {
  const artData = useSelector(selectSortedArt)
  const dispatch = useDispatch()

  // Worked out at render time, from two pieces of state we already have.
  // Nothing new is stored, so nothing new can go stale.
  const sorted = useSelector(selectSortedArt)
    // state.art.data.filter((art) =>
    //   art.name.toLowerCase().includes(state.art.searchTerm.toLowerCase())
    // )
    // The component asks for what it wants by name and no longer knows
  // where in the store the answer comes from.
  //)

  if (artData.length === 0) {
    return (
      <section className="border-b-4 border-ink p-5">
        <p className="text-sm">Nothing to show.</p>
      </section>
    )
  }

  return (

    <ul className="border-b-4 border-ink">
      
      {artData.map((art) => {
        return (
          <li
            key={art.id}
            className="flex items-center justify-between gap-3 border-b-4 border-ink px-5 py-3 last:border-b-0"
          >
            <p className="text-sm font-black uppercase">
              {art.name} <span className="font-normal">${art.price}</span>
            </p>
            <button
              onClick={() => dispatch(startEdit(art))}
              className="border-4 border-ink bg-flat-red px-3 py-1 text-xs font-black uppercase text-paper"
            >
              Edit
            </button>
            <button
              onClick={() => dispatch(removeArt(art.id))}
              className="border-4 border-ink bg-flat-red px-3 py-1 text-xs font-black uppercase text-paper"
            >
              Delete
            </button>
          </li>
        )
      })}
    </ul>
  )
}

export default ArtList