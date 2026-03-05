//req.user: any, 0 tt-> =Userdocument (db)
import { UserDocument } from "../models/user.model";

declare global {
  namespace Express {
    interface User extends UserDocument {
      _id?: any;
    }
  }
}
