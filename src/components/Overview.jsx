import React from 'react'
import Header from './Header'
import { useState } from 'react'
const Overview = ({prop}) => {

  const [Username, setUsername] = useState('');


function handleredirect(){
 window.open(prop.html_url,"Github page");


}














  return (
    <div className="px-4 py-6">

      <div className="max-w-6xl mx-auto bg-[#0f172a] border border-slate-700 rounded-2xl p-6 md:p-8 shadow-xl">

<div className="flex flex-col md:flex-row md:justify-between md:items-start gap-6">





          <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6">

 <img
              src={prop.avatar_url}
              alt=""
              className="w-28 h-28 md:w-32 md:h-32 rounded-full border-4 border-slate-700 shadow-lg object-cover"
            />

<div className="text-center sm:text-left">
 <h1 className="text-2xl md:text-3xl font-bold text-white">
              {prop.login}
              </h1>

<h3 className="text-blue-500 text-lg md:text-xl font-medium mt-1">
                @{prop.login}
              </h3>

   <h4 className="text-slate-300 mt-4 max-w-xl mb-10">
           {prop.bio}     
              </h4>

            </div>

          </div>

          <button onClick={handleredirect}


        className="self-center md:self-start border border-blue-600 text-blue-500 px-5 py-2 rounded-lg hover:bg-blue-600 hover:text-white transition">
            View GitHub Profile
          </button>

        </div>


{/* 

Div to put data of repos followers follwoing starts

*/}

<div className="mt-8 w-full bg-[#111827] border border-slate-700 rounded-xl overflow-hidden">

  <div className="grid grid-cols-2 md:grid-cols-4">

   
    <div className="flex flex-col items-center justify-center py-6 border-b md:border-b-0 md:border-r border-slate-700">
      <h2 className="text-3xl font-bold text-white">{prop.public_repos}</h2>
      <p className="text-slate-400 mt-1">Repositories</p>
    </div>

  
    <div className="flex flex-col items-center justify-center py-6 border-b md:border-b-0 md:border-r border-slate-700">
      <h2 className="text-3xl font-bold text-white">{prop.followers}</h2>
      <p className="text-slate-400 mt-1">Followers</p>
    </div>

 
    <div className="flex flex-col items-center justify-center py-6 md:border-r border-slate-700">
      <h2 className="text-3xl font-bold text-white">{prop.following}</h2>
      <p className="text-slate-400 mt-1">Following</p>
    </div>

   
    <div className="flex flex-col items-center justify-center py-6">
      <h2 className="text-3xl font-bold text-white"></h2>
    

      <button onClick={()=>{

``

window.open(`https://github.com/${prop.login}?tab=stars`,"starredurlgithub");

      }} className=' ml-5 self-center md:self-start border border-blue-600 text-blue-500 px-5 py-2 rounded-lg hover:bg-blue-600 hover:text-white transition'>View Starred Repos</button>
    </div>

  </div>

</div>






      </div>





    </div>
  )
}

export default Overview