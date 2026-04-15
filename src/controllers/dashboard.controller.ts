import { Request , Response } from "express"
import { getDashboardStatsService } from "../services/dashboard.service"


export const getDashboardStats = async(req: Request , res : Response) => {
  try{
    const stats = await getDashboardStatsService();
    res.json(stats)
  }catch(error){
    res.status(500).json({message : "Error Fetching Dashboard",error})
  }
}