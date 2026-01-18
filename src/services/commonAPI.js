import axios from "axios"

//cofigure axios

 export const commonAPI=async (httpMethod,url,reqbody)=>{
        const reqconfig={
            method:httpMethod,
            url,
            data:reqbody
        }
        return await axios(reqconfig).then((res)=>{
            return res
        })
        .catch((err)=>{
            return err
        })
}

