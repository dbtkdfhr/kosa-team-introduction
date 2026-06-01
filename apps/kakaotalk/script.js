const profileImages = {
  heejinkong: "https://github.com/heejinkong.png",
  dbtkdfhr: "https://github.com/dbtkdfhr.png",
  gugukorn: "https://github.com/gugukorn.png",
  jhj2075: "https://github.com/jhj2075.png"
};

Object.values(profileImages).forEach((src) => {
  const img = new Image();
  img.src = src;
});

const teamMembers = [
  {
    id: 1,
    name: "공희진",
    role: "3조 팀원",
    emoji: "💬",
    color: "#00D2A8",
    image: profileImages.heejinkong,
    portfolio: "https://heejinkong.github.io/",
    skills: ["Java", "Spring Boot", "Spring Security", "QueryDSL", "MySQL",
      "Redis"],
    intro: "3조 팀원 공희진입니다.",
    desc: "안녕하세요, 공희진입니다.\n"
        + "시스템 안정성을 추구하는 백엔드 개발자입니다. 유지보수성과 확장성을 고려한 서비스를 개발하며 지속적인 성장을 추구합니다.",
    msgs: [
      {text: "안녕하세요! 3조 오픈채팅방 열었습니다.", delay: 500},
      {text: "이 방에서 팀 소개, 강의장 위치, BGM, 소개 영상까지 한 번에 볼 수 있어요.", delay: 1200},
    ]
  },
  {
    id: 2,
    name: "유상록",
    role: "3조 팀원",
    emoji: "💬",
    color: "#8AD7FF",
    image: profileImages.dbtkdfhr,
    portfolio: "../personal/index.html",
    externalPortfolio: "https://kosa-private-introduce.vercel.app/",
    skills: ["React", "TypeScript", "Spring Boot", "Next.js", "Flutter"],
    intro: "복잡한 문제를 작고 선명한 인터페이스로 바꾸는 개발자입니다.",
    desc: "프론트엔드의 감각, 백엔드의 구조, 그리고 빠르게 실험하는 태도로 쓰기 좋은 서비스를 만듭니다. 필요한 것만 남기고, 디테일은 끝까지 챙기는 타입입니다.",
    msgs: [
      {text: "좋아요! 카카오톡 오픈채팅방 컨셉으로 가는 거 괜찮네요.", delay: 3600},
      {emoticon: "😊", delay: 4400},
    ]
  },
  {
    id: 3,
    name: "이재우",
    role: "3조 팀원",
    emoji: "💬",
    color: "#FFC857",
    image: profileImages.gugukorn,
    portfolio: "https://gugukorn.github.io/",
    skills: ["Java", "Spring Boot", "ASP.NET", "Blazor", "SAP", "ABAP",
      "JavaScript", "Vue.js", "MyBatis", "PostreSQL"],
    intro: "3조 팀원 이재우입니다.",
    desc: "안녕하세요, 이재우입니다.\n"
        + "HNIX 인턴, 성우하이텍의 매니저로서 근무한 경력을 가지고 있습니다. 서로 다른 도메인의 실무 환경을 경험하며 기능 구현과 운영 흐름을 함께 익혀 온 점이 강점입니다.",
    msgs: [
      {text: "팀원 프로필은 원래 프로필 선택 화면 정보로 연결하면 되겠네요.", delay: 7100},
      {text: "위치 공유랑 플레이리스트 저장도 채팅방 안에 넣어볼게요.", delay: 7900},
    ]
  },
  {
    id: 4,
    name: "전형준",
    role: "3조 팀원",
    emoji: "💬",
    color: "#FFB7C5",
    image: profileImages.jhj2075,
    portfolio: "https://jhj2075.github.io/portfolio/",
    skills: ["Java", "Spring Boot", "JDBC", "MySQL", "Oracle", "AWS"],
    intro: "3조 팀원 전형준입니다.",
    desc: "기초를 중시하는 신입 백엔드 개발자입니다. 성실하게 배우고, 맡은 기능을 끝까지 구현하며, 프로젝트와 실무 경험을 바탕으로 꾸준히 성장하고 있습니다.",
    msgs: [
      {text: "좋습니다. 채팅방 안에서 우리 팀 정보가 보이게 정리해볼게요.", delay: 10200},
      {emoticon: "🎉", delay: 11900},
      {text: "이제 위치, BGM, 소개 영상 공유만 올려둘게요!", delay: 12800},
    ]
  }
];

