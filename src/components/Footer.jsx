import React from 'react'
import { useState } from 'react'
const Footer = ({prop,username}) => {


  console.log(username);

const urlforimage=`https://github-profile-summary-cards.vercel.app/api/cards/repos-per-language?username=${username}&theme=github_dark`;

const urlcontributions=`https://ghchart.rshah.org/006d32/${username}` 


const contributionsgraph=`https://github-profile-summary-cards.vercel.app/api/cards/profile-details?username=${username}&theme=github_dark`;

console.log(urlforimage);
console.log(urlcontributions);
console.log(contributionsgraph);

  return (
    <div>
    <div className='flex flex-col md:flex-row justify-center items-center gap-3 mt-8'>


<div className=" max-w-8xl   mx-auto   bg-[#0d1117] border border-slate-800 rounded-xl overflow-hidden text-white w-400">

<div className=" grid grid-cols-1 lg:grid-cols-3 ">

<div className=" lg:col-span-2 border-r border-slate-800 ">

<div className=" flex gap-10 px-6 pt-5 border-b border-slate-800 ">

<button className=" pb-3 text-sm font-semibold border-b-2 border-indigo-500 ">
Repositories
</button>

<button className=" pb-3 text-sm text-slate-400 hover:text-white ">
Overview
</button>

<button className=" pb-3 text-sm text-slate-400 hover:text-white ">
Followers
</button>

</div>


<div>
{prop.map((elem,idx) => {




return (




<div className=" px-6 py-5  transition-all duration-300 ">
<span className='text-violet-600'>{idx}</span>
<h2 className=" text-indigo-400 font-semibold cursor-pointer ">
{elem.name}
</h2>

<p className=" text-slate-400 text-sm mt-1 ">
Created at:{elem.created_at}
</p>

<div className=" flex justify-between items-center mt-4 ">

<div className=" flex gap-5 text-xs text-slate-500 ">

<span className='text-lg'>{elem.language} </span>

<span className='text-lg'>☆{elem.stargazers_count}</span>

<span className='text-lg'>Watchers count:{elem.watchers} </span>

</div>

<p className=" text-lg mr-50 text-slate-500 ">
Updated on :{elem.updated_at}
</p>



</div>


<br>
</br>
<button onClick={()=>{


window.open(elem.html_url,"repo open");


}}className=" mt-5 ml-70 mb-5 items-centre  p-3 w-50 h-13 bg-gray-600 border-none rounded-xl  text-blue bg-transparent-50 hover:bg-gray-800 text-shadow-xl font-semibold">View this Repository</button>


<hr>
</hr>
</div>








)

})}

</div>


<br>
</br>

<div className=" py-5 border-t border-slate-800 flex justify-center ">

<button  className=" text-indigo-400 hover:text-indigo-300 font-medium ">
View all repositories →
</button>

</div>

</div>

<div className=" p-6 ">

<h2 className=" font-semibold mb-7 ">
Top Languages
</h2>

<div className=" flex justify-center mb-8 ">

<img className="w-170 h-fit "src={urlforimage}>

</img>

</div>

<div>

  <h2 className=" font-semibold mb-7 ">
Contributions
</h2>


<img className=' h-25 w-150' src={urlcontributions}>
</img>


</div>



<br>
</br>
<div>

  <h2 className=" font-semibold mb-7 ">
Contributions Graph
</h2>


<img className='h-55 w-300' src={contributionsgraph}>
</img>


</div>

</div>

</div>

</div>




    </div>







    </div>
  )
}

export default Footer