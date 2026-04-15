import { getDashboardStatsQuery } from "../Models/dashboard.model"

export const getDashboardStatsService = async() => {
  return await getDashboardStatsQuery();
}