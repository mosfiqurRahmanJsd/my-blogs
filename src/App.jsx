
import { useState } from 'react'
import './App.css'
import Blogs from './components/Blogs/Blogs'
import Navbar from './components/Navbar/Navbar'

function App() {

  const [bookmark, setBookmark] = useState([]);

  const [readingCount, setReadingCount] = useState(0); 

  const handleBookmark = (blog) => {
    const newBookmark = [...bookmark, blog];
    setBookmark(newBookmark);
  }


  const handleRead = (blog) => {
    setReadingCount(readingCount + blog.readingTime)
    handleRemoveBookmark(blog)
  }


  const handleRemoveBookmark =  (blog) => {
    const remainingBookmark = bookmark.filter(bk => bk.id !== blog.id); 
    setBookmark(remainingBookmark); 
  }



  return (
    <>
      <Navbar></Navbar>


      <div className='main-container flex justify-center'>
        <div className='left-container w-4/6'>

          <Blogs handleBookmark={handleBookmark} handleRead={handleRead}></Blogs>
        </div>
        <div className='right-container w-1/3 px-10 text-center'>
          <h2 className='text-3xl'>Reading Count: { readingCount} </h2>
          <h3 className='text-3xl mb-6'>Bookmark Count: {bookmark.length} </h3>
          <ol >
            {
              bookmark.map(bk => <ol className='my-3 bg-amber-400 text-gray-900' key={bk.id}>{bk.name}</ol>)
            }
          </ol>
        </div>



      </div>


    </>
  )
}

export default App
