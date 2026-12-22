import { useMutation, useQueryClient } from '@tanstack/react-query';
import React from 'react'
import { DeletePostApi } from './DeletePostApi';
import { useNavigate } from 'react-router-dom';

export default function DropDownCom({id}:{id:string}) {
  const [isOpen,setOpen]=React.useState(false);
  // const q=useQuery();
  const q=useQueryClient();
  const {mutate}=useMutation({mutationFn:DeletePostApi,
    onSuccess:()=>{
      q.invalidateQueries({queryKey:['feed']});
    }
  });
   
   
  const navigate=useNavigate();
  function getUpdatedPost()
    {
      navigate(`/updatePost/${id}`)
    }

  function toggle(){
    setOpen(!isOpen);
  }

  function getFeed()
  {
    mutate(id)
    navigate(`/feed`)
  }
  return (
    <>
    
<div className="bg-gray-100 flex items-center justify-center">
  <div className="relative inline-block text-left">
    <svg onClick={toggle} xmlns="http://www.w3.org/2000/svg" width="24" height="24"
    viewBox="0 0 24 24" fill="currentColor">
      <circle cx="12" cy="5" r="1.8"/>
      <circle cx="12" cy="12" r="1.8"/>
      <circle cx="12" cy="19" r="1.8"/>
    </svg>
    { isOpen && <div id="dropdown-menu" className="origin-top-right absolute left-0 mt-2 w-48 rounded-md shadow-lg bg-white ring-1 ring-black ring-opacity-5">
      <div className="py-2 p-2" role="menu" aria-orientation="vertical" aria-labelledby="dropdown-button">
       <svg onClick={getFeed} xmlns="http://www.w3.org/2000/svg" width="24" height="24"
viewBox="0 0 24 24" fill="none" stroke="currentColor"
stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
  <path d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6"/>
  <path d="M10 11v5M14 11v5"/>
</svg> Delete
        <svg onClick={getUpdatedPost} xmlns="http://www.w3.org/2000/svg" width="24" height="24"
viewBox="0 0 24 24" fill="none" stroke="currentColor"
stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
  <path d="M12 20h9"/>
  <path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L8 18l-4 1 1-4Z"/>
</svg> Update
      </div>
      </div>
      }
    
    
  </div>
</div>

        
    </>
  )
}

