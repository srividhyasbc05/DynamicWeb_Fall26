import {useSelector} from 'react-redux'
import {selectCartCount, selectCartTotal} from '../features/cartSlice'
import {selectFavoriteIds} from '../features/favoritesSlice'
const Header = () => {
  // Hard-coded for now. These two numbers are the whole problem: they live in
  // the header, and the thing that changes them is in a different component
  // on the other side of the page.
  //const count = 0
  //const total = 0

  // useSelector takes a function and hands it the entire store state
  // it gives you back whatever the selector function returns
  // this component rerenders only when values it picked out actually changes

  //const items = useSelector((state) => state.cart.items)
  const count = useSelector(selectCartCount)
  const total = useSelector(selectCartTotal)
  const favs = useSelector(selectFavoriteIds)

  // we add out count to running but our initial count is at 0
  // this can be computed on the fly but cart has to update state of the items  
  //const count = items.reduce((running, item) => running + item.quantity, 0)
  //const total = items.reduce((running, item) => running + item.price * item.quantity, 0)

  return (
    <header className="border-b-4 border-ink">
      <div className="mx-auto flex max-w-5xl items-stretch border-x-4 border-ink">
        <h1 className="flex-1 px-5 py-4 text-2xl font-black uppercase tracking-tight">
          Bauhaus Prints
        </h1>

        <div className="flex w-20 items-center justify-center border-l-4 border-ink bg-flat-yellow text-2xl font-black">
          {count}
        </div>

        <div className="flex w-20 items-center justify-center border-l-4 border-ink bg-flat-yellow text-2xl font-black">
          {favs.length}
        </div>

        <div className="flex w-28 items-center justify-center border-l-4 border-ink bg-flat-blue text-lg font-black text-paper">
          ${total}
        </div>
      </div>
    </header>
  )
}

export default Header