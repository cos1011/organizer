import React, {createContext, ReactNode} from "react";

interface iGlobalContext {
    theme: 'light' | 'dark'
}

const GlobalContext = createContext<iGlobalContext | null>(null);

const GlobalContextProvider = ({children}: {children: ReactNode})=> {


    const values: iGlobalContext = {
        theme: 'light'
    };


    // return (
    //     (<GlobalContext.Provider value={values}>
    //         {children}
    //     </GlobalContext.Provider>) as ReactNode
    // )
}