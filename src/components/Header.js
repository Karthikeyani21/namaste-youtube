import React, { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import { toggleMenu } from '../utils/appSlice';

export const Header = () => {
    const dispatch = useDispatch();
    
    const [searchQuery, setSearchQuery] = useState("");
    const [searchSuggestion, setSearchSuggestion] = useState([]);
    const [showSuggestion, setShowSuggestion] = useState(false);

    useEffect( ()=> {
        console.log(searchQuery)
        // delay the api call by 200ms to optimize api triggers
        const timer = setTimeout(() => {
            fetchSearchData()
        }, 200);

        return () => {
            clearInterval(timer);
        }
    },[searchQuery])

    const fetchSearchData = async() => {
        const data = await fetch("http://suggestqueries.google.com/complete/search?client=firefox&ds=yt&q="+ searchQuery);
        const json = await data.json();
        setSearchSuggestion(json[1])
    }

    const toggleMenuHandler = () => {
       dispatch(toggleMenu())
    }

  return (
    <div className="grid grid-flow-col p-2 shadow-xl items-center">
        <div className='col-span-1 flex gap-2'>
            <img alt="menu-icon" className='h-10 m-2 cursor-pointer' 
                 onClick={() => toggleMenuHandler()}
                 src="https://icons.veryicon.com/png/o/miscellaneous/linear-icon-45/hamburger-menu-4.png"/>
            <img alt="yt-icon" className='h-10 m-2' src="https://upload.wikimedia.org/wikipedia/commons/thumb/b/b8/YouTube_Logo_2017.svg/3840px-YouTube_Logo_2017.svg.png"/>
        </div>

        <div className='col-span-8'>
            <input name="search" 
                   placeholder='Search...' 
                   className='border border-gray-300 p-2 w-2/4 rounded-l-full'
                   value={searchQuery}
                   onFocus={() => setShowSuggestion(true) }
                   onBlur={() => setShowSuggestion(false)}
                   onChange={(e) => setSearchQuery(e.target.value)}/>
            <button className=' border border-gray-300 rounded-r-full p-2'>🔍</button>
            {showSuggestion && <ul className='absolute bg-white p-2 m-1 w-[25rem] rounded-lg shadow-lg border border-gray-200'>
                {searchSuggestion.map(val => (
                    <li key={val} className='px-2 py-1 shadow-sm'> 🔍 {val}</li>
                ))}
            </ul>}
        </div>
     
        <div className='col-span-3'>
            <img alt="user-icon" className='h-10 m-2' src="https://www.iconpacks.net/icons/2/free-user-icon-3296-thumb.png"/>
        </div>
    </div>
  )
}
