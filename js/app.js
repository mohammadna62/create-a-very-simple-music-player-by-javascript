const play = document.querySelector(".play");
const audio = document.querySelector("audio");
const playAndPause = document.querySelector(".fa-play");
const backForward = document.querySelector(".ten-sec-back-forward");
const forward = document.querySelector(".ten-sec-forward");
const musicForward = document.querySelector(".forward");
const musicBackForward = document.querySelector(".back-forward");
const musicCover = document.querySelector("img");
const musicTitle = document.querySelector("h1");
let mainMusicIndex = 0;
play.addEventListener("click", playMusic);
backForward.addEventListener("click", backForwardBtn);
forward.addEventListener("click", forwardBtn);
musicForward.addEventListener("click", forwardHandler);
musicBackForward.addEventListener("click", backForwardHandler);
const musics = [
  {
    id: 1,
    src: "./public/musics/bende-naf-ta-khate-saf.mp3",
    cover: "./public/cover1.jpg",
    title: "بند ناف تا خط صاف",
    singer: "یاس",
  },
  {
    id: 2,
    src: "./public/musics/sarkoob.mp3",
    cover: "./../public/cover3.jpg",
    title: "سرکوب",
    singer: "یاس",
  },
  {
    id: 3,
    src: "./public/musics/sefareshi.mp3",
    cover: "./public/cover2.jpg",
    title: "سفارشی",
    singer: "یاس",
  },
];
function playMusic() {
  if (playAndPause.className.includes("fa-play")) {
    audio.play();
    playAndPause.classList.remove("fa-play");
    playAndPause.classList.add("fa-pause");
  } else {
    audio.pause();
    playAndPause.classList.add("fa-play");
    playAndPause.classList.remove("fa-pause");
  }
}
function backForwardBtn() {
  audio.currentTime = audio.currentTime - 10;
}
function forwardBtn() {
  audio.currentTime = audio.currentTime + 10;
}

function forwardHandler() {
  if (musics.length - 1 > mainMusicIndex) {
    mainMusicIndex++;
  } else {
    mainMusicIndex = 0;
  }
  const mainMusic = musics[mainMusicIndex];

  musicCover.setAttribute("src", mainMusic.cover);
  musicTitle.innerHTML = `${mainMusic.title} - ${mainMusic.singer}`;
  audio.setAttribute("src", mainMusic.src);

  audio.play();
  playAndPause.classList.remove("fa-play");
  playAndPause.classList.add("fa-pause");
}
function backForwardHandler() {
  if( mainMusicIndex > 0 ){
    mainMusicIndex--;
  }else{
    mainMusicIndex = musics.length - 1
  }



    const mainMusic = musics[mainMusicIndex];

  musicCover.setAttribute("src", mainMusic.cover);
  musicTitle.innerHTML = `${mainMusic.title} - ${mainMusic.singer}`;
  audio.setAttribute("src", mainMusic.src);

  audio.play();
  playAndPause.classList.remove("fa-play");
  playAndPause.classList.add("fa-pause");
}
