import axios from "axios";
import type { AxiosResponse } from "axios";

import type {
  User,
  Post,
  Todo,
} from "../api.types.js";

const BASE_URL = "https://jsonplaceholder.typicode.com";

export const fetchUser = async (): Promise<User> => {
  try {
    const response: AxiosResponse<User> = await axios.get(
      `${BASE_URL}/users/1`
    );

    return response.data;
  } catch (error) {
    throw new Error("Failed to fetch user");
  }
};
export const fetchPost = async (): Promise<Post> => {
  try {
    const response: AxiosResponse<Post> = await axios.get(
      `${BASE_URL}/posts/1`
    );

    return response.data;
  } catch (error) {
    throw new Error("Failed to fetch post");
  }
};
export const fetchTodo = async (): Promise<Todo> => {
  try {
    const response: AxiosResponse<Todo> = await axios.get(
      `${BASE_URL}/todos/1`
    );

    return response.data;
  } catch (error) {
    throw new Error("Failed to fetch todo");
  }
};
