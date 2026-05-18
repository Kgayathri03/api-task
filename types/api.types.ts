
export type ID = number
export interface User {
  id: ID;
  name: string;
  username: string;
  email: string;
}
export interface Post {
  id: ID;
  title: string;
  body: string;
}
export interface Todo {
  id: ID;
  title: string;
  completed: boolean;
}