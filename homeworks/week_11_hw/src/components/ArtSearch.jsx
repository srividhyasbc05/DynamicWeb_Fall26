import {useSelector, useDispatch} from 'react-redux'
import {changeSearchTerm, changeSortBy} from '../store'

const ArtSearch = () => {
  const dispatch = useDispatch()
  const searchTerm = useSelector((state) => state.art.searchTerm)
  const sortBy = useSelector((state) => state.art.sortBy)

  const handleChange = (event) => {
    dispatch(changeSearchTerm(event.target.value))
  }
  const handleSortChange = (event) => {
    dispatch(changeSortBy(event.target.value))
  } 

  return (
    <section className="flex items-center gap-3 border-b-4 border-ink p-5">
      <label className="text-xs font-black uppercase tracking-widest" htmlFor="search">
        Search
      </label>

      <input
        id="search"
        type="text"
        value={searchTerm}
        onChange={handleChange}
        placeholder="Filter by name"
        className="flex-1 border-4 border-ink bg-white px-3 py-2"
      />

      <select
        id="sort"
        value={sortBy}
        onChange={handleSortChange}
        className="border-4 border-ink bg-white px-3 py-2"
      >
        <option value="all">All</option>
        <option value="price">Price</option>
      </select>
    </section>
  )
}

export default ArtSearch