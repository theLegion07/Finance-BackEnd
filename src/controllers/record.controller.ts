import { Request,Response } from "express"
import { createRecordService, deleteRecordService, getRecordsService, updateRecordService } from "../services/record.service"

export const 
createRecord = async (req : any , res : Response) => {
  try{
    const record = await createRecordService(req.body , req.user);
    res.status(201).json(record);
  }catch(error){
    res.status(500).json({message : "Error Creating Record",error});
  }
}

export const getRecords = async(req:Request , res : Response) => {
  try{
    const records = await getRecordsService(req.query);
    res.json(records)
  }catch(error){
    res.status(500).json({message : "Error Fetching Records",error})
  }
}

export const updateRecord = async(req:any , res : Response) => {
  try{
    const result = await updateRecordService(
      Number(req.params.id),
      req.body
    )
    res.json(result);
  }catch(error:any){
    res.status(500).json({
    message: "Error Updating Record",
    error: error.message || error,
  });
  }
}

export const deleteRecord = async (req: any, res: Response) => {
  try {
    const result = await deleteRecordService(Number(req.params.id));
    res.json(result);
  } catch (error) {
    res.status(500).json({ message: "Error deleting record", error });
  }
};