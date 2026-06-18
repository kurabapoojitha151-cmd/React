import {useRef} from "react";
function Refer()
{
    const inputref = useRef();
    const uber = ()=> {
        inputref.current.focus();
    };
    return (
        <div>
            <lable>Name:</lable>
            <input ref ={inputref} type="text" />
            <button onClick={uber}> submit </button>
        </div>
    );


}
export default Refer;