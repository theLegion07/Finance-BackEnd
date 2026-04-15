import { createRecordQuery, deleteRecordQuery, getRecordsQuery, updateRecordQuery } from "../Models/record.model"

export const createRecordService = async (data : any , user : any) => {
  return await createRecordQuery({
    ...data , 
    user_id : user.id ,
  })
}

export const getRecordsService = async(filters : any) => {
  return await getRecordsQuery(filters);
}

export const updateRecordService = async(id : number , data : any) => {
  return await updateRecordQuery(id,data);
}

export const deleteRecordService = async(id : number) => {
  return await deleteRecordQuery(id);
}