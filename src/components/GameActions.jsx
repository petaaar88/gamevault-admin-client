
const GameActions = () => {
  return (
    <>
    <div className="flex justify-between">
      <button className="bg-success py-2 px-3 rounded-lg mt-5 hover:bg-blue-600 cursor-pointer disabled:bg-blue-400">Publish Game</button>
      <button className="bg-error py-2 px-3 rounded-lg mt-5 hover:bg-red-600 cursor-pointer disabled:bg-red-400">Delete Game</button>
    </div>
    <br />
    <br />
    </>
  )
}

export default GameActions