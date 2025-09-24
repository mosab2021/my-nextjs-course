import mongoose, { Schema, model, models } from "mongoose";

interface IUser {
  name: string;
  email: string;
  password?: string;
}

const UserSchema = new Schema<IUser>({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String },
});

const UserModel = models.User || model<IUser>("User", UserSchema);
export default UserModel;
