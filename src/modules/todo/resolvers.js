import { readFile, writeFile } from "node:fs/promises";
import todos from "../../todos.js";
import path from "node:path";



export default {
    Query: {
        todos: async () => {
             const data = await readFile(path.join(process.cwd(), "db", "todos.json"), "utf-8");
             return JSON.parse(data);
        }
    },
    Mutation: {
        addTodo:async(_, newTodo) => {
            let data = await readFile(path.join(process.cwd(), "db", "todos.json"), "utf-8");
            data = JSON.parse(data);
            

            newTodo = {id: data.length ? data.at(-1).id + 1 : 1, ...newTodo}
            data.push(newTodo);
            await writeFile(path.join(process.cwd(), "db", "todos.json"), JSON.stringify(data, null, 4));
            return { message: "Todo successfully created", status: 201 };

        },
        deleteTodo: async(_, {todoId}) => {
             let data = await readFile(path.join(process.cwd(), "db", "todos.json"), "utf-8");
            data = JSON.parse(data);

            data = data.filter((todo) => todo.id != todoId);
             await writeFile(path.join(process.cwd(), "db", "todos.json"), JSON.stringify(data, null, 4));
            return { message: "Todo successfully deleted", status: 200 };
        }
    }

}
