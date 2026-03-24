import React from 'react'
import JobCarrd from '../JobCarrd'
import { useEffect,useState } from 'react';
import axios from 'axios';

const Home = () => {

    const [data, setData] = useState([]);

    const fetchData = async () => {
        const response = await axios.get('https://openlibrary.org/search.json?q=javascript');
        setData(response.data.docs);
        console.log(response.data.docs);
    };

    useEffect(() => {
        fetchData();
        
    }, []);




    return (



        <div className='d-flex flex-wrap mt-10 justify-content-center'>
           {data.map((item) => {
            return <JobCarrd title={item.title} subtitle={item.subtitle} author_name={item.author_name} />
           })}

        </div>
    )
}

export default Home
