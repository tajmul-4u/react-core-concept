//  import CountAdd from './countAdd';
import './App.css'
import Batsman from './batsman'
import Bollwer from './bollwer'
function App() {
   
  // function handleClick()
  // {
  // alert('I am Clicked')
  // }
  
  // const handleClick3 = () =>
  // {
  //   alert('I am clicked 3');
  // }
  // const handleAdd = (num) =>
  // {
  //   const newNum = num + 3;
  //   alert(newNum);
  // }

  
  return (
    <>
       
      <h1>Vite + React</h1>
      <Bollwer></Bollwer>
      <Batsman></Batsman>


      {/* <CountAdd></CountAdd>
      <button onClick={handleClick}>Click me</button>
      <button onClick={function handleClick2(){alert('ami 2nd clicked')}}>Click me2</button>
      <button onClick={handleClick3}>Clicke3</button>
      <button onClick={() => alert('clicked arrow')}>ClickArrow</button>
      <button onClick={() => handleAdd(7)}>clickeAuto</button> */}
    </>
  )
}

export default App
