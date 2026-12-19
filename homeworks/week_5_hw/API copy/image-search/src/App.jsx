
import {useState, useEffect} from 'react';
// this uses a dependency array of [] so it only runs once when the component mounts, not on every render
// if you put images in the dependency array, every time images changes (like when you search for a new term), 
// it will run again, which would clear the images from the search and go back to the deault term hardcoded for mount
// this will trigger an infinite loop of searching for the default term and clearing the images, 
// which will burn through the requests within milliseconds and get you rate limited by the API, so be careful with dependency arrays
import SearchBar from './components/searchBar';
import {searchImages} from './api';
import ImageList from './components/imageList';

const App = () => {
  const [images, setImages] = useState([]);

  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [searched,setSearched] = useState(false);

  const [term, setTerm] = useState('');


// since image search function is async, we need to await results 
// we need to await when calling search images 
// which means we need to flag the function as async
  const handleSubmit = async (term) => {
    setIsLoading(true);
    setError(null);
    setSearched(true);
    setTerm(term);

    try{console.log(`searching for ${term}`);
    const results = await searchImages(term);
    setImages(results);
  }
    
  catch(err){
    console.err
    setError('An error occurred while searching for images.');
  
  } finally{
    setIsLoading(false);
  }

  }

  useEffect(() => { handleSubmit('nature'); }, []); // Call handleSubmit with a default search term when the component mounts


  // stores array of images
  return <div className="p-4">App
  
  <SearchBar onSubmit = {handleSubmit}/> <br/>
  {isLoading && <p className = "p-4 text-gray-500">Loading...</p>}
  {error && <p className = "p-4 text-red-500">{error}</p>}
  {!isLoading && !error && searched && images.length === 0 && <p className = "p-4 text-gray-500">No images found.</p>}
  {searched && images.length > 0 && <p className = "p-4 text-gray-500">Found {images.length} images for "{term}".</p>}
  <ImageList images = {images}/>

  </div>
}

export default App