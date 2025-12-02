// Set cookie
function setCookie(name, value, days) {
  let expires = "";
  if (days) {
    let date = new Date();
    date.setTime(date.getTime() + days * 24 * 60 * 60 * 1000);
    expires = "; expires=" + date.toUTCString();
  }
  document.cookie = name + "=" + value + expires + "; path=/";
}

// Get cookie value
function getCookie(name) {
  let cookies = document.cookie.split("; ");
  for (let c of cookies) {
    let [key, val] = c.split("=");
    if (key === name) return val;
  }
  return "Cookie not found!";
}

// Delete cookie
function deleteCookie(name) {
  document.cookie = name + "=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";
}

// Show cookie1
function showCookie1() {
  document.getElementById("output").innerText = getCookie("cookie1");
}

// Show cookie2
function showCookie2() {
  document.getElementById("output").innerText = getCookie("cookie2");
}

// Show all cookies
function showAllCookies() {
  document.getElementById("output").innerText =
    document.cookie || "No cookies set!";
}
