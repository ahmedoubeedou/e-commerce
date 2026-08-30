import { useState } from "react";
import { UserContext } from "./userInformation";
export default function Providers({children})
{
    const [userInformation , setUserInformation] = useState({
        token:"",
        user:null
    });
    function updateUserInformation(newUserInformation)
    {
        setUserInformation(newUserInformation);
    }
    return(
        <UserContext.Provider value={{userInformation, updateUserInformation}}>
            {children}
        </UserContext.Provider>
    )
}