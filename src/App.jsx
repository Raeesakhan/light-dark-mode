
import './App.css'
import { useSelector } from 'react-redux';
import { useDispatch } from 'react-redux';
import { setTheme, toggletheme } from './redux/Slice';
import { useEffect } from 'react';
function App() {
const mode = useSelector((state)=>state.theme.mode);

  const dispatch = useDispatch();
  useEffect(()=>{
    const saved = localStorage.getItem("theme")
    if(saved){
      dispatch(setTheme(saved))
    }
  },[dispatch])

  useEffect(() => {
    localStorage.setItem("theme", mode);
  }, [mode]);
  
  return (
    <div className={`${mode} container`} >
      <button onClick={()=>{dispatch(toggletheme())}}
      className='light-mode'>{mode === "light" ?'switch to dark mode' : 'switch to light mode'}</button>
    </div>
  )
}

export default App
