import React from 'react'
import { FiSearch } from "react-icons/fi";
import Overview from './Overview';
import axios from 'axios'
import { useState } from 'react'
import Footer from './Footer';
const Header = () => {

const [showFooter, setshowFooter] = useState(false);

const [username, setusername] = useState('');
const [datax, setdatax] = useState([]);

const [repodata, setrepodata] = useState([]);



function formhandler(elem){
 

elem.preventDefault();



}






const datacall=async ()=>{
try{
const data=await axios.get(`https://api.github.com/users/${username}`);



setdatax(data.data);

}

catch(error){



console.log("API call failed with error:",error);

if(error.response.status===404){
    alert("User not found");

}

}

}


const repodatacall=async ()=>{

const repodatax=await axios.get(`https://api.github.com/users/${username}/repos`);

setrepodata(repodatax.data);


console.log(repodatax.data);


}






  return (


    <div>
    <div className='text-center '>
<br>
</br>
<img className='m-auto h-9  border-gray-400 rounded-3xl  ' src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSd43NPXZcOp-N1vst9Acu-2IV7ZqJ3zQiOJpoW5YOOyg&s=10 "></img>

  <h1 className="text-3xl md:text-3xl font-extrabold text-white tracking-tight">
    GitHub <span className="text-indigo-500">Profile Finder</span>
  </h1>

  <p className="mt-4 text-lg text-slate-400 max-w-2xl mx-auto ">
    Search any GitHub username and explore their profile,
    repositories,followers,and more.
  </p>

    </div>

<br>
</br>
<div>

    <div>

<div className="flex flex-col md:flex-row justify-center items-center gap-3 mt-8">




    <form onSubmit={(elem)=>{

formhandler(elem);

    }}>
<input value={username} onChange={(e)=>{


setusername(e.target.value);

}}
    type="text"
    placeholder="Enter GitHub Username"
    className="w-112.5 px-5 py-4 bg-[#111827] text-white border border-slate-700 rounded-xl"
  />

  <button onClick={()=>{

datacall();

repodatacall();
setshowFooter(true);




  }}className="bg-indigo-600 hover:bg-indigo-700 p-4 ml-2.5 rounded-xl transition duration-300">
    <FiSearch className="text-white text-2xl" />
  </button>


  </form>
</div>






</div>
</div>

<br>
</br>

<Overview prop={datax}/>



{showFooter && (
  <Footer
    prop={repodata}
    username={username}
  />
)}


    </div>
  )
}

export default Header