import {FLWNGS, FLWRS, NAME, PHOTO} from "../actions/accountActions.js";


export const accountReducer = (state, action) => {
    switch (action.type) {
        case NAME:
        return{...state, name: action.payload};

        case PHOTO:
            return {...state, photo: action.payload};

        case FLWRS: {
            const next = state.followers + action.payload;
            return {
                ...state,
                followers: next >= 0 ? next : state.followers
            };
        }
            case FLWNGS: {
                const next2 = state.followings + action.payload;
                return {
                    ...state,
                    followings: next2 >= 0 ? next2 : state.followings
            }

            }
        default: return state;
    }
}