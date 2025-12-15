import {changeName, changePhoto} from "../actions/accountActions.js";
import {useDispatch, useSelector} from "react-redux";


const Avatar = ({size}) => {


    // const {photo, name} = store.getState();
    const name = useSelector(state => state.name)
    const photo = useSelector(state => state.photo)
    const dispatch = useDispatch();

    return (
        <img
            onClick={() => {
                const url = prompt('Enter a new avatar URL')
                if (url) {
                    dispatch(changePhoto(url))
                }

            }}
            onContextMenu={(e) => {
                e.preventDefault();
                const newName = prompt('Enter a new name');
                if (newName) {
                    dispatch(changeName(newName))
                }

            }}
            className={`user-avatar ${size ?? ''}`}
            src={photo}
            alt={name}
        />
    )
}

export default Avatar;