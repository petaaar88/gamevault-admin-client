import Genre from "../components/Genre"
import GenrePickup from "./GenrePickup"
const Genres = ({genres}) => {
  return (
    <div className="mt-6 ">
        <h2 className="text-3xl mb-2">Genres</h2>
        <div className="flex gap-3">
        {genres?.map((g, index) => <button key={index} disabled className="bg-custom-light-blue  border-2   border-custom-light-blue py-1 px-3  flex items-center">{g}</button>)}
        {!genres && <p className="text-gray-500">No genres</p>}
        </div>
        <GenrePickup/>
    </div>
  )
}

export default Genres