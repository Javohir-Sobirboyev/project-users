
import { useState } from "react";
import './App.css';

function App() {

  const [ism, setIsm] = useState([false]);
  const [familyaVal, setFamilyaVal] = useState(false);
  const [yoshVal, setYoshVal] = useState(false);
   

//       o`zgaruvch    funksiya        o`zgaruvchining qiymati
  const [inpVal, setInpVal] = useState("");

  const [text, setText] = useState(true);


  function delet(i) {
    const filterIsm = ism.filter((item, index) => {
      return i !== index;
    });
    setIsm(filterIsm);
  }

  function add() {
    
    if (inpVal.trim().length > 0  ) {

    const newIsm = [...ism,{ismi: inpVal , familyasi: familyaVal , yoshi:yoshVal }];

    setIsm(newIsm);
   
  }else{

    alert('Error');
  }}    


  return (
    <div className="App">

     <div>

     { text && <div>
      
      <input  type="text" placeholder="New Ism" onChange={(e) => setInpVal(e.target.value)}/> <br /> <br />
     <input type="text" placeholder="Familyasi" onChange={(e) => setFamilyaVal(e.target.value)} /> <br /> <br />
     <input type="text" placeholder="yoshi" onChange={(e) => setYoshVal(e.target.value)}/> <br /> <br />
        <button onClick={() => add()}>Add</button> <br /> <br />
        
     </div> }

     
<div className="btns">
      <button onClick={()=>setText(true)}>show</button>
      <button onClick={()=>setText(false)}>hide</button>
</div>
 
<div>

</div>

     </div>

      {ism.map((item, index) => (

        <div className="card" key={index}>
          <h1>{item.ismi}</h1>
          <h1>{item.familyasi}</h1>
          <h1>{item.yoshi}</h1>

          <button className="btn" onClick={() => delet(index)}>Delete</button>
        </div>
      ))}

    </div>
  );
}
 

export default App;
