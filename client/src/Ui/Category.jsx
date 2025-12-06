import React from 'react';

const Category = ()=>{
    const categosy = [
        {
            "id":"1",
            "category" :"Friction",
        },{
        "id":"2",
            "category" :"Science",
        },
        {
            "id":"3",
            "category" :"Programming",
        },
        {
            "id":"4",
            "category":"Story Book"
        },
        {
            "id":"5",
            "category":"Geography"
        }
    ]
    return (
        <>
          <div className="p-5 w-full text-center justify-center flex">
            <div className="category bg-[#618d927b] flex flex-col md:flex-row justify-center items-center rounded-xl md:h-[100px] gap-5 w-7/8 p-5">
                {
                    categosy.map((item,index)=>{
                        return(
                            <div className='ml-4'>
                                <div className="text-2xl font-semibold tracking-wide item-category">{item.category}</div>
                            </div>
                        )
                    })
                }
            </div>
          </div>  
        </>
    )
}

export default Category