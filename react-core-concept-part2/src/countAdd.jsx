import { useState } from "react"

export default function CountAdd()
{
    const [count, setCount] = useState(0);
    const counterStyle = {
        border: '2px solid red',
        borderRadius:'20px'
        
    }
    const handleAdd2 = () =>
    {
        // console.log('Add button');
        // setCount(43)
        const newCount = count + 1;
        setCount(newCount);
    }
    return (
        <div style={counterStyle}>
            <h2>Count:{count}</h2>
            <button onClick={handleAdd2}>Add</button>
        </div>
    )
}