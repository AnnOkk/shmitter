import {createContext} from 'react'
import type {ShmitterContextValues} from "./types";
import * as React from "react";


export const ShmitterContext = createContext<ShmitterContextValues>({
    user: {
        avatar: '',
        name: ''
    },
    stats: {
        followers: 0,
        following: 0
    },
    changeAvatar: function (url: string): void {
        throw new Error(`Function not implemented ${url}`);
    },
    changeName: function (name: string): void {
        throw new Error(`Function not implemented ${name}`);
    },
    handleLeftFollowers: function (): void {
        throw new Error('Function not implemented.');
    },
    handleRightFollowers: function (e: React.MouseEvent): void {
        throw new Error('Function not implemented.');
    },
    handleRightFollowing: function (e: React.MouseEvent): void {
        throw new Error('Function not implemented.');
    },
    handleLeftFollowing: function (): void {
        throw new Error('Function not implemented.');
    }
})




