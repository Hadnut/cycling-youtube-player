import { betterAuth } from "better-auth";
import { MongoClient } from "mongodb";
import { mongodbAdapter } from "better-auth/adapters/mongodb";

const config = useRuntimeConfig();

let client: MongoClient;

export function getMongoClient() {
  if (!client) {
    client = new MongoClient(config.mongoDbConnectionString);
  }
  return client;
}


export const auth = betterAuth({
  database: mongodbAdapter(getMongoClient().db(), {
    // Optional: if you don't provide a client, database transactions won't be enabled.
    client: getMongoClient(),
  }),
  emailAndPassword: {
    enabled: true,
    async sendResetPassword(url, user) {
      console.log("Reset password url:", url);
    },
  },
});
