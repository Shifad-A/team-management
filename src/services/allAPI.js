import { commonAPI } from "./commonAPI";
import { serverURL } from "./serverURL";

export const addTeamAPI=async (reqbody)=>{
        return await commonAPI('POST',`${serverURL}/team`,reqbody)
}
export const addHistoryAPI=async (reqBody)=>{
    return await commonAPI('POST',`${serverURL}/history`,reqBody)
}
export const addMatchAPI=async (reqBody)=>{
    return await commonAPI('POST',`${serverURL}/match`,reqBody)
}
export const getMatchAPI=async ()=>{
    return await commonAPI('GET',`${serverURL}/match`,{})
}
export const deleteMatchAPI=async (id)=>{
        return await commonAPI('DELETE',`${serverURL}/match/${id}`,{})
}
export const getHIstoryAPI=async ()=>{
    return await commonAPI('GET',`${serverURL}/history`,{})
}
export const deleteHistoryAPI=async (id)=>{
        return await commonAPI('DELETE',`${serverURL}/history/${id}`,{})
}
export const getTeamAPI=async (id)=>{
    return await commonAPI('GET',`${serverURL}/history/${id}`,{})
}
export const updateTeamAPI=async (id,reqBody)=>{
    return await commonAPI('PUT',`${serverURL}/history/${id}`,reqBody)
}