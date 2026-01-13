/*async function fetchWithRetry(url,options={},retries=3){
    try{
        const response= await fetch(url,options)
        if(!response.ok){
            throw new Error(`HTTP failed:${response.status}`)
        }
        return response.json()
    }
    catch(error){
        if(retries>0){
            console.log(`retrying  attempt left:${retries}`)
    return fetchWithRetry(url,options,retries -1)
        }
        throw new Error(`failed after retries:${error.message}`)
    }

}
async function fetchFirstUserPostsWithRetries(){
    const usersUrl='https://jsonplaceholder.typicode.com/users'
    const users = await fetchWithRetry(usersUrl,{},3)
    const firstUser= users[0]
    if(!firstUser){
        throw new Error ('no user found')
    }
const postsUrl='https://jsonplaceholder.typicode.com/posts?userId={user.id}'
const posts = await fetchWithRetry(postsUrl,{},3)

return {
    user: firstUser,
    post: posts
}

}

fetchFirstUserPostsWithRetries()
  .then(data => console.log(data))
  .catch(err => console.error(err));*/

 async function fetchUserTodos() {
  const usersUrl = 'https://jsonplaceholder.typicode.com/users';
  const todosUrl = 'https://jsonplaceholder.typicode.com/todos';

  // Fetch users and todos at the same time
  const [users, todos] = await Promise.all([
    fetch(usersUrl).then(res => res.json()),
    fetch(todosUrl).then(res => res.json())
  ]);

  // Combine users with their matching todos
  const combined = users.map(user => {
    return {
      ...user,
      todos: todos.filter(todo => todo.userId === user.id)
    };
  });

  return combined;
}

// Usage
fetchUserTodos()
  .then(result => console.log(result))
  .catch(error => console.error(error));

