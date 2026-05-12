const reels = [
  {
    isMuted:true,
    username: "manojsingh4591",
    likeCount: 200,
    isLiked: false,
    commentCount: 45,
    caption: "Just enjoying the vibe 🎶",
    video: "./reel/1.mp4",
    userProfile: "https://randomuser.me/api/portraits/men/1.jpg",
    shareCount: 20,
    isFollowed: true
  },
  {
    isMuted:true,
    username: "riyaverma",
    likeCount: 560,
    isLiked: true,
    commentCount: 120,
    caption: "Sunset hits different 🌅",
    video: "./reel/2.mp4",
    userProfile: "https://randomuser.me/api/portraits/women/2.jpg",
    shareCount: 35,
    isFollowed: false
  },
  {
    isMuted:true,
    username: "rahul_kumar",
    likeCount: 890,
    isLiked: false,
    commentCount: 210,
    caption: "Gym grind never stops 💪",
    video: "./reel/3.mp4",
    userProfile: "https://randomuser.me/api/portraits/men/3.jpg",
    shareCount: 50,
    isFollowed: true
  },
  {
    isMuted:true,
    username: "ananyasharma",
    likeCount: 430,
    isLiked: true,
    commentCount: 98,
    caption: "Instagram stories ideas😃",
    video: "./reel/4.mp4",
    userProfile: "https://randomuser.me/api/portraits/women/4.jpg",
    shareCount: 22,
    isFollowed: false
  },
  {
    isMuted:true,
    username: "techwithrohit",
    likeCount: 1200,
    isLiked: false,
    commentCount: 340,
    caption: "Coding all night 🚀",
    video: "./reel/5.mp4",
    userProfile: "https://randomuser.me/api/portraits/men/5.jpg",
    shareCount: 80,
    isFollowed: true
  },
  {
    isMuted:true,
    username: "simran_kaur",
    likeCount: 670,
    isLiked: true,
    commentCount: 150,
    caption: "Dance like nobody’s watching 💃",
    video: "./reel/6.mp4",
    userProfile: "https://randomuser.me/api/portraits/women/6.jpg",
    shareCount: 40,
    isFollowed: false
  },
  {
    isMuted:true,
    username: "travelwithamit",
    likeCount: 980,
    isLiked: false,
    commentCount: 260,
    caption: "Exploring new places 🌍",
    video: "./reel/7.mp4",
    userProfile: "https://randomuser.me/api/portraits/men/7.jpg",
    shareCount: 65,
    isFollowed: true
  },
  {
    isMuted:true,
    username: "neha_styles",
    likeCount: 350,
    isLiked: true,
    commentCount: 70,
    caption: "Outfit of the day 👗",
    video: "./reel/8.mp4",
    userProfile: "https://randomuser.me/api/portraits/women/8.jpg",
    shareCount: 18,
    isFollowed: false
  },
  {
    isMuted:true,
    username: "gamingwithvikas",
    likeCount: 1500,
    isLiked: false,
    commentCount: 500,
    caption: "Clutch moment 🎮🔥",
    video: "./reel/9.mp4",
    userProfile: "https://randomuser.me/api/portraits/men/9.jpg",
    shareCount: 120,
    isFollowed: true
  },
  {
    isMuted:true,
    username: "pooja_lifestyle",
    likeCount: 720,
    isLiked: true,
    commentCount: 160,
    caption: "Morning routine ☀️",
    video: "./reel/10.mp4",
    userProfile: "https://randomuser.me/api/portraits/women/10.jpg",
    shareCount: 30,
    isFollowed: false
  }
];

var allReels = document.querySelector('.all-reels')

var isMuted = true

function addData(){
  var sum = ''
reels.forEach(function(elem, index){
    sum = sum + `<div class="reel">
                    <video autoplay loop ${elem.isMuted?'muted':''} src="${elem.video}"></video>
                    <div class="mute" id=${index}> ${elem.isMuted?'<i class="ri-volume-mute-fill"></i>':'<i class="ri-volume-up-line"></i>' } </div>
                    <div class="bottom">
                        <div class="user">
                            <img src="${elem.userProfile}" alt="">
                            <h4>${elem.username}</h4>
                            <button id = ${index} class ='follow'>${elem.isFollowed ? 'Following' : 'Follow'}</button>
                        </div>
                         <h3>${elem.caption}</h3>
                    </div>
                    <div class="right">
                        <div id=${index} class="like">
                            <h4 class="like-icon">${elem.isLiked ? '<i class="love ri-heart-3-fill"></i>' : '<i class="ri-heart-3-line"></i>'}</i></h4>
                            <h6>${elem.likeCount}</h6>
                        </div>
                        <div class="comment">
                            <h4 class="comment-icon"><i class="ri-chat-1-line"></i></h4>
                            <h6>${elem.commentCount}</h6>
                        </div>
                        <div class="share">
                            <h4 class="share-icon"><i class="ri-share-forward-line"></i></h4>
                            <h6>${elem.shareCount}</h6>
                        </div>
                        <div class="menu">
                            <h4 class="menu-icon"><i class="ri-more-2-line"></i></h4>
                        </div>
                    </div>
                </div>
                `
})

allReels.innerHTML = sum
}
addData()

allReels.addEventListener('click', function(dets){

if(dets.target.className == 'like'){
  if(!reels[dets.target.id].isLiked){
    reels[dets.target.id].isLiked = true
    reels[dets.target.id].likeCount++
  }
  else{
    reels[dets.target.id].isLiked = false
    reels[dets.target.id].likeCount--
  }

  addData()
}
if(dets.target.className == 'follow'){
  if(!reels[dets.target.id].isFollowed){
    reels[dets.target.id].isFollowed = true
  }
  else{
    reels[dets.target.id].isFollowed = false
  }
  addData()
}

if(dets.target.className == 'mute'){

  // agar current video muted hai
  if(reels[dets.target.id].isMuted){

    // sab videos mute
    reels.forEach(function(elem){
      elem.isMuted = true
    })

    // clicked video unmute
    reels[dets.target.id].isMuted = false
  }

  // agar already unmuted hai toh mute kar do
  else{
    reels[dets.target.id].isMuted = true
  }

  addData()
}
})
