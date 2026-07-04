import React from 'react'
import { Table, TableBody, TableCell, TableHead, TableHeadCell, TableRow } from "flowbite-react";

function EnquiryList() {
  return (
    <>
    <div className='bg-slate-500 rounded'>

     <div className="overflow-x-auto p-2">
      <Table>
        <TableHead>
          <TableRow>
            <TableHeadCell>Product name</TableHeadCell>
            <TableHeadCell>Color</TableHeadCell>
            <TableHeadCell>Category</TableHeadCell>
            <TableHeadCell>Price</TableHeadCell>
            <TableHeadCell>Edit</TableHeadCell>
            <TableHeadCell>Delete</TableHeadCell>
           
          </TableRow>
        </TableHead>
        <TableBody className="divide-y">
            {data.length > 0 ? <>
                       </> 
            
            : <>
                <TableRow className="bg-white dark:border-gray-700 dark:bg-gray-800">
            <TableCell className="whitespace-nowrap font-medium text-gray-900 dark:text-white">
<h2 className='font-bold text-centre'>NO DATA FOUND</h2>
            </TableCell>
            </TableRow>
 
            </>}

            {data.map((items , index)=>{
              return(
                <>
                       <TableRow className="bg-white dark:border-gray-700 dark:bg-gray-800">
            <TableCell className="whitespace-nowrap font-medium text-gray-900 dark:text-white">
                {index + 1}

</TableCell>
<TableCell>{items.name}</TableCell>
<TableCell>{items.email}</TableCell>
<TableCell>{items.number}</TableCell>
<TableCell>{items.name}</TableCell>
 <TableCell> <a href="#" className="font-medium text-primary-600 hover:underline dark:text-primary-500">EDIT</a>
  
   </TableCell>
           
            <TableCell> <a href="#" className="font-medium text-primary-600 hover:underline dark:text-primary-500">delete</a>
  
   </TableCell>
           
             


  

           
            </TableRow>
                </>
              )
            })}

            <> : </>

            <TableRow className="bg-white dark:border-gray-700 dark:bg-gray-800">
            <TableCell className="whitespace-nowrap font-medium text-gray-900 dark:text-white">
<h2 className='font-bold text-centre'>NO DATA FOUND</h2>
            </TableCell>
            </TableRow>


          
        
        </TableBody>
      </Table>
    </div>
    </div>
    </>
  )
}

export default EnquiryList