// '나' (ME)
const ME = {
  id: 0,
  name: "나",
  emoji: "😎",
  msgs: [
    {text: "다들 잘 부탁드려요!", delay: 6200, mine: true},
    {text: "카카오톡 컨셉 좋다 ㅎㅎ", delay: 13700, mine: true},
  ]
};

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

const featureMessages = [
  {
    time: 14500,
    member: teamMembers[2],
    msg: {feature: "location"},
    mine: false
  },
  {
    time: 15700,
    member: teamMembers[0],
    msg: {feature: "playlist"},
    mine: false
  },
  {time: 17100, member: teamMembers[3], msg: {feature: "video"}, mine: false}
];

const chatBody = document.getElementById('chatBody');
const modal = document.getElementById('profileModal');

// 메시지 렌더 헬퍼
function renderMsg(member, msgObj, isMine) {
  const row = document.createElement('div');
  row.className = 'msg-row' + (isMine ? ' mine' : '');

  const now = new Date();
  const hh = now.getHours().toString().padStart(2, '0');
  const mm = now.getMinutes().toString().padStart(2, '0');
  const timeStr = hh + ':' + mm;

  if (!isMine) {
    const av = document.createElement('div');
    av.className = 'avatar';
    av.style.background = member.color + '33';
    av.style.cursor = 'pointer';
    if (member.image) {
      const img = document.createElement('img');
      img.src = member.image;
      img.alt = member.name;
      av.appendChild(img);
    } else {
      av.textContent = member.emoji;
    }
    av.addEventListener('click', () => handleMemberClick(member));
    row.appendChild(av);
  }

  const wrap = document.createElement('div');
  wrap.className = 'bubble-wrap';

  if (!isMine) {
    const sn = document.createElement('div');
    sn.className = 'sender-name';
    sn.textContent = member.name;
    wrap.appendChild(sn);
  }

  const bubbleRow = document.createElement('div');
  bubbleRow.style.display = 'flex';
  bubbleRow.style.alignItems = 'flex-end';
  bubbleRow.style.gap = '5px';
  if (isMine) {
    bubbleRow.style.flexDirection = 'row-reverse';
  }

  let bubble;
  if (msgObj.feature) {
    bubble = renderFeatureBubble(msgObj.feature);
  } else if (msgObj.card) {
    bubble = document.createElement('div');
    bubble.className = 'card-bubble';
    const lines = member.card.split('\n');
    lines.forEach((line, i) => {
      const d = document.createElement('div');
      if (i === 0) {
        d.className = 'card-name';
        d.innerHTML = line;
      } else {
        d.className = 'card-row';
        d.textContent = line;
      }
      bubble.appendChild(d);
    });
    const tagsDiv = document.createElement('div');
    tagsDiv.className = 'card-tags';
    member.skills.forEach(s => {
      const t = document.createElement('span');
      t.className = 'tag';
      t.textContent = '#' + s;
      tagsDiv.appendChild(t);
    });
    bubble.appendChild(tagsDiv);
    bubble.style.cursor = 'pointer';
    bubble.addEventListener('click', () => handleMemberClick(member));
  } else if (msgObj.emoticon) {
    bubble = document.createElement('div');
    bubble.className = 'bubble emoticon' + (isMine ? ' mine' : '');
    bubble.textContent = msgObj.emoticon;
  } else {
    bubble = document.createElement('div');
    bubble.className = 'bubble' + (isMine ? ' mine' : '');
    bubble.textContent = msgObj.text;
  }

  const meta = document.createElement('div');
  meta.className = 'bubble-meta';

  if (isMine) {
    const rb = document.createElement('div');
    rb.className = 'read-badge';
    rb.textContent = '읽음';
    meta.appendChild(rb);
  }

  const tm = document.createElement('div');
  tm.className = 'msg-time';
  tm.textContent = timeStr;
  meta.appendChild(tm);

  bubbleRow.appendChild(bubble);
  bubbleRow.appendChild(meta);
  wrap.appendChild(bubbleRow);
  row.appendChild(wrap);
  return row;
}

function handleMemberClick(member) {
  openProfile(member);
}

