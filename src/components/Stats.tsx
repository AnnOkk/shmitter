import Avatar from "./Avatar.tsx";
import {useContext} from "react";
import {ShmitterContext} from "../utils/smitterContext.ts";





const Stats = () => {
    const {user,stats} = useContext(ShmitterContext);

    const {handleLeftFollowers, handleRightFollowers} = useContext(ShmitterContext);
    const {handleLeftFollowing, handleRightFollowing} = useContext(ShmitterContext);





    return (
        <div className={'user-stats'}
       >
            <div>
                <Avatar  />
                {user.name}
            </div >
            <div className={'stats'}
                 onClick={handleLeftFollowers}
                 onContextMenu={handleRightFollowers}>

                Followers: {stats.followers}</div>
            <div className={'stats'}
                onClick={handleLeftFollowing}
                 onContextMenu={handleRightFollowing}>
                Following: {stats.following}</div>
        </div>
    )
}

export default Stats;