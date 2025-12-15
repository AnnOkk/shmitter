import {changeName, changePhoto} from "../actions/accountActions.js";
import {store} from "../configureStore/store.js";


const Avatar = ({size}) => {

    const {photo, name} = store.getState();

    return (
        <img
            onClick={() => {
                const url = prompt('Enter a new avatar URL')
                if (url) {
                    store.dispatch(changePhoto(url))
                }

            }}
            onContextMenu={(e) => {
                e.preventDefault();
                const newName = prompt('Enter a new name');
                if (newName) {
                    store.dispatch(changeName(newName))
                }

            }}
            className={`user-avatar ${size ?? ''}`}
            src={photo}
            alt={name}
        />
    )
}

export default Avatar;