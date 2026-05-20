
import React from "react"
import { Outlet } from "react-router-dom"
import Header from "./Header"
import Sidebar from "../sidebar/Sidebar";

import { INfaProps } from "../../../webparts/nfa/components/INfaProps"



const Layout: React.FC<INfaProps> = ({ context, sp }) => {
    return (
        <div className=" h-screen flex flex-col">
            <Header sp={sp} context={context} />

            <div className="flex flex-1 overflow-hidden bg-[#eeeeee] mt-2">
                <Sidebar sp={sp} context={context} />
                <main className="flex-1 overflow-y-auto px-4  ">
                    <Outlet />
                </main>
            </div>
        </div>
    );
};
export default Layout