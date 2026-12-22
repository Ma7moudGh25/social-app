import { useState } from 'react'
import { CreatePostApi } from './CreatePostApi';
import { useMutation, useQueryClient } from '@tanstack/react-query';

function CreatePost() {
  const queryClient = useQueryClient();
  const {mutateAsync} = useMutation({
    mutationFn: CreatePostApi,
    onSuccess: (data) => {
      console.log(data);
      queryClient.invalidateQueries({ queryKey: ['feed'] });
    },
    onError: (error) => {
      console.log(error);
    }
  });
  const [body, setBody] = useState<string>('');
  const [image, setImage] = useState<File | null>(null);
  const [imgPreview, setImgPreview] = useState<string>('');

  function getBody(e: React.ChangeEvent<HTMLInputElement>) {
    setBody(e.target.value);
    
  }

  function getImage(e: React.ChangeEvent<HTMLInputElement>)
  {
    const file = e.target.files?.[0];
    if(!file) return;
    setImage(file);
    setImgPreview(URL.createObjectURL(file));
    e.target.value = '';
  }

  function closeImg() {
    setImgPreview('');
  }

  function cancel(){
    setBody('');
    closeImg();
  }

  async function createPostApi() {
    const formData = new FormData();
    formData.append('body', body);
    if (image) {
      formData.append('image', image);
    }
   mutateAsync(formData);
  }
  return (

<section className="w-full rounded-none border border-transparent bg-white shadow-sm sm:rounded-xl sm:border-gray-200">
  <div className="p-3 sm:p-4">
  <h2 className="mb-3 text-lg font-semibold text-gray-800">Create post</h2>
  <div className="editor flex flex-col text-gray-800">
    <input onChange={getBody} value={body} className="title mb-3 rounded-lg border border-gray-300 bg-gray-100 p-3 outline-none focus:border-indigo-400" spellCheck={false} placeholder="What would you like to share?" type="text" />
    
    {/* icons */}
    <div className="icons m-1 flex items-center text-gray-500">
      {imgPreview &&  <div className="relative">
        <svg xmlns="http://www.w3.org/2000/svg" onClick={closeImg} className="absolute top-5 right-5 cursor-pointer text-white"
     width="24" height="24"
     viewBox="0 0 24 24"
     fill="none"
     stroke="currentColor"
     stroke-width="2"
     stroke-linecap="round"
     stroke-linejoin="round">
  <line x1="18" y1="6" x2="6" y2="18"/>
  <line x1="6" y1="6" x2="18" y2="18"/>
</svg>
         <img className="w-full" src={imgPreview} />
      </div>}
     

      
      <input type="file" onChange={getImage} id="fileInput" className="hidden" />
      <label htmlFor="fileInput">
        <svg className="mr-2 cursor-pointer hover:text-gray-700 border rounded-full p-1 h-7" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.172 7l-6.586 6.586a2 2 0 102.828 2.828l6.414-6.586a4 4 0 00-5.656-5.656l-6.415 6.585a6 6 0 108.486 8.486L20.5 13" /></svg>
      </label>
     
      
    </div>
    {/* buttons */}
    <div className="buttons flex">
      <button type="button" className="ml-auto cursor-pointer rounded-lg border border-gray-300 px-4 py-2 font-semibold text-gray-600" onClick={cancel}>
        Cancel
      </button>
      <button type="button" className="ml-2 cursor-pointer rounded-lg border border-indigo-500 bg-indigo-500 px-4 py-2 font-semibold text-white" onClick={createPostApi}>
        Post
      </button>
    </div>
  </div>
</div>
</section>


  );
}

export default CreatePost;
