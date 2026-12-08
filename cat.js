function showModal() {
  // https://www.w3schools.com/howto/howto_css_modals.asp
  // https://www.w3schools.com/css/css_positioning.asp
  // essentially you have a second page that is "position: fixed" filling up the screen, but it is in "display: none" so you can't see it!
  document.getElementById("theModal").style.display = "flex";
}
const text = [
  "images/txt5.png",
  "images/txt6.png",
  "images/txt1.png",
  "images/txt2.png",
  "",
  "images/txt8.png",
  "images/txt7.png",
];
var i = 0;
function talking() {
  document.getElementById("talk").src = text[i];
  i++;
  if (i == 3) {
    document.getElementById("talk").style.display = "none";
    document.getElementById("box").classList.remove("gone");
    document.getElementById("left").classList.remove("gone");
    document.getElementById("mid").classList.remove("gone");
    document.getElementById("inventory").classList.remove("gone");
  }
  if (i == 5) {
    newRoom();
    document.getElementById("talk").style.display = "none";
  }
  if (i == 8) {
    document.body.style.backgroundImage = "url('images/second.png')";
    document.getElementById("talk").style.display = "none";
    document.getElementById("box").classList.remove("gone");
    document.getElementById("mid").classList.remove("gone");
  }
}
let hammerMouse = false;
function hideModal() {
  document.getElementById("theModal").style.display = "none";
}
function showModal2() {
  document.getElementById("2ndModal").style.display = "flex";
  if (hammerMouse === true) {
    document.getElementById("txt").innerText = "I think I can use this...";
  }
}
function hideModal2() {
  document.getElementById("2ndModal").style.display = "none";
}
function puzzModal() {
  document.getElementById("toolModal").style.display = "none";
}
function openPuzzModal() {
  document.getElementById("toolModal").style.display = "flex";
}

function showModal3() {
  document.getElementById("3rdModal").style.display = "flex";
}
function hideModal3() {
  document.getElementById("3rdModal").style.display = "none";
  document.getElementById("box").setAttribute("class", "ham");
  document.getElementById("box").setAttribute("onclick", "");
  document.getElementById("slot").src = "images/hammer.png";
}

function hammerCursor() {
  if (hammerMouse === false) {
    document.body.style.cursor = "url('images/ham_cursor.png'), auto";
    console.log("urmomma");
    document.getElementById("inventory").innerText = "";
    hammerMouse = true;
    document.getElementById("open").classList.add("clickables");
  } else if (hammerMouse === true) {
    document.body.style.cursor = "default";
    hammerMouse = false;
    document.getElementById("open").classList.remove("clickables");
  }
}
let door_open = false;
function door() {
  if (door_open == true) {
    hideModal2();
    document.getElementById("talk").style.display = "flex";
    document.body.style.backgroundImage = "url('images/scary_lol.png')";
    document.getElementById("box").classList.add("gone");
    document.getElementById("left").classList.add("gone");
    document.getElementById("mid").classList.add("gone");
    document.getElementById("inventory").classList.add("gone");
  } else if (hammerMouse == true) {
    document.body.style.cursor = "default";
    door_open = true;
    document.getElementById("open").src = "images/open_door.png";
    document.getElementById("txt").innerText = "Its open!!!";
    document.getElementById("slot").src = "";
  }
}
function retryClicked() {
  document.getElementById("gameover").style.display = "none";
}
function newRoom() {
  document.body.style.backgroundImage = "url('images/second.png')";
  document.getElementById("left").src = "images/evillolitaa.png";
  document.getElementById("mid").src = "images/Anat.png";
  document.getElementById("box").src = "images/drawer_close.png";
  document.getElementById("left").setAttribute("class", "lolita");
  document.getElementById("mid").setAttribute("class", "poster clickable");
  document.getElementById("box").setAttribute("class", "desk clickable");
  document.getElementById("box").setAttribute("onclick", "hiddenKey()");
  document.getElementById("left").setAttribute("onclick", "");
  document.getElementById("mid").setAttribute("onclick", "hiddenButton()");
  document.getElementById("inventory").classList.remove("thebox");
}
let lolitaGone = false;
function pressedButton() {
  //audio
  setTimeout(function () {
    document.body.style.backgroundImage = "url('images/JUMP.png')";
    talking();
    document.getElementById("buttonModal").style.display = "none";
    lolitaGone = true;
    document.getElementById("box").classList.add("gone");
    document.getElementById("mid").classList.add("gone");
    document.getElementById("left").style.display = "none";
    document.getElementById("talk").style.display = "flex";
  }, 2000);
}
function hiddenButton() {
  document.getElementById("mid").style.cursor =
    "url('images/Searching.png'), auto";
  setTimeout(function () {
    document.getElementById("mid").style.cursor = "pointer";
    document.getElementById("buttonModal").style.display = "flex";
  }, 2000);
}
const correctCombo = ["pink", "yellow", "cyan", "purple"];
const combination = [];
var clicks = 0;
function code(jsClicked, color) {
  if (clicks == 4) {
  }
  if (color == "pink") {
    combination.push("pink");
  } else if (color == "cyan") {
    combination.push("cyan");
  } else if (color == "yellow") {
    combination.push("yellow");
  } else if (color == "purple") {
    combination.push("purple");
  }
  clicks++;
}
function hiddenKey() {
  document.getElementById("box").style.cursor =
    "url('images/Searching.png'), auto";

  setTimeout(function () {
    if (lolitaGone == false) {
      document.getElementById("gameover").style.display = "flex";
      document.getElementById("box").style.cursor = "pointer";
    } else if (lolitaGone == true) {
      document.getElementById("box").style.cursor = "default";
      document.getElementById("box").src = "images/drawer_open.png";
      document.getElementById("box").setAttribute("class", "desk2");
      document.getElementById("golden").style.display = "flex";
    }
  }, 2000);
}
function keyClicked() {
  document.getElementById("golden").style.display = "none";
  document.body.style.cursor = "url('images/key_cursor.png'), auto";
  document
    .getElementById("leave")
    .setAttribute("onclick", "nextEscapeRoomPage()");
}
function nextEscapeRoomPage() {
  window.location.href = "https://jwd6dq.csb.app/";
}
