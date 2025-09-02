import React,{useState} from 'react';
import '../styles/Child.css'
const Selection = ({applyColor}) => {
   const [style, setStyle] = useState({});

  const updateStyle = (newStyle) => {
    setStyle(newStyle);
  };
  return (
  <>
    <div className='fix-box' style={style} onClick={()=>{applyColor(updateStyle)}}>
      <div id="master">
        <h1 className="subheading">Selection</h1>
      </div>
    </div>
    
  </>
  )
}
export default Selection;
