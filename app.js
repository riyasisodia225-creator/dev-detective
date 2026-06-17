var isBattleMode = false;

var modeToggleBtn = document.getElementById("modeToggleBtn");
var singleModeSection = document.getElementById("singleMode");
var battleModeSection = document.getElementById("battleMode");

var searchBtn = document.getElementById("searchBtn");
var usernameInput = document.getElementById("usernameInput");

var battleBtn = document.getElementById("battleBtn");
var usernameInputA = document.getElementById("usernameInputA");
var usernameInputB = document.getElementById("usernameInputB");



modeToggleBtn.addEventListener("click", function () {
  isBattleMode = !isBattleMode;

  if (isBattleMode) {
    singleModeSection.classList.add("hidden");
    battleModeSection.classList.remove("hidden");
    modeToggleBtn.textContent = "⇄ Switch to Single Search";
  } else {
    singleModeSection.classList.remove("hidden");
    battleModeSection.classList.add("hidden");
    modeToggleBtn.textContent = "⇄ Switch to Battle Mode";
  }
});


searchBtn.addEventListener("click", function () {
  handleSingleSearch();
});


usernameInput.addEventListener("keydown", function (event) {
  if (event.key === "Enter") {
    handleSingleSearch();
  }
});


battleBtn.addEventListener("click", function () {
  handleBattleSearch();
});


async function handleSingleSearch() {
  var username = usernameInput.value.trim();

  if (username === "") {
    return;
  }

  renderLoading("singleResult");

  try {
    var userData = await fetchUserProfile(username);
    var repoArray = await fetchUserRepos(userData.repos_url);
    renderProfile("singleResult", userData, repoArray);
  } catch (error) {
    if (error.message === "USER_NOT_FOUND") {
      renderNotFound("singleResult", username);
    } else {
      renderGenericError("singleResult");
    }
  }
}


async function handleBattleSearch() {
  var usernameA = usernameInputA.value.trim();
  var usernameB = usernameInputB.value.trim();

  if (usernameA === "" || usernameB === "") {
    return;
  }

  renderLoading("battleResult");

  try {
    var profileResults = await Promise.all([
      fetchUserProfile(usernameA),
      fetchUserProfile(usernameB)
    ]);

    var userDataA = profileResults[0];
    var userDataB = profileResults[1];

    var repoResults = await Promise.all([
      fetchUserRepos(userDataA.repos_url),
      fetchUserRepos(userDataB.repos_url)
    ]);

    var starsA = calculateTotalStars(repoResults[0]);
    var starsB = calculateTotalStars(repoResults[1]);

    renderBattleResult("battleResult", userDataA, starsA, userDataB, starsB);
  } catch (error) {
    renderGenericError("battleResult");
  }
}