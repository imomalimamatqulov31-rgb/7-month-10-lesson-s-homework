import { ApolloServer } from "@apollo/server";
import { startStandaloneServer } from "@apollo/server/standalone";
import dotenv from "dotenv";
import todos from "./todos.js"
import modules from "./modules/index.js";


dotenv.config();

const server = new ApolloServer({ typeDefs: modules.typeDefs, resolvers: modules.resolvers });

const {url} = await startStandaloneServer(server, {
    listen: {
        port: process.env.PORT || 4000
    }
})

console.log(` Graphql Server is running at ${url}`)