async function fetchUserProfile(username) {
  var response = await fetch("https://api.github.com/users/" + username);

  if (response.status === 404) {
    throw new Error("USER_NOT_FOUND");
  }

  if (!response.ok) {
    throw new Error("API_ERROR");
  }

  var data = await response.json();
  return data;
}


async function fetchUserRepos(reposUrl) 

{
  var response = await fetch(reposUrl + "?per_page=100");

  if (!response.ok) {
    throw new Error("API_ERROR");
  }

  var data = await response.json();
  return data;


}