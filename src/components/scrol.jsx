import { useInfiniteQuery } from '@tanstack/react-query';
import { Alert, Button, Spin } from 'antd';
import axios from 'axios';
import React, { useState } from 'react'

const Scroll = () => {
   const limit =5;
   const fetchAll =async (page =1) =>{
    const res =await axios.get(`https://jsonplaceholder.typicode.com/albums?_page=${page}&_limit=${limit}`) ;
    return {
        data: res.data,
        nextpage: res.data.length ===limit ? page +1 :undefined
    };
   };

   const {data, isPending, isError, fetchNextPage} =useInfiniteQuery({
    queryKey:["albums", limit],
    queryFn: ({pageParam =1} )=> fetchAll(pageParam),
    getNextPageParam: (lastpage) =>lastpage.nextpage,
    initialPageParam: 1
   })


  return (
    <div className='flex items-center justify-center  flex-col'>
        <div className='flex flex-col gap-4'>
            {isPending ? <Spin />:data?.pages.map((page) =>
  page.data.map((val) => <Alert key={val.id} title={val.title} />)
)}
        </div>
      <Button onClick={fetchNextPage} >See more</Button>  
    </div>
  )
}

export default Scroll