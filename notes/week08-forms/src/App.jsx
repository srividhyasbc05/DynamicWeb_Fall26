import {useState} from 'react'

import BookForm from './components/BookForm'
import BookList from './components/BookList'

const App = () => {

  const [books, setBooks] = useState([])

  // The form hands us a finished object. App decides what to do with it --
  // which here is "put it in the list", and in your midterm is "send it to
  // the server".
  const addBook = async (book) => {
    // stands in for the network. In your midterm this line is the axios call.
    throw new Error('nope')
  await new Promise((resolve) => setTimeout(resolve, 800))
  setBooks([...books, {...book, id: Date.now()}])
  }
  return (
    <div className="max-w-xl mx-auto p-8">
      <h1 className="text-3xl font-bold mb-6">Reading List</h1>
      <BookForm onAdd = {addBook}/> 
      <BookList books={books} />
    </div>
  )
}

export default App