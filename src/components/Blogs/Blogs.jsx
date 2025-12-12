import React, { useEffect, useState } from 'react';
import Blog from '../Blog/Blog';



const Blogs = ({handleBookmark, handleRead}) => {

    const [blogs, setBlogs] =  useState([]); 

    

    useEffect(() => {
        fetch('blog.json')
        .then(res => res.json())
        .then(data => setBlogs(data))
    }, [])

    return (
        <div className='text-center'>
            <h1 className='text-3xl'>Total: {blogs.length}</h1>
            {
                blogs.map(blog => <Blog blog={blog} handleBookmark={handleBookmark} handleRead={handleRead} key={blog.id}></Blog>)
            }
        </div>
    );
};

export default Blogs;