function renderFeatureBubble(type) {
  const bubble = document.createElement('div');
  bubble.className = 'feature-bubble';

  if (type === "location") {
    bubble.innerHTML = `
        <div class="feature-title">📍 강의장 위치 공유</div>
        <div class="mini-map" id="kakaoMap">
          <div class="mini-map-fallback">
            <strong>서울 송파구 가락동 78</strong>
            <span>카카오맵 연결 대기</span>
          </div>
        </div>
        <div class="feature-desc">현재 위치 권한을 허용하면 강의장까지의 거리를 계산합니다.</div>
        <button class="feature-action" id="locationBtn" type="button">내 위치와 비교</button>
        <a class="feature-action mt-2" href="https://map.kakao.com/link/search/%EC%84%9C%EC%9A%B8%20%EC%86%A1%ED%8C%8C%EA%B5%AC%20%EA%B0%80%EB%9D%BD%EB%8F%99%2078" target="_blank" rel="noreferrer">카카오맵 열기</a>
        <div class="feature-result" id="locationResult">강의장 위치를 확인할 준비가 되었습니다.</div>
      `;
    setTimeout(() => {
      bindLocationFeature();
      loadKakaoMap();
    }, 0);
    return bubble;
  }

  if (type === "playlist") {
    bubble.innerHTML = `
        <div class="feature-title">🎧 배경음악 플레이리스트</div>
        <div class="feature-desc">미리 지정된 음악의 재생 순서만 드래그해서 바꿀 수 있습니다.</div>
        <div class="playlist-drop" id="playlistDropZone">아래 곡을 드래그해 순서를 바꾸세요</div>
        <ul class="playlist-items" id="playlistItems"></ul>
        <button class="feature-action" id="resetPlaylistBtn" type="button">기본 순서로 되돌리기</button>
        <div class="feature-result" id="playlistStatus">저장 대기</div>
        <audio class="playlist-audio" id="audioPlayer" controls></audio>
      `;
    setTimeout(bindPlaylistFeature, 0);
    return bubble;
  }

  bubble.innerHTML = `
      <div class="feature-title">🎬 우리 조 소개 영상</div>
      <div class="feature-desc">코드에서 지정한 소개 영상 파일을 재생합니다.</div>
      <video class="intro-video" controls poster="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1200&q=80">
        <source src="../../assets/introduce.mp4" type="video/mp4">
        사용 중인 브라우저가 video 태그를 지원하지 않습니다.
      </video>
    `;
  return bubble;
}

// 타이핑 인디케이터
function showTyping(member) {
  const row = document.createElement('div');
  row.className = 'typing-indicator';
  row.id = 'typing';

  const av = document.createElement('div');
  av.className = 'avatar';
  av.style.background = member.color + '33';
  if (member.image) {
    const img = document.createElement('img');
    img.src = member.image;
    img.alt = member.name;
    av.appendChild(img);
  } else {
    av.textContent = member.emoji;
  }
  row.appendChild(av);

  const bub = document.createElement('div');
  bub.className = 'typing-bubble';
  for (let i = 0; i < 3; i++) {
    const dot = document.createElement('div');
    dot.className = 'typing-dot';
    bub.appendChild(dot);
  }
  row.appendChild(bub);
  chatBody.appendChild(row);
  chatBody.scrollTop = chatBody.scrollHeight;
  return row;
}

function removeTyping() {
  const t = document.getElementById('typing');
  if (t) {
    t.remove();
  }
}

// 메시지 스케줄 실행
let allEvents = [];

teamMembers.forEach(member => {
  member.msgs.forEach(msg => {
    allEvents.push({time: msg.delay, member, msg, mine: false});
  });
});
ME.msgs.forEach(msg => {
  allEvents.push({time: msg.delay, member: ME, msg, mine: true});
});
allEvents = allEvents.concat(featureMessages);
allEvents.sort((a, b) => a.time - b.time);

// 타이핑 표시 후 메시지 출력
let typingTimers = {};

allEvents.forEach(ev => {
  // 타이핑 표시 (메인 메시지 800ms 전)
  if (!ev.mine) {
    setTimeout(() => {
      removeTyping();
      showTyping(ev.member);
    }, Math.max(0, ev.time - 700));
  }

  setTimeout(() => {
    if (!ev.mine) {
      removeTyping();
    }
    const row = renderMsg(ev.member, ev.msg, ev.mine);
    chatBody.appendChild(row);
    chatBody.scrollTop = chatBody.scrollHeight;
  }, ev.time);
});

// 프로필 모달
function openProfile(member) {
  const modalAvatar = document.getElementById('modalAvatar');
  modalAvatar.innerHTML = '';
  modalAvatar.style.background = member.color + '44';
  if (member.image) {
    const img = document.createElement('img');
    img.src = member.image;
    img.alt = member.name;
    modalAvatar.appendChild(img);
  } else {
    modalAvatar.textContent = member.emoji;
  }
  document.getElementById('modalName').textContent = member.name;
  document.getElementById('modalRole').textContent = member.role;
  document.getElementById('modalDesc').textContent = member.desc;
  const portfolioBtn = document.getElementById('portfolioBtn');
  portfolioBtn.textContent = "💬 1:1 채팅 가기";
  portfolioBtn.onclick = () => {
    if (member.name === "유상록") {
      location.href = "https://dbtkdfhr.github.io/";
    } else if (member.name === "전형준") {
      location.href = "https://jhj2075.github.io/portfolio_kakaotalk/";
    } else if (member.name === "공희진") {
      location.href = "https://heejinkong.github.io/portfolio_kakaotalk/";
    } else if (member.name === "이재우") {
      location.href = "https://gugukorn.github.io/portfolio_kakaotalk/";
    } else {
      modal.classList.remove('show');
      appendSystemMessage(`${member.name}님의 1:1 채팅방은 준비 중입니다.`);
    }
  };

  const tagsDiv = document.getElementById('modalTags');
  tagsDiv.innerHTML = '';
  member.skills.forEach(s => {
    const t = document.createElement('span');
    t.className = 'profile-tag';
    t.textContent = '#' + s;
    tagsDiv.appendChild(t);
  });

  modal.classList.add('show');
}

document.getElementById('closeModal').addEventListener('click',
    () => modal.classList.remove('show'));
document.getElementById('closeModal2').addEventListener('click',
    () => modal.classList.remove('show'));
modal.addEventListener('click', e => {
  if (e.target === modal) {
    modal.classList.remove('show');
  }
});

function appendSystemMessage(text) {
  const message = document.createElement('div');
  message.className = 'system-msg';
  message.textContent = text;
  chatBody.appendChild(message);
  chatBody.scrollTop = chatBody.scrollHeight;
}

// 입력창 활성화
const inputField = document.getElementById('inputField');
const sendBtn = document.getElementById('sendBtn');

inputField.addEventListener('input', () => {
  sendBtn.classList.toggle('active', inputField.value.trim().length > 0);
});

sendBtn.addEventListener('click', sendMessage);
inputField.addEventListener('keydown', e => {
  if (e.key === 'Enter') {
    sendMessage();
  }
});

function sendMessage() {
  const text = inputField.value.trim();
  if (!text) {
    return;
  }
  const row = renderMsg(ME, {text}, true);
  chatBody.appendChild(row);
  chatBody.scrollTop = chatBody.scrollHeight;
  inputField.value = '';
  sendBtn.classList.remove('active');
}

const introSound = document.getElementById('introSound');
const introSoundBtn = document.getElementById('introSoundBtn');

if (introSound && introSoundBtn) {
  window.addEventListener('DOMContentLoaded', () => {
    introSound.volume = 0.55;
    introSound.play()
    .then(() => introSoundBtn.classList.remove('show'))
    .catch(() => introSoundBtn.classList.add('show'));
  });

  introSoundBtn.addEventListener('click', () => {
    introSound.play();
    introSoundBtn.classList.remove('show');
  });
}

function bindLocationFeature() {
  const locationBtn = document.getElementById('locationBtn');
  const locationResult = document.getElementById('locationResult');
  if (!locationBtn || !locationResult || locationBtn.dataset.bound) {
    return;
  }

  locationBtn.dataset.bound = "true";
  locationBtn.addEventListener('click', () => {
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
              2)}km 입니다. 주소: ${lectureRoom.address}`;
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
  const mapContainer = document.getElementById('kakaoMap');
  if (!mapContainer || mapContainer.dataset.loaded) {
    return;
  }

  if (kakaoJavascriptKey === "YOUR_KAKAO_JAVASCRIPT_KEY") {
    return;
  }

  const renderMap = () => {
    if (!window.kakao || !window.kakao.maps) {
      return;
    }
    window.kakao.maps.load(() => {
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
        content: `<div style="padding:7px 10px;color:#111;font-size:12px;">3조 강의장<br>${lectureRoom.address}</div>`
      });
      infoWindow.open(map, marker);
      mapContainer.dataset.loaded = "true";
    });
  };

  if (window.kakao && window.kakao.maps) {
    renderMap();
    return;
  }

  const script = document.createElement('script');
  script.src = `https://dapi.kakao.com/v2/maps/sdk.js?appkey=${kakaoJavascriptKey}&autoload=false`;
  script.onload = renderMap;
  document.head.appendChild(script);
}

const playlistStorageKey = "third-team-kakao-playlist";
let playlist = [...tracks];
let draggedTrackId = "";
let pointerDrag = null;
let suppressNextPlay = false;
let lastDragMoveAt = 0;

function bindPlaylistFeature() {
  const playlistDropZone = document.getElementById('playlistDropZone');
  const playlistItems = document.getElementById('playlistItems');
  const audioPlayer = document.getElementById('audioPlayer');
  const resetPlaylistBtn = document.getElementById('resetPlaylistBtn');
  if (!playlistDropZone || !playlistItems || !audioPlayer
      || playlistItems.dataset.bound) {
    return;
  }

  playlistItems.dataset.bound = "true";
  playlist = loadPlaylistOrder();
  renderPlaylist();

  playlistItems.addEventListener('dragstart', (event) => {
    const item = event.target.closest('li[data-track-id]');
    if (!item) {
      event.preventDefault();
      return;
    }
    draggedTrackId = item.dataset.trackId;
    event.dataTransfer.effectAllowed = 'move';
    event.dataTransfer.setData('text/plain', draggedTrackId);
    event.dataTransfer.setDragImage(item, 24, 24);
    item.classList.add('dragging');
  });

  playlistItems.addEventListener('dragend', (event) => {
    const item = event.target.closest('li[data-track-id]');
    if (item) {
      item.classList.remove('dragging');
    }
    setTimeout(() => {
      draggedTrackId = "";
    }, 0);
  });

  playlistItems.addEventListener('dragover', (event) => {
    const item = event.target.closest('li[data-track-id]');
    if (!item) {
      return;
    }
    event.preventDefault();
    clearDragTargets();
    item.classList.add('drag-target');
  });

  playlistItems.addEventListener('dragleave', (event) => {
    const item = event.target.closest('li[data-track-id]');
    if (item && !item.contains(event.relatedTarget)) {
      item.classList.remove('drag-target');
    }
  });

  playlistItems.addEventListener('drop', (event) => {
    const item = event.target.closest('li[data-track-id]');
    if (!item) {
      return;
    }
    event.preventDefault();
    event.stopPropagation();
    clearDragTargets();
    const sourceTrackId = event.dataTransfer.getData('text/plain')
        || draggedTrackId;
    moveTrackToTarget(sourceTrackId, item.dataset.trackId);
  });

  playlistItems.addEventListener('pointerdown', (event) => {
    const item = event.target.closest('li[data-track-id]');
    if (!item) {
      return;
    }
    pointerDrag = {
      id: item.dataset.trackId,
      startX: event.clientX,
      startY: event.clientY,
      moved: false
    };
    item.setPointerCapture?.(event.pointerId);
    item.classList.add('dragging');
  });

  playlistItems.addEventListener('pointermove', (event) => {
    if (!pointerDrag) {
      return;
    }
    const distance = Math.abs(event.clientX - pointerDrag.startX)
        + Math.abs(event.clientY - pointerDrag.startY);
    if (distance < 8) {
      return;
    }
    pointerDrag.moved = true;
    event.preventDefault();
    lastDragMoveAt = Date.now();
    const target = document.elementFromPoint(event.clientX, event.clientY)
    ?.closest('li[data-track-id]');
    clearDragTargets();
    if (target && playlistItems.contains(target)) {
      target.classList.add('drag-target');
    }
  });

  playlistItems.addEventListener('pointerup', (event) => {
    if (!pointerDrag) {
      return;
    }
    const sourceTrackId = pointerDrag.id;
    const moved = pointerDrag.moved;
    const draggedItem = document.querySelector(
        `.playlist-items li[data-track-id="${sourceTrackId}"]`);
    pointerDrag = null;
    draggedItem?.releasePointerCapture?.(event.pointerId);
    document.querySelectorAll('.playlist-items li.dragging')
    .forEach((item) => item.classList.remove('dragging'));

    if (!moved) {
      clearDragTargets();
      return;
    }

    const target = document.elementFromPoint(event.clientX, event.clientY)
    ?.closest('li[data-track-id]');
    if (target && playlistItems.contains(target)) {
      moveTrackToTarget(sourceTrackId, target.dataset.trackId);
      suppressNextPlay = true;
      setTimeout(() => {
        suppressNextPlay = false;
      }, 120);
    } else {
      const dropZone = document.elementFromPoint(event.clientX, event.clientY)
      ?.closest('#playlistDropZone');
      if (dropZone) {
        moveTrackToIndex(sourceTrackId, playlist.length - 1);
        suppressNextPlay = true;
        setTimeout(() => {
          suppressNextPlay = false;
        }, 120);
      }
    }
    clearDragTargets();
  });

  playlistDropZone.addEventListener('dragover', (event) => {
    event.preventDefault();
    playlistDropZone.classList.add('drag-over');
  });

  playlistDropZone.addEventListener('dragleave', () => {
    playlistDropZone.classList.remove('drag-over');
  });

  playlistDropZone.addEventListener('drop', (event) => {
    event.preventDefault();
    playlistDropZone.classList.remove('drag-over');
    const sourceTrackId = event.dataTransfer.getData('text/plain')
        || draggedTrackId;
    if (sourceTrackId) {
      moveTrackToIndex(sourceTrackId, playlist.length - 1);
    }
  });

  resetPlaylistBtn.addEventListener('click', () => {
    playlist = [...tracks];
    localStorage.removeItem(playlistStorageKey);
    audioPlayer.removeAttribute('src');
    audioPlayer.load();
    renderPlaylist();
    updatePlaylistStatus("기본 순서로 복원 완료");
  });
}

