import {ShmitterContext} from "../utils/smitterContext.ts";
import {useContext} from "react";

interface Props {
    size?: string;
    // user:string;
    // changeAvatar: (url:string) => void; //
    // changeName: (name: string) => void; //
}

const Avatar = ({size}:Props) => {
    const {user,changeAvatar} = useContext(ShmitterContext);

    const {changeName} = useContext(ShmitterContext);


    return (
        <img
            onContextMenu={(e)=> {
                e.preventDefault();

                const uname = prompt('Please enter your name');
                if(uname){
                    changeName(uname)
                }

            }}
            onClick={()=> {
                const url = prompt("Change Avatar url")
                changeAvatar(url!); ///!!!!!!!
            }}
            className={`user-avatar ${size ?? ''}`}
            src={user.avatar}
            alt={user.name} /> //{user.name}


    )
}

export default Avatar;