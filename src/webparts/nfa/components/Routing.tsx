import React, { FC } from "react"
import { HashRouter, Routes, Route } from "react-router-dom"
import { INfaProps } from "./INfaProps";
import Layout from "../../../Share/NFA/Layout/Layout"
import '../components/Hide.scss'
import Home from "../../../Share/NFA/Approval Notes/Home";
import NewNfa from "../../../Share/NFA/Approval Notes/NewNfa";
import Myinbox from "../../../Share/NFA/Approval Notes/Myinbox";
import ApprovelDetailed from "../../../Share/NFA/Approval Notes/ApproverDetailed";
import ApprovelRejected from "../../../Share/NFA/Approval Notes/ApproverRejected";
import DetailView from "../../../Share/NFA/Admin Section/DetailView";
import FunctionReport from "../../../Share/NFA/Reportes/FunctionReport";
import ApproverReport from "../../../Share/NFA/Reportes/ApproverReport";
import AgeingReport from "../../../Share/NFA/Reportes/AgeingReport";
import DayWiseAgeingReport from "../../../Share/NFA/Reportes/DayWaiseAgeingReport";
import GenericReport from "../../../Share/NFA/Reportes/GenericReport";
import Masters from "../../../Share/NFA/Admin Section/Masters";
import NewNfaView from "../../../Share/NFA/Approval Notes/NewNfaView";
import ApproverView from "../../../Share/NFA/Approval Notes/ApproverView";
import ViewRespondQuery from "../../../Share/NFA/Approval Notes/ViewRespondQuery";
import HomeView from "../../../Share/NFA/Approval Notes/HomeView";


const AppRoutes: React.FC<INfaProps> = ({ context, sp }) => {
    return (

        <HashRouter>
            <Routes>
                <Route path="/" element={<Layout sp={sp} context={context} />}>
                    <Route index element={<Home sp={sp} context={context} />} />
                    <Route path="/home" element={<Home sp={sp} context={context} />} />
                    <Route path="/new-nfa" element={<NewNfa sp={sp} context={context} />} />
                    <Route path="/my-inbox" element={<Myinbox sp={sp} context={context} />} />
                    <Route path="/approver-detailed" element={<ApprovelDetailed sp={sp} context={context} />} />
                    <Route path="/approver-rejected" element={<ApprovelRejected sp={sp} context={context} />} />
                    <Route path="/detail-view" element={<DetailView sp={sp} context={context} />} />
                    <Route path="/masters" element={<Masters sp={sp} context={context} />} />
                    <Route path="/function-wise-report" element={<FunctionReport sp={sp} context={context} />} />
                    <Route path="/approver-wise-report" element={<ApproverReport sp={sp} context={context} />} />
                    <Route path="/ageing-report" element={<AgeingReport sp={sp} context={context} />} />
                    <Route path="/day-wise-ageing-report" element={<DayWiseAgeingReport sp={sp} context={context} />} />
                     <Route path="/generic-report" element={<GenericReport sp={sp} context={context} />} />
                </Route>
                    <Route path="/homeView/:id" element={<HomeView sp={sp} context={context} />} />
                    {/* <Route path="/approveInboxView/:id" element={<NewNfaView sp={sp} context={context} />} /> */}
                    <Route path="/approveInboxView/:id" element={<ApproverView sp={sp} context={context} />} />
                 <Route path="/respondQueryView/:id" element={<ViewRespondQuery sp={sp} context={context} />} />
            </Routes>
        </HashRouter>
    )
}
export default AppRoutes