function renderPlaylist() {
  const playlistItems = document.getElementById('playlistItems');
  const audioPlayer = document.getElementById('audioPlayer');
  if (!playlistItems || !audioPlayer) {
    return;
  }

  playlistItems.innerHTML = playlist.map((track, index) => `
      <li draggable="true" data-track-id="${track.id}">
        <div class="playlist-track" data-track-id="${track.id}">
          <span class="drag-handle" data-track-id="${track.id}">☰</span>
          <button type="button" class="playlist-play" draggable="false" data-track-id="${track.id}">
            ${index + 1}. ${track.title}
          </button>
        </div>
      </li>
    `).join('');

  playlistItems.querySelectorAll('.playlist-play').forEach((button) => {
    button.addEventListener('click', (event) => {
      if (suppressNextPlay || Date.now() - lastDragMoveAt < 180) {
        event.preventDefault();
        suppressNextPlay = false;
        return;
      }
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

function clearDragTargets() {
  document.querySelectorAll('.playlist-items li.drag-target')
  .forEach((item) => item.classList.remove('drag-target'));
}

function moveTrackToTarget(sourceTrackId, targetTrackId) {
  if (!sourceTrackId || sourceTrackId === targetTrackId) {
    return;
  }

  const sourceIndex = playlist.findIndex((track) => track.id === sourceTrackId);
  const targetIndex = playlist.findIndex((track) => track.id === targetTrackId);
  if (sourceIndex < 0 || targetIndex < 0) {
    return;
  }

  const sourceTrack = playlist.find((track) => track.id === sourceTrackId);
  if (!sourceTrack) {
    return;
  }

  const filteredPlaylist = playlist.filter(
      (track) => track.id !== sourceTrackId);
  const filteredTargetIndex = filteredPlaylist.findIndex(
      (track) => track.id === targetTrackId);
  if (filteredTargetIndex < 0) {
    return;
  }

  const insertIndex = sourceIndex < targetIndex ? filteredTargetIndex + 1
      : filteredTargetIndex;
  filteredPlaylist.splice(insertIndex, 0, sourceTrack);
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
  const playlistStatus = document.getElementById('playlistStatus');
  if (!playlistStatus) {
    return;
  }
  playlistStatus.textContent = message;
}
