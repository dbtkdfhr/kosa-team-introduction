const introSound = document.querySelector("#introSound");
const introSoundBtn = document.querySelector("#introSoundBtn");

if (introSound && introSoundBtn) {
  window.addEventListener("DOMContentLoaded", () => {
    introSound.volume = 0.55;
    introSound.play()
    .then(() => {
      introSoundBtn.classList.remove("show");
    })
    .catch(() => {
      introSoundBtn.classList.add("show");
    });
  });

  introSoundBtn.addEventListener("click", () => {
    introSound.play();
    introSoundBtn.classList.remove("show");
  });
}

const lectureRoom = {
  address: "서울 송파구 가락동 78",
  lat: 37.4951096443466,
  lng: 127.122442831708
};

const kakaoJavascriptKey = "10449666c2a198009512bc2f78e1d151";

const tracks = [
  {
    id: "opening",
    title: "테마송",
    src: "../../assets/hyundai.mp3"
  },
  {
    id: "focus",
    title: "Focus Flow",
    src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3"
  },
  {
    id: "ending",
    title: "Ending Signal",
    src: "https://interactive-examples.mdn.mozilla.net/media/cc0-audio/t-rex-roar.mp3"
  }
];

const locationBtn = document.querySelector("#locationBtn");
const locationResult = document.querySelector("#locationResult");
const mapContainer = document.querySelector("#kakaoMap");

if (locationBtn && locationResult) {
  locationBtn.addEventListener("click", () => {
    if (!navigator.geolocation) {
      locationResult.textContent = "이 브라우저는 Geolocation API를 지원하지 않습니다.";
      return;
    }

    locationResult.textContent = "위치를 확인하는 중입니다...";
    navigator.geolocation.getCurrentPosition(
        (position) => {
          const {latitude, longitude} = position.coords;
          const distance = getDistanceInKilometers(latitude, longitude,
              lectureRoom.lat, lectureRoom.lng);
          locationResult.textContent = `현재 위치에서 강의장까지 약 ${distance.toFixed(
              2)}km 입니다. 강의장 주소: ${lectureRoom.address}`;
        },
        () => {
          locationResult.textContent = "위치 권한이 거부되었거나 위치를 가져올 수 없습니다.";
        }
    );
  });
}

function getDistanceInKilometers(lat1, lng1, lat2, lng2) {
  const radius = 6371;
  const toRadian = (value) => value * Math.PI / 180;
  const dLat = toRadian(lat2 - lat1);
  const dLng = toRadian(lng2 - lng1);
  const a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(toRadian(lat1)) * Math.cos(toRadian(lat2)) *
      Math.sin(dLng / 2) * Math.sin(dLng / 2);
  return radius * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

function loadKakaoMap() {
  if (!mapContainer) {
    return;
  }

  if (kakaoJavascriptKey === "YOUR_KAKAO_JAVASCRIPT_KEY") {
    return;
  }

  const script = document.createElement("script");
  script.src = `https://dapi.kakao.com/v2/maps/sdk.js?appkey=${kakaoJavascriptKey}&autoload=false`;
  script.onload = () => {
    kakao.maps.load(() => {
      const center = new kakao.maps.LatLng(lectureRoom.lat, lectureRoom.lng);
      const map = new kakao.maps.Map(mapContainer, {
        center,
        level: 3
      });
      const marker = new kakao.maps.Marker({
        map,
        position: center
      });
      const infoWindow = new kakao.maps.InfoWindow({
        content: `<div style="padding:8px 12px;color:#111;font-size:13px;">2차 조 강의장<br>${lectureRoom.address}</div>`
      });
      infoWindow.open(map, marker);
    });
  };
  document.head.appendChild(script);
}

loadKakaoMap();

const landscapeScreen = document.querySelector(".landscape-screen");
const landscapePhone = document.querySelector(".landscape-phone");

if (landscapeScreen) {
  document.querySelectorAll('.netflix-nav a[href^="#"]').forEach((link) => {
    link.addEventListener("click", (event) => {
      const target = document.querySelector(link.getAttribute("href"));
      if (!target) {
        return;
      }

      event.preventDefault();
      landscapeScreen.scrollTo({
        top: target.offsetTop - 64,
        behavior: "smooth"
      });
    });
  });
}

if (landscapePhone && landscapeScreen) {
  let dragScroll = null;

  landscapeScreen.addEventListener("pointerdown", (event) => {
    const interactiveTarget = event.target.closest(
        "a, button, input, textarea, select, audio, video, .playlist-items, .playlist-drop");
    if (interactiveTarget) {
      return;
    }

    dragScroll = {
      pointerId: event.pointerId,
      startY: event.clientY,
      startTop: landscapeScreen.scrollTop
    };
    landscapeScreen.classList.add("drag-scrolling");
    landscapeScreen.setPointerCapture?.(event.pointerId);
  });

  landscapeScreen.addEventListener("pointermove", (event) => {
    if (!dragScroll || dragScroll.pointerId !== event.pointerId) {
      return;
    }

    event.preventDefault();
    landscapeScreen.scrollTop = dragScroll.startTop + dragScroll.startY
        - event.clientY;
  });

  landscapeScreen.addEventListener("pointerup", (event) => {
    if (!dragScroll || dragScroll.pointerId !== event.pointerId) {
      return;
    }

    dragScroll = null;
    landscapeScreen.classList.remove("drag-scrolling");
    landscapeScreen.releasePointerCapture?.(event.pointerId);
  });

  landscapeScreen.addEventListener("pointercancel", () => {
    dragScroll = null;
    landscapeScreen.classList.remove("drag-scrolling");
  });

  landscapePhone.addEventListener("wheel", (event) => {
    const canScroll = landscapeScreen.scrollHeight
        > landscapeScreen.clientHeight;
    if (!canScroll) {
      return;
    }

    event.preventDefault();
    landscapeScreen.scrollTop += event.deltaY;
  }, {passive: false});

  let lastTouchY = 0;

  landscapePhone.addEventListener("touchstart", (event) => {
    lastTouchY = event.touches[0]?.clientY ?? 0;
  }, {passive: true});

  landscapePhone.addEventListener("touchmove", (event) => {
    const currentTouchY = event.touches[0]?.clientY ?? lastTouchY;
    const canScroll = landscapeScreen.scrollHeight
        > landscapeScreen.clientHeight;
    if (!canScroll) {
      return;
    }

    event.preventDefault();
    landscapeScreen.scrollTop += lastTouchY - currentTouchY;
    lastTouchY = currentTouchY;
  }, {passive: false});

  window.addEventListener("keydown", (event) => {
    const scrollKeys = {
      ArrowDown: 72,
      ArrowUp: -72,
      PageDown: Math.floor(landscapeScreen.clientHeight * 0.8),
      PageUp: -Math.floor(landscapeScreen.clientHeight * 0.8),
      Home: "start",
      End: "end"
    };

    if (!(event.key in scrollKeys)) {
      return;
    }

    event.preventDefault();
    const scrollAmount = scrollKeys[event.key];
    if (scrollAmount === "start") {
      landscapeScreen.scrollTo({top: 0, behavior: "smooth"});
      return;
    }

    if (scrollAmount === "end") {
      landscapeScreen.scrollTo(
          {top: landscapeScreen.scrollHeight, behavior: "smooth"});
      return;
    }

    landscapeScreen.scrollBy({top: scrollAmount, behavior: "smooth"});
  });
}

const playlistDropZone = document.querySelector("#playlistDropZone");
const playlistItems = document.querySelector("#playlistItems");
const audioPlayer = document.querySelector("#audioPlayer");
const playlistStatus = document.querySelector("#playlistStatus");
const resetPlaylistBtn = document.querySelector("#resetPlaylistBtn");
const playlistStorageKey = "second-team-playlist";
let playlist = [...tracks];
let draggedTrackId = "";

if (playlistDropZone && playlistItems && audioPlayer) {
  playlist = loadPlaylistOrder();
  renderPlaylist();

  playlistDropZone.addEventListener("dragover", (event) => {
    event.preventDefault();
    playlistDropZone.classList.add("drag-over");
  });

  playlistDropZone.addEventListener("dragleave", () => {
    playlistDropZone.classList.remove("drag-over");
  });

  playlistDropZone.addEventListener("drop", (event) => {
    event.preventDefault();
    playlistDropZone.classList.remove("drag-over");
    if (draggedTrackId) {
      moveTrackToIndex(draggedTrackId, playlist.length - 1);
    }
  });

  if (resetPlaylistBtn) {
    resetPlaylistBtn.addEventListener("click", () => {
      playlist = [...tracks];
      localStorage.removeItem(playlistStorageKey);
      audioPlayer.removeAttribute("src");
      audioPlayer.load();
      renderPlaylist();
      updatePlaylistStatus("기본 순서로 복원 완료");
    });
  }
}

function renderPlaylist() {
  playlistItems.innerHTML = playlist.map((track, index) => `
    <li draggable="true" data-track-id="${track.id}">
      <button type="button" class="playlist-play" data-track-id="${track.id}">
        <span>${index + 1}. ${track.title}</span>
      </button>
    </li>
  `).join("");

  playlistItems.querySelectorAll("li").forEach((item) => {
    item.addEventListener("dragstart", (event) => {
      draggedTrackId = item.dataset.trackId;
      event.dataTransfer.setData("text/plain", draggedTrackId);
      item.classList.add("dragging");
    });

    item.addEventListener("dragend", () => {
      item.classList.remove("dragging");
      draggedTrackId = "";
    });

    item.addEventListener("dragover", (event) => {
      event.preventDefault();
      item.classList.add("drag-target");
    });

    item.addEventListener("dragleave", () => {
      item.classList.remove("drag-target");
    });

    item.addEventListener("drop", (event) => {
      event.preventDefault();
      item.classList.remove("drag-target");
      const targetTrackId = item.dataset.trackId;
      const sourceTrackId = event.dataTransfer.getData("text/plain");
      moveTrackBefore(sourceTrackId, targetTrackId);
    });
  });

  playlistItems.querySelectorAll(".playlist-play").forEach((button) => {
    button.addEventListener("click", () => {
      const track = playlist.find((item) => item.id === button.dataset.trackId);
      if (!track) {
        return;
      }
      audioPlayer.src = track.src;
      audioPlayer.play().catch(() => {
        updatePlaylistStatus("재생 버튼을 한 번 더 눌러 주세요");
      });
      updatePlaylistStatus(`${track.title} 재생 중`);
    });
  });
}

function moveTrackBefore(sourceTrackId, targetTrackId) {
  if (!sourceTrackId || sourceTrackId === targetTrackId) {
    return;
  }

  const sourceTrack = playlist.find((track) => track.id === sourceTrackId);
  if (!sourceTrack) {
    return;
  }

  const filteredPlaylist = playlist.filter(
      (track) => track.id !== sourceTrackId);
  const targetIndex = filteredPlaylist.findIndex(
      (track) => track.id === targetTrackId);
  if (targetIndex < 0) {
    return;
  }

  filteredPlaylist.splice(targetIndex, 0, sourceTrack);
  playlist = filteredPlaylist;
  savePlaylist();
  renderPlaylist();
  updatePlaylistStatus("재생 순서 저장 완료");
}

function moveTrackToIndex(sourceTrackId, targetIndex) {
  const sourceTrack = playlist.find((track) => track.id === sourceTrackId);
  if (!sourceTrack) {
    return;
  }

  const filteredPlaylist = playlist.filter(
      (track) => track.id !== sourceTrackId);
  filteredPlaylist.splice(targetIndex, 0, sourceTrack);
  playlist = filteredPlaylist;
  savePlaylist();
  renderPlaylist();
  updatePlaylistStatus("재생 순서 저장 완료");
}

function savePlaylist() {
  localStorage.setItem(playlistStorageKey,
      JSON.stringify(playlist.map((track) => track.id)));
}

function loadPlaylistOrder() {
  const savedOrder = localStorage.getItem(playlistStorageKey);
  if (!savedOrder) {
    return [...tracks];
  }

  try {
    const parsedOrder = JSON.parse(savedOrder);
    const orderIds = parsedOrder.map(
        (item) => typeof item === "string" ? item : item.id);
    const orderedTracks = orderIds
    .map((id) => tracks.find((track) => track.id === id))
    .filter(Boolean);
    const missingTracks = tracks.filter(
        (track) => !orderedTracks.some((item) => item.id === track.id));
    return [...orderedTracks, ...missingTracks];
  } catch {
    return [...tracks];
  }
}

function updatePlaylistStatus(message) {
  if (!playlistStatus) {
    return;
  }
  playlistStatus.textContent = message;
}
