import { createContext, useContext, useState } from "react";

const GameContext = createContext(null);


const GameProvider = ({children}) =>{

    const [game, setGame] = useState(null);


    return <GameContext.Provider value={{game, setGame}}>
        {children}
    </GameContext.Provider>
}

export {GameProvider};
export const useGame = () => useContext(GameContext);
export default GameContext;