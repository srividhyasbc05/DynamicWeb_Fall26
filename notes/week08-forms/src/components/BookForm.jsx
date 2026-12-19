import {useState} from 'react'

const EMPTY = {
  title: '',
  author: '',
  pages: '',
  format: 'paperback',
  finished: false,
  rating: 3,
  dateStarted: '',
  notes: '',
}

const validate = (values) => {
  const errors = {}
  if (!values.title.trim()) {
    errors.title = 'A book needs a title.'
  }
  if (!values.author.trim()) {
    errors.author = 'A book needs an author.'
  }
  if (!values.pages) {
    errors.pages = 'A book needs a number of pages.'
  }

  if (values.finished && !values.dateStarted) {
    errors.dateStarted = 'If you finished it, when did you start?'
  }
  return errors
}

const BookForm = (props) => {
    const {onAdd} = props
    // ONE object for the whole form, not one useState per field. Eight fields
  // that always move together -- the same signal we talked about on Tuesday.
//   const [values, setValues] = useState({
//     title: '',
//     author: '',
//   })

// const [values, setValues] = useState({
//     title: '',
//     author: '',
//     pages: '',
//     format: 'paperback',
//     dateStarted: '',
//     notes: '',
//   })

const [values, setValues] = useState(EMPTY)
  const [touched, setTouched] = useState({})
  const errors = validate(values)

  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState(null)


  // A message only shows once the user has LEFT that field. Telling someone
  // "a book needs a title" while they are typing the T is just rude.
  const showError = (field) => {
    return touched[field] ? errors[field] : undefined
  }
  
  // spread what is already there and set one key using input's name
  const handleBlur = (event) => {
  setTouched({
    ...touched,
    [event.target.name]: true,
  })
}

  const fieldClass = (field) => {
    const base = 'mt-1 w-full rounded border px-3 py-2'
    return showError(field)
      ? `${base} border-red-500 bg-red-50`
      : `${base} border-gray-300`
  }

    const handleSubmit = async(event) => {
    // Without this, the browser submits the form the 1998 way: it sends a
    // request and reloads the page. Everything React knows is thrown away.

    event.preventDefault()

    // On submit, everything counts as touched -- otherwise a field they
    // never visited fails silently.
    setTouched({
      title: true,
      author: true,
      pages: true,
      dateStarted: true,
    })

    // gives an array  of the keys in the errors obj
    // so how many rules failed?
    // if there's more than 1 we leave the function early before onAdd is even called
    if (Object.keys(errors).length > 0) {
      return
    }

    setIsSubmitting(true)
    setSubmitError(null)

    try{
    // cast otw out in one place
    // nums stored as strings are the reason
    // Sort puts "10" before "9"
    await onAdd({...values, pages: Number(values.pages) || 0, rating: Number(values.rating)}) // convert pages to a number before sending it up
    console.log('submitted -- but with what?')

    // setting state back to empty object clears the form, because the inputs are controlled by state
    //f the save fails, their typing is still there — and the message says so, because that is the first thing they will worry about.
    setValues(EMPTY)
    setTouched({})
  } catch (err) {
    console.error(err)
    setSubmitError('Could not save book. Please try again.')

  } finally {
    //finally puts isSubmitting back to false whether the save worked or blew up. 
    // Without it, one failure leaves the button disabled forever.
    setIsSubmitting(false)
  }
}
  

  

  // One handler for every text field. `event.target.name` is the input's
  // name attribute, and `[name]:` is a computed property -- it uses the
  // VALUE of name as the key, so one function updates whichever field
  // changed.
//   const handleChange = (event) => {
//   const {name, value} = event.target // input's name attribute is the key, value is the value
//   setValues({
//     ...values,
//     [name]: value,
//   })
// }

const handleChange = (event) => {
    const {name, value, type, checked} = event.target
    setValues({
      ...values,
      // A checkbox's `value` is not what you want -- it is whatever string
      // sits in the value attribute, whether or not the box is ticked. The
      // tick lives in `checked`.
      // ternary to make sure we can accept the checkbox boolean
      [name]: type === 'checkbox' ? checked : value,
    })
  }

  return (
    <form className= "space-y-4" noValidate onSubmit={handleSubmit}>
      {/*}Keep the required and maxLength attributes. They still tell assistive technology what is expected, and they still work if your JavaScript fails to load. You are turning off the bubbles, not the information*/}
      <div>
        <label className="block text-sm font-medium" htmlFor="title">
          Title
        </label>
        {/* `required` is free, and the browser will not let the form submit
            without it. maxLength stops typing at the limit. 
            the border is red because touched.title is true and errors.title exists. Nothing anywhere set a "show the error" flag. 
            The error state is worked out from the values on every render, which is why it can never be out of date.*/}
        <input
          id="title"
          name="title"
          required
          maxLength="120"
          value={values.title}
          onChange={handleChange}
          onBlur={handleBlur}
          aria-invalid={showError('title') ? true : undefined}
  aria-describedby={showError('title') ? 'title-error' : undefined}
          className={fieldClass('title')}
          
        />
        {showError('title') && (
  <p id="title-error" className="mt-1 text-sm text-red-700">
    {errors.title}
  </p>
)}
      </div>

      <div>
        <label className="block text-sm font-medium" htmlFor="author">
          Author
        </label>
        <input
          id="author"
          name="author"
          required
          value={values.author}
          onChange={handleChange}
          onBlur={handleBlur}
          className={fieldClass('author')}
        />
        {showError('author') && (
  <p className="mt-1 text-sm text-red-700">{errors.author}</p>
)}
      </div>

      <div>
        <label className="block text-sm font-medium" htmlFor="pages">
          Pages
        </label>
        {/* min and max are checked by the browser too -- but only for values
            typed into the field, not for ones pasted or set in code */}
        <input
          id="pages"
          name="pages"
          type="number"
          min="1"
          max="5000"
          value={values.pages}
          onBlur={handleBlur}
          onChange={handleChange}
          className={fieldClass('pages')}
        />
        {showError('pages') && (
  <p className="mt-1 text-sm text-red-700">{errors.pages}</p>
)}
      </div>

      {/* a select is controlled exactly like a text input: value + onChange
          on the SELECT, never `selected` on an option */}
      <div>
        <label className="block text-sm font-medium" htmlFor="format">
          Format
        </label>
        <select
          id="format"
          name="format"
          value={values.format}
          onChange={handleChange}
          className="mt-1 w-full rounded border border-gray-300 px-3 py-2"
        >
          <option value="paperback">Paperback</option>
          <option value="hardback">Hardcover</option>
          <option value="ebook">Ebook</option>
          <option value="audio">Audiobook</option>
        </select>
      </div>

      {/* checked, not value. And the label wraps the input, so the words are
          clickable too. */}
      <div>
        <label className="flex items-center gap-2 text-sm font-medium">
          <input
            name="finished"
            type="checkbox"
            checked={values.finished} // label wraps input insread of pointing using htmlFor. Wrapping makes the text clickable too, which is nice for accessibility.
            onChange={handleChange}
            className="h-4 w-4"
          />
          Finished it
        </label>
      </div>

      {/* a range is a text input in a trench coat: value and onChange, and
          the value arrives as a string */}
      <div>
        <label className="block text-sm font-medium" htmlFor="rating">
          Rating: {values.rating}/5
        </label>
        <input
          id="rating"
          name="rating" // must match the key and htmlFor, or else the label won't click the input
          type="range"
          min="1"
          max="5"
          value={values.rating}
          onChange={handleChange}
          className="mt-1 w-full"
        />
      </div>

      {/* type=date gives you a string shaped YYYY-MM-DD. Nothing else will
          load into it, so store it exactly as it comes. */}
      <div>
        <label className="block text-sm font-medium" htmlFor="dateStarted">
          Started
        </label>
        <input
          id="dateStarted"
          name="dateStarted"
          type="date" // gives YYYY-MM-DD string, not a Date object, only formatted for display
          value={values.dateStarted}
          onChange={handleChange}
          onBlur={handleBlur}
          className={fieldClass('dateStarted')}
        />
        {showError('dateStarted') && (
  <p className="mt-1 text-sm text-red-700">{errors.dateStarted}</p>
)}
      </div>

      {/* a textarea in JSX is controlled with value, NOT with children */}
      <div>
        <label className="block text-sm font-medium" htmlFor="notes">
          Notes
        </label>
        <textarea
          id="notes"
          name="notes"
          rows="3"
          maxLength="200"
          value={values.notes}
          onChange={handleChange}
          className="mt-1 w-full rounded border border-gray-300 px-3 py-2"
        />
        <p className="mt-1 text-xs text-gray-500">
          {values.notes.length}/200
        </p>
      </div>

      {submitError && (
  <p className="rounded bg-red-50 p-3 text-sm text-red-700">{submitError}</p>
)}

{/*disabled={isSubmitting}. Without it, an impatient double-click sends two requests and saves two copies.
 This is a bug in production software you have used this week}*/}
<button
  disabled={isSubmitting}
  className="rounded bg-gray-900 px-4 py-2 text-white hover:bg-gray-700 disabled:opacity-50"
>
  {isSubmitting ? 'Saving...' : 'Add book'}
</button>
    </form>
  )
}

export default BookForm