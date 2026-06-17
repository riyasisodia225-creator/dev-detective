function formatDate(isoString) {
  var months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  var dateObj = new Date(isoString);
  var day = dateObj.getDate();
  var month = months[dateObj.getMonth()];
  var year = dateObj.getFullYear();
  return day + " " + month + " " + year;
}


function calculateTotalStars(repoArray) {
  var total = 0;
  for (var i = 0; i < repoArray.length; i++) {
    total = total + repoArray[i].stargazers_count;
  }
  return total;
}


function sortReposByDateDesc(repoArray) {
  var sorted = repoArray.slice();
  sorted.sort(function (a, b) {
    return new Date(b.created_at) - new Date(a.created_at);
  });
  return sorted;
}