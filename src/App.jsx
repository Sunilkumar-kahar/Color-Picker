import { useEffect, useState } from 'react';
import style from './App.module.css';

function App() {
  const [color, setColor] = useState();

  // useEffect(()=>{
  //   const c = document.getElementsByClassName(style.container)[0];
  //   c.style.backgroundColor = color;
  // }, [color]);

  return (
    <>
      <div className={style.container} style={{backgroundColor: color}}>
        <div className={style.menu}>
          <span className={style.red} onClick={()=>setColor("red")}>Red</span>
          <span className={style.green} onClick={()=>setColor("green")}>Green</span>
          <span className={style.orange} onClick={()=>setColor("orange")}>Orange</span>
          <span className={style.gray} onClick={()=>setColor("gray")}>Gray</span>
          <span className={style.pink} onClick={()=>setColor("pink")}>Pink</span>
          <span className={style.blue} onClick={()=>setColor("blue")}>Blue</span>
        </div>
      </div>
    </>
  )
}

export default App
