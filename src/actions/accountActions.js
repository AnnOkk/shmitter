export const NAME = 'changeName';
export const PHOTO = 'changePhoto';
export const FLWRS = 'changeFollowers';
export const FLWNGS = 'changeFollowings';



export const changePhoto = url => ({
    type: PHOTO,
    payload: url
})

export const changeName = name => ({
    type: NAME,
    payload: name
})
export const changeFollowers = delta => ({
    type: FLWRS,
    payload: delta //+1 or -1
})
export const changeFollowings = delta => ( {
    type: FLWNGS,
    payload: delta //+1 or -1
})