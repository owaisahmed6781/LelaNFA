import * as React from "react"
// import { INfaProps } from "../../../webparts/nfa/components/INfaProps"
import { SPFI } from "@pnp/sp";


type ProjectType = {
    Id: number;
    Title: string;
    ProjectName:string;

}
type SubEntityType = {
    Id: number;
    Title: string;
    EntityName: string;
    ProjectID: string;
}


type FunctionType = {
    Id: number;
    // ID:number;
    Title: string;

}


type HeadSubHeadType = {
    Id: number;
    HeadName: string;

}


 type ApproverMasterType = {
     Id: number;
      ProjectID:string;
     ApproverNameId:number;
     ApproverName: {
         Id: number;
         Title: string;
         EMail: string;
     };

 }


export const useMasterList = (sp:SPFI) => {

    const [projectMaster, setProjectMaster] = React.useState<ProjectType[]>([])
    const [subEntity, setSubEntity] = React.useState<SubEntityType[]>([])
    const [FunctionMaster, setfunctionMaster] = React.useState<FunctionType[]>([])
    const [headSubHead, setheadSubHead] = React.useState<HeadSubHeadType[]>([])
    const [approverMaster, setapproverMaster] = React.useState<ApproverMasterType[]>([])

    //  const [digitalApprovalNotes, setDigitalApprovalNotes] = React.useState<ApproverMasterType[]>([])

    const AllListFeching = async () => {
        try {

            const [list1, list2, list3, list4, list5,] = await Promise.all([
                sp.web.lists.getByTitle("ProjectMaster").items.select("Id", "Title", "ProjectName")(),
                sp.web.lists.getByTitle("SubEntity").items.select("Id", "Title", "EntityName", "ProjectID")(),
                sp.web.lists.getByTitle("FunctionMaster").items.select("Id", "Title")(),
                sp.web.lists.getByTitle("HeadSubHead").items.select("Id", "ID","HeadName")(),

                sp.web.lists.getByTitle("ApproverMaster").items.select("Id",
                      "Title",
                    "ProjectID",
                    "ApproverNameId",
                    "ApproverName/Id",
                    "ApproverName/Title",
                    "ApproverName/EMail")
                    .expand("ApproverName")(),

                // sp.web.lists.getByTitle("DigitalApprovalNotes").items.select("Id", )(),

            ])
            setProjectMaster(list1);
            setSubEntity(list2);
            setfunctionMaster(list3);
            setheadSubHead(list4);
            setapproverMaster(list5)
            // setDigitalApprovalNotes(list6)
        } catch (error) {
            console.error("Error Feching List Data :", error)

        }
    }

    React.useEffect(() => {
        AllListFeching();
    }, [])

    return {
        projectMaster,
        subEntity,
        FunctionMaster,
        headSubHead,
        approverMaster,
        // digitalApprovalNotes

    };


}




