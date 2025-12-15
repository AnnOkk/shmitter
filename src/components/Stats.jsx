import Avatar from "./Avatar.jsx";
import {changeFollowers, changeFollowings} from "../actions/accountActions.js";
import {useDispatch, useSelector} from "react-redux";

const Stats = () => {

    // const state = useSyncExternalStore(store.subscribe,
    //     store.getState); //по моему, так короче

    const photo=useSelector(state => state.photo);
    const name=useSelector(state => state.name);
    const followers=useSelector(state => state.followers);
    const followings=useSelector(state => state.followings);

    const dispatch = useDispatch();
    return (
        <div className={'user-stats'}>
            <div>
                <Avatar user={photo}/>
                {name}
            </div>
            <div className={'stats'}>
                <div onClick={()=>(dispatch(changeFollowers(+1)))}
                     onContextMenu={(e)=> {
                         e.preventDefault();
                         dispatch(changeFollowers(-1))
                     }}
                >Followers: {followers} </div>
                <div
                    onClick={()=> dispatch(changeFollowings(+1))}
                    onContextMenu={(e)=> {
                        e.preventDefault();
                        dispatch(changeFollowings(-1))
                    }}
                >Following: {followings}</div>
            </div>
        </div>
    )
}

export default Stats;