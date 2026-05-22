import { useState } from "react";

export default function LudoBoard() {
    let [ludoMove, setLudoMove] = useState({blue: 0, yellow:0, green: 0, red: 0});

    function incCountblue(){
        ludoMove.blue +=1;
        setLudoMove({...ludoMove});
    }
    function incCountyellow(){
        ludoMove.yellow +=1;
        setLudoMove({...ludoMove});
    }
    function incCountgreen(){
        ludoMove.green +=1;
        setLudoMove((ludomove) => {
            return {...ludoMove};
    });
    }
    function incCountred(){
        ludoMove.red +=1;
        setLudoMove({...ludoMove});
    }

    return (
        <div>
            <p>Game Begins!</p>
            <div className="board">
                <p>Blue moves= {ludoMove.blue}</p>
                <button onClick={incCountblue} style={{backgroundColor: "blue"}}>+1</button>
                <p>Yellow moves= {ludoMove.yellow}</p>
                <button onClick={incCountyellow} style={{backgroundColor: "yellow"}}>+1</button>
                <p>Green moves= {ludoMove.green}</p>
                <button onClick={incCountgreen} style={{backgroundColor: "green"}}>+1</button>
                <p>Red moves= {ludoMove.red}</p>
                <button onClick={incCountred} style={{backgroundColor: "red"}}>+1</button>
            </div>
        </div>
    );
}