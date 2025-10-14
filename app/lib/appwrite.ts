import { APP_WRITE_ID } from "../../app.constants";
import { Account, Client, Databases, Storage } from "appwrite";

export const client = new Client();

client.setEndpoint("https://fra.cloud.appwrite.io/v1").setProject(APP_WRITE_ID);

export const account = new Account(client);
// Query??
export { ID, Query } from "appwrite"; 
export const DB = new Databases(client);
export const storage = new Storage(client);

// NUXT_PUBLIC_APPWRITE_PROJECT_ID = "68e7fd5a001b76fbb6bf"
// NUXT_PUBLIC_APPWRITE_PROJECT_NAME = "Appwrite Project"
// NUXT_PUBLIC_APPWRITE_ENDPOINT = "https://fra.cloud.appwrite.io/v1"
