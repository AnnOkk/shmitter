import Avatar from "./Avatar.jsx";

import {store} from "../configureStore/store.js";
import {changeFollowers, changeFollowings} from "../actions/accountActions.js";
import {useSyncExternalStore} from "react";

const Stats = () => {
    // const {user, } = useContext(ShmitterContext)

    const state = useSyncExternalStore(store.subscribe,
        store.getState);



    return (
        <div className={'user-stats'}>
            <div>
                <Avatar user={state.photo}/>
                {state.name}
            </div>
            <div className={'stats'}>
                <div onClick={()=>(store.dispatch(changeFollowers(+1)))}
                     onContextMenu={(e)=> {
                         e.preventDefault();
                         store.dispatch(changeFollowers(-1))
                     }}
                >Followers: {state.followers} </div>
                <div
                    onClick={()=> store.dispatch(changeFollowings(+1))}
                    onContextMenu={(e)=> {
                        e.preventDefault();
                        store.dispatch(changeFollowings(-1))
                    }}
                >Following: {state.followings}</div>
            </div>
        </div>
    )
}

export default Stats;