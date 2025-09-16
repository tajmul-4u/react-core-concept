import { useState } from "react"

export default function Bollwer()
{
    const [ball, setBall] = useState(0)

    const handle1 = () =>
    {
        const ballOne = ball + 1;
        setBall(ballOne);
    }
    return (
        <div>
            <h2>Bangali Bollwer:</h2>
            <p>Wicket: Ball: {ball}Over: Wide:</p>
            {
                ball>6 && <p>Over is done.</p>
            }
            <button onClick={handle1}>ball1</button> <br />
            {/* <button onClick={}>Wicked</button> */}

        </div>
    )
}