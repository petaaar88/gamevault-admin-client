
const GameDetails = ({title, developer, description}) => {
  return (
    <div className="flex flex-col gap-1 mt-6">
        <p className="text-2xl">Title: <span className="font-medium">{title}</span></p>
        <p className="text-2xl">Developer: <span className="font-medium">{developer}</span></p>
        <p className="text-2xl">Description: <br/><span className="font-medium">{description}</span></p>
    </div>
  )
}

export default GameDetails