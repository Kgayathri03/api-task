import {
  fetchUser,
  fetchPost,
  fetchTodo,
} from "./types/services/api.service.js"; // Importing API functions

const main = async (): Promise<void> => {
  try {
    console.log("Starting Parallel API Calls...\n");

    // Parallel API Execution
    const [user, post, todo] = await Promise.all([
      fetchUser(),
      fetchPost(),
      fetchTodo(),
    ]);

    console.log("User Response:");
    console.log(user);

    console.log("\nPost Response:");
    console.log(post);

    console.log("\nTodo Response:");
    console.log(todo);

    console.log("\nAll APIs Executed Successfully");
  } catch (error) {
    console.error("Error while fetching APIs:", error);
  }
};

// Execute Main Function
main();