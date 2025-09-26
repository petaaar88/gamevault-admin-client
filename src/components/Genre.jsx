import { useState } from "react"

const Genre = ({setGenre, genre}) => {

  const [selected, setSelected] = useState(false);

  const handleClick = () =>{
    if(selected){
      setGenre(prev => prev.filter(g=> g!==genre));
      setSelected(false)
    }
    else{
      setGenre(prev => [...prev, genre]);
      setSelected(true)
    }
  }

  return (
    <div className="mt-5">
        <button onClick={handleClick} className={ (selected ? "bg-custom-light-blue": "bg-custom-dark-blue") + " border-2  hover:bg-custom-blue border-custom-light-blue py-1 px-3 cursor-pointer flex items-center"}><span>{genre.name}</span><span className="text-xl ms-2 mb-1">{selected ? "-" : "+"}</span></button>
    </div>
  )
}

export default Genre