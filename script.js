function showModal() {
  // https://www.w3schools.com/howto/howto_css_modals.asp
  // https://www.w3schools.com/css/css_positioning.asp
  // essentially you have a second page that is "position: fixed" filling up the screen, but it is in "display: none" so you can't see it!
  document.getElementById("theModal").style.display = "flex";
  document.getElementById("cat").play();
}
var audioIsPlaying = false; // it's not playing when the page loads
let currentStoryScene = 0;
function nextStoryScene() {
  const scenes = document.querySelectorAll(".story-scene");

  scenes[currentStoryScene].classList.remove("active");
  currentStoryScene++;

  if (currentStoryScene == 4) {
    if (audioIsPlaying == false) {
      document.getElementById("scary").volume = 0.75;
      
      document.getElementById("scary").play();
      audioIsPlaying = true;
    }
    document.getElementById("box").classList.remove("gone");
    document.getElementById("left").classList.remove("gone");
    document.getElementById("mid").classList.remove("gone");
    document.getElementById("inventory").classList.remove("gone");
    document.getElementById("storyModal").style.display = "none";
  }
  if (currentStoryScene == 6) {
    newRoom();
    document.getElementById("storyModal").style.display = "none";
  }
  if (currentStoryScene >= 8) {
    document.body.style.backgroundImage = "url('images/second.png')";
    document.getElementById("storyModal").style.display = "none";
    document.getElementById("box").classList.remove("gone");
    document.getElementById("mid").classList.remove("gone");
  }

  scenes[currentStoryScene].classList.add("active");
}

let hammerMouse = false;
function hideModal() {
  document.getElementById("theModal").style.display = "none";
}
function showModal2() {
  document.getElementById("2ndModal").style.display = "flex";
  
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
    document.getElementById("txt").innerText = "I think I can use this...";
    document.getElementById("slot").classList.add("translucent");;
    hammerMouse = true;
    document.getElementById("open").classList.add("clickables");
  } else if (hammerMouse === true) {
    document.body.style.cursor = "default";
    document.getElementById("slot").classList.remove("translucent");;
    hammerMouse = false;
    document.getElementById("open").classList.remove("clickables");
    document.getElementById("txt").innerText = "There's a boarded up door! I need something to pry it open...";
  }
}
let door_open = false;
function door() {
  if (door_open == true) {
    
    document.getElementById("scare").play();
      hideModal2();
    document.body.style.backgroundImage = "url('images/scary_lol.png')";
    document.getElementById("box").classList.add("gone");
    document.getElementById("left").classList.add("gone");
    document.getElementById("mid").classList.add("gone");
    document.getElementById("inventory").classList.add("gone");
    setTimeout(function () {
    document.getElementById("storyModal").style.display = "flex";
  }, 3500);
  } else if (hammerMouse == true) {
    document.getElementById("wood").play();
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
  document.getElementById("crash").play();
  document.getElementById("mid").classList.remove("clickable");
  document.getElementById("mid").setAttribute("onclick", "");
  setTimeout(function () {
    document.body.style.backgroundImage = "url('images/scary_lol.png')";
    document.getElementById("storyModal").style.display = "flex";
    document.getElementById("buttonModal").style.display = "none";
    lolitaGone = true;
    document.getElementById("box").classList.add("gone");
    document.getElementById("mid").classList.add("gone");
    document.getElementById("left").style.display = "none";
    document.getElementById("storyModal").style.display = "flex";
  }, 2000);
}
function hiddenButton() {
  document.getElementById("mid").style.cursor =
    "url('images/Searching.png'), auto";
  setTimeout(function () {
    document.getElementById("mid").style.cursor = "default";
    document.getElementById("buttonModal").style.display = "flex";
  }, 2000);
}
const correctCombo = ["pink", "yellow", "cyan", "red"];
const combination = [];
var clicks = 0;
function code(jsClicked, color) {
  console.log(jsClicked);
  clicks++;
  if (color == "pink") {
    combination.push("pink");
  } else if (color == "cyan") {
    combination.push("cyan");
  } else if (color == "yellow") {
    combination.push("yellow");
  } else if (color == "red") {
    combination.push("red");
  }
  if (clicks == 4) {
    if (
      combination[0] == correctCombo[0] &&
      combination[1] == correctCombo[1] &&
      combination[2] == correctCombo[2] &&
      combination[3] == correctCombo[3]
    ) {
      showModal3();
      document.getElementById("yep").play();
      document.getElementById("opens").play();
      puzzModal();
    } else {
      clicks = 0;
      combination.length = 0;
      document.getElementById("nope").play();
    }
  }

  document.getElementById("clicky").play();
  console.log(combination);
}

function hiddenKey() {
  document.getElementById("box").style.cursor =
    "url('images/Searching.png'), auto";

  setTimeout(function () {
    if (lolitaGone == false) {
      document.getElementById("scare").play();
      document.getElementById("gameover").style.display = "flex";
      document.getElementById("box").style.cursor = "pointer";
    } else if (lolitaGone == true) {
      document.getElementById("box").style.cursor = "default";
      document.getElementById("box").src = "images/drawer_open.png";
      document.getElementById("box").setAttribute("class", "desk2");
      document.getElementById("golden").style.display = "flex";
      document.getElementById("box").setAttribute("onclick", "");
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
  document.getElementById("openSound").play();
  setTimeout(function () {
  window.location.href = "https://mastermarius2.github.io/HideFromEricRoom3/";
}, 2000);
}
