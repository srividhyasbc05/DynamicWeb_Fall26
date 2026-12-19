import {useSelector, useDispatch} from 'react-redux'
import {PRINTS} from '../data/prints'
//since data is imported here we can filter by color + favorites within this file

import {itemAdded} from '../features/cartSlice'
import {favoriteToggled, selectFavoriteIds} from '../features/favoritesSlice'

import {filterChanged, selectColourFilter, favoritesToggled, selectShowFavourites} from '../features/uiSlice'


const SWATCH = {
  red: 'bg-flat-red',
  blue: 'bg-flat-blue',
  yellow: 'bg-flat-yellow',
}

const FILTERS = ['all', 'red', 'blue', 'yellow']


const Catalog = () => {


    // this just gives direct access to store's dispatch function
    // we need this to actually update state when we click the add button
    // this is one dispatch function for the whole store
    const dispatch = useDispatch()
    const colourFilter = useSelector(selectColourFilter)
    const favouriteIds = useSelector(selectFavoriteIds)
    const showFavourites = useSelector(selectShowFavourites)
    // worked out at render time from the filter. Not stored anywhere, because
  // it can always be recalculated from something that is.
  const visible =
    // colourFilter === 'all'
    //   ? PRINTS
    //   : PRINTS.filter((print) => print.colour === colourFilter)
    PRINTS.filter((print) => {
    const matchesColour = colourFilter === 'all' || print.colour === colourFilter
    const matchesFavourite = !showFavourites || favouriteIds.includes(print.id)
    return matchesColour && matchesFavourite
})

  return (
    <section>
      <button
          type="button"
          aria-pressed={showFavourites}
          onClick={() => dispatch(favoritesToggled())}
          className={`flex border-r-4 border-b-4 border-ink px-2 py-2 text-xs font-black uppercase ${
            showFavourites ? 'bg-ink text-paper' : 'bg-paper'
          }`}
        >
          Favourites
        </button>
      <div className="flex border-b-4 border-ink">
        {FILTERS.map((filter) => {
          const isActive = filter === colourFilter

          return (
            <button
              key={filter}
              onClick={() => dispatch(filterChanged(filter))}
              className={`flex-1 border-r-4 border-t-4 border-ink px-2 py-2 text-xs font-black uppercase ${
                isActive ? 'bg-ink text-paper' : 'bg-paper'
              }`}
            >
              {filter}
            </button>
          )
        })}
        
      </div>
      {/* empty state */}
      {visible.length === 0 && (
        <p className="border-b-4 border-ink px-4 py-6 text-sm">No prints match.</p>
      )}
      <ul className="grid grid-cols-2">
        {visible.map((print) => {
          const isFavourite = favouriteIds.includes(print.id)

          return (
            <li key={print.id} className="border-b-4 border-r-4 border-ink">
              <div className={`h-28 ${SWATCH[print.colour]}`} />

              <div className="flex items-center justify-between gap-2 px-3 py-3">
                <div>
                  <p className="text-sm font-black uppercase">{print.title}</p>
                  <p className="text-xs">${print.price}</p>
                </div>

                <button
                  onClick={() => dispatch(itemAdded(print))}
                  className="border-4 border-ink bg-flat-yellow px-3 py-1 text-xs font-black uppercase"
                >
                  Add
                </button>

                <button
                  type="button"
                  onClick={() => dispatch(favoriteToggled(print.id))}
                  className={`h-10 w-10 border-4 border-ink ${
                    isFavourite ? 'bg-ink' : 'bg-paper'
                  }`}
                />
              </div>
            </li>
          )
        })}
      </ul>
    </section>
  )
}

export default Catalog