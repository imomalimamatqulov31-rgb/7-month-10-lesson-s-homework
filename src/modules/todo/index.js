import { readFileSync } from "node:fs";
import { type } from "node:os";
import path from "node:path";
import resolvers from "./resolvers.js";

const schema = readFileSync(path.join(process.cwd(), "src", "modules", "todo", "schema.gql"), "utf-8");

export default {
    typeDefs: schema,
    resolvers
}