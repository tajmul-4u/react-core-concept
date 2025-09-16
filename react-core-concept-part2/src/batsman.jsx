import { useState } from "react"

export default function Batsman()
{
    const [runs, setRuns] = useState(0);
    const[sixes, setSixes] = useState(0);

    const handleSingle = () =>
    {
        const updatedRuns = runs + 1;
        setRuns(updatedRuns);
    }
    const handleFour = () =>
    {
        const updatedRuns = (runs + 4);
        setRuns(updatedRuns);
    }

    const handleSix = () =>
    {
        const updatedRuns= runs + 6;
        setRuns(updatedRuns);
        const updatedSix = sixes + 1;
        setSixes(updatedSix);

    }
    return (
        <div>

            <h2>Bangladeshi Player</h2>
            <p><small>Six count:{sixes}</small></p>
            {


                runs >= 50 && <p>Your runs is fifty.</p>

            }
            <p>Run:{runs}</p>
            <button onClick={handleSingle}>Single</button>
            <button onClick={handleFour}>Four</button>
            <button onClick={handleSix}>Six</button>
        </div>
    )
}