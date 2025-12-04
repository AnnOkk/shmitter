

import './App.css'
import Navigation from "./components/Navigation.jsx";
import Body from "./components/Body.jsx";
import {useState} from "react";
import {ShmitterContext} from "./utils/smitterContext.js";
import * as React from "react";
//import {useState} from "react";



function App() {
    const [user, setUser] = useState({
        avatar:'https://gravatar.com/avatar/000?d=monsterid ',
        name:'Monster',
    });
    const [stats, setStats] =useState({
        followers: 42,
        following: 12,
    });

    const changeAvatar = (url:string)=> {
        setUser({...user, avatar: url|| user.avatar});
    }

    const changeName = (name:string) => {
        setUser({...user, name: name});
    }

    const handleLeftFollowers = () => {
        setStats(prev=> ({
            ...prev,
            followers: prev.followers+1}));
    }
    const handleRightFollowers = (e:React.MouseEvent) => { //
        e.preventDefault();

        setStats(prev=>({...prev ,
            followers: prev.followers > 0 ? prev.followers - 1 : 0
        }));


    }

    const handleRightFollowing = (e:React.MouseEvent) => { //
        e.preventDefault();

        setStats(prev=> ({...prev,
            following: prev.following > 0 ? prev.following - 1 : 0
        }));


    }
    const handleLeftFollowing = () => {
        setStats(prev=>({...prev,
            following:prev.following+1}));
    }

    return (
        <div className={'app'}>
            <ShmitterContext value={{
                user:user, // user,stats
                stats:stats,changeAvatar,
                changeName,
                handleLeftFollowers,
                handleRightFollowers,
                handleRightFollowing,
                handleLeftFollowing,
            }} >
                <Navigation  />
                <Body />

            </ShmitterContext >
        </div>
    )
}

export default App
