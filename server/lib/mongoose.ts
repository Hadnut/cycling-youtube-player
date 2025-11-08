import { connect, Mongoose } from "mongoose";

let mongoose: Mongoose | undefined;
const config = useRuntimeConfig();

export const getDbConnection = async () => {
  if (!mongoose) {
    mongoose = await connect(config.mongoDbConnectionString);
  }
  return mongoose;
};
