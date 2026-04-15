import { Request , Response , NextFunction } from "express"

export const authenticateRoles = (...authencatedRoles : string[]) => {
  return (req : any , res : Response , next : NextFunction) => {
    const user = req.user ; 
    if (!user || !authencatedRoles.includes(user.role)) {
      return res.status(403).json({
        message: "Access denied",
      });
    }

    next();
  }

}