function renderLoading(containerId) {
  var container = document.getElementById(containerId);
  container.innerHTML = '<p class="loading-text">Searching records</p>';
}


function renderNotFound(containerId, username) {
  var container = document.getElementById(containerId);
  container.innerHTML =
    '<div class="error-card">' +
      '<div class="stamp stamp-not-found">NOT FOUND</div>' +
      '<p>No case file exists for username "' + username + '".</p>' +
      "<p>Double-check the spelling and try again.</p>" +
    "</div>";
}


function renderGenericError(containerId) {
  var container = document.getElementById(containerId);
  container.innerHTML =
    '<div class="error-card">' +
      '<div class="stamp stamp-not-found">ERROR</div>' +
      "<p>Something went wrong while pulling this record. Please try again in a moment.</p>" +
    "</div>";

}


    function renderProfile(containerId, userData, repoArray) {
  var container = document.getElementById(containerId);

  var displayName = userData.name ? userData.name : userData.login;
  var bioText = userData.bio ? userData.bio : "No bio on file.";
  var joinDate = formatDate(userData.created_at);

  var portfolioHtml = "";
  if (userData.blog) {
    portfolioHtml =
      '<div>Portfolio: <a href="' + userData.blog + '" target="_blank" rel="noopener">' +
      userData.blog + "</a></div>";
  }

  var topRepos = sortReposByDateDesc(repoArray).slice(0, 5);
  var evidenceHtml = '<div class="evidence-log"><h4>EVIDENCE LOG — LATEST REPOSITORIES</h4>';

  if (topRepos.length === 0) {
    evidenceHtml = evidenceHtml + "<p>No repositories on file.</p>";
  } else {
    for (var i = 0; i < topRepos.length; i++) {
      var repo = topRepos[i];
      evidenceHtml =
        evidenceHtml +
        '<div class="evidence-item">' +
          '<a href="' + repo.html_url + '" target="_blank" rel="noopener">' + repo.name + "</a>" +
          '<span class="evidence-date">' + formatDate(repo.created_at) + "</span>" +
        "</div>";
    }
  }
  evidenceHtml = evidenceHtml + "</div>";

  container.innerHTML =
    '<div class="folder-card">' +
      '<div class="folder-tab">CASE FILE</div>' +
      '<div class="card-top">' +
        '<img class="avatar-img" src="' + userData.avatar_url + '" alt="' + displayName + ' avatar">' +
        "<div>" +
          '<p class="card-name">' + displayName + "</p>" +
          '<p class="card-username">@' + userData.login + "</p>" +
          '<p class="card-bio">' + bioText + "</p>" +
        "</div>" +
      "</div>" +
      '<div class="card-meta">' +
        "<div>Case opened: " + joinDate + "</div>" +
        portfolioHtml +
      "</div>" +
      evidenceHtml +
    "</div>";
}


function renderBattleResult(containerId, userA, starsA, userB, starsB) {
  var container = document.getElementById(containerId);

  var stampA = "";
  var stampB = "";

  if (starsA > starsB) {
    stampA = '<div class="stamp stamp-winner">WINNER</div>';
    stampB = '<div class="stamp stamp-loser">REJECTED</div>';
  } else if (starsB > starsA) {
    stampB = '<div class="stamp stamp-winner">WINNER</div>';
    stampA = '<div class="stamp stamp-loser">REJECTED</div>';
  } else {
    stampA = '<div class="stamp stamp-winner">TIE</div>';
    stampB = '<div class="stamp stamp-winner">TIE</div>';
  }

  container.innerHTML =
    '<div class="battle-results">' +
      buildBattleCard(userA, starsA, stampA) +
      buildBattleCard(userB, starsB, stampB) +
    "</div>";
}


function buildBattleCard(userData, totalStars, stampHtml) {
  var displayName = userData.name ? userData.name : userData.login;
  return (
    '<div class="folder-card">' +
      stampHtml +
      '<div class="card-top">' +
        '<img class="avatar-img" src="' + userData.avatar_url + '" alt="' + displayName + ' avatar">' +
        "<div>" +
          '<p class="card-name">' + displayName + "</p>" +
          '<p class="card-username">@' + userData.login + "</p>" +
        "</div>" +
      "</div>" +
      '<div class="star-count">' + totalStars + " ★</div>" +
      '<div class="star-label">TOTAL STARS ACROSS ALL REPOS</div>' +
    "</div>"
  );
}