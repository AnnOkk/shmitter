import * as React from "react";

export interface ShmitterContextValues {
    user: {      // сюда пишем все, что входит в context value default value
        avatar:string,
        name: string,
    },
    stats:{
        followers:number,
        following:number,
    },
    changeAvatar:(url:string)=>void,
    changeName:(name:string)=>void,

    handleLeftFollowers:()=> void,
    handleRightFollowers:(e:React.MouseEvent)=>void,
    handleRightFollowing:(e:React.MouseEvent)=>void,
    handleLeftFollowing:()=>void
}