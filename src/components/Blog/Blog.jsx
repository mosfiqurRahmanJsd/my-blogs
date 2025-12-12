import React from 'react';
import { FaBookmark } from "react-icons/fa";

const Blog = ({ blog, handleBookmark, handleRead }) => {
    
    const { name, coverPhoto, description, postedDate, readingTime, hashtags, author } = blog;
    return (
        <div className='my-5 p-10 rounded-3xl border-2 border-lime-500'>
            <img className='w-full' src={coverPhoto} alt="" />
            
            <h1 className='text-3xl'>{name}</h1>
            <p>{description}</p>
            <div className='flex justify-evenly py-2.5'>
                <p>{postedDate}</p>
                <FaBookmark onClick={() => handleBookmark(blog)} size={25}/>
                <p>{readingTime}</p>
            </div>
            <div className='flex gap-3 justify-center'>
                {
                    hashtags.map(has => <p className='bg-amber-900 text-white' key={has}>{has}</p>)
                }
            </div>

            <div className='flex mt-4 items-center justify-between gap-2.5'>
                <img className='w-12 rounded-full' src={author.authorImg} alt="" />
                <p>{author.authorName}</p>
                <button className='btn btn-primary' onClick={() => handleRead(blog)}>mark as read</button>
            </div>

        </div>
    );
};

export default Blog;