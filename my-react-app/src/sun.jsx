import UserContext from "./context.jsx";
import Recieve from "./receive.jsx"
function variant(){
    return(
        <UserContext.Provider value="Arav">
        <Recieve></Recieve>
        </UserContext.Provider>


    );

}
export default variant;
   

    

