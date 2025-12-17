// import { useQuery } from '@tanstack/react-query'
// import { Alert, Pagination, Spin } from 'antd'
// import axios from 'axios'
// import React, { useState } from 'react'

// const PaginationCom = () => {

// const limit =10
//     const [current, setCurrent] =useState(1)
//     console.log(current)

//   const getData =(page, limit) =>{
//        return axios.get(`https://jsonplaceholder.typicode.com/albums?_page=${page}&_limit=${limit}`) 
//     };

//     const {data, isLoading, isError} =useQuery({
//         queryKey: [`albums-${current}`,],
//         queryFn:() =>getData(current)
//     })

//     console.log(data?.data)

//   return (
//     <div className='w-[80%] mx-auto flex flex-col gap-4 my-[3rem]'>
//         {isLoading ? <Spin />: 
//         data.data.map((val) => <Alert key={val.id} title={val.title} />)
//         }
//         <Pagination  total={100} pageSize={limit} current={current} onChange={(page) =>{setCurrent(page)
//         }
//         } />
//     </div>
//   )
// }

// export default PaginationCom