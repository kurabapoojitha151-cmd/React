import{useState} from "react";
function Dora()
{
    const[name, getname ]=useState("");
    const cooking =(e)=>
    {
        e.preventDefault();
        alert("Welcome:"+name);
    };
    return(
        <form onSubmit={cooking}>
            <lable>Name:</lable>
            <input type="text" onChange={
                (e)=>getname(e.target.value)
            } />
            <button type="submit">Submit</button>                         
        </form>
    );
}
export default Dora;