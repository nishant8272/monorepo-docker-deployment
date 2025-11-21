import { prismaClient } from "db/client";

export default async function Home() {
  const users = await prismaClient.user.findMany();
  const todo = await prismaClient.todo.findMany();
  return (
    <div>
      <h1>Users</h1>
      {JSON.stringify(users)}
      <h1>Todos</h1>
      {JSON.stringify(todo)}
    </div>
  );
}

