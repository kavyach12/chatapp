/*
let stompClient = null;

// JOIN CHAT
function joinChat() {
  const username = document.getElementById("username").value;

  if (username.trim() === "") return;

  sessionStorage.setItem("username", username);
  window.location.href = "chat.html";
}

// CONNECT WEBSOCKET
//function connect() {
//  const socket = new SockJS('/chat');
//  stompClient = Stomp.over(socket);
//
//  stompClient.connect({}, function () {
//
//    stompClient.subscribe('/topic/messages', function (message) {
//      showMessage(JSON.parse(message.body));
//    });
//
//    stompClient.subscribe('/topic/users', function (users) {
//      showUsers(JSON.parse(users.body));
//    });
//
//  });
//}

function connect() {
  const socket = new SockJS('/chat');
  stompClient = Stomp.over(socket);

  stompClient.connect({}, function () {

    console.log("Connected to WebSocket");

    // Subscribe to messages
    stompClient.subscribe('/topic/messages', function (message) {
      showMessage(JSON.parse(message.body));
    });

    // Subscribe to users list
    stompClient.subscribe('/topic/users', function (users) {
      showUsers(JSON.parse(users.body));
    });

    // 🔥 Request users list from backend
    stompClient.send("/app/getUsers", {}, {});
  });
}

// SEND MESSAGE
function sendMessage() {
  const input = document.getElementById("messageInput");
  const message = input.value;

  const username = sessionStorage.getItem("username");

  if (message.trim() && stompClient) {

    const msg = {
      sender: username,
      content: message,
      timestamp: new Date().toLocaleTimeString()
    };

    stompClient.send("/app/sendMessage", {}, JSON.stringify(msg));
    input.value = "";
  }
}

// DISPLAY MESSAGE
function showMessage(message) {
  const chatBox = document.getElementById("chatBox");

  const div = document.createElement("div");

  const isMine = message.sender === sessionStorage.getItem("username");

  div.style.display = "flex";
  div.style.justifyContent = isMine ? "flex-end" : "flex-start";
  div.style.margin = "10px";

  const bubble = document.createElement("div");
  bubble.style.padding = "10px 15px";
  bubble.style.borderRadius = "15px";
  bubble.style.maxWidth = "300px";
  bubble.style.background = isMine ? "#f472b6" : "#e5e7eb";
  bubble.style.color = isMine ? "white" : "black";

  bubble.innerText = `${message.sender}: ${message.content}\n${message.timestamp}`;

  div.appendChild(bubble);
  chatBox.appendChild(div);
}
//function showMessage(message) {
//  const chatBox = document.getElementById("chatBox");
//
//  const div = document.createElement("div");
//  div.innerText = `${message.sender}: ${message.content} (${message.timestamp})`;
//
//  chatBox.appendChild(div);
//}

// AUTO RUN ON CHAT PAGE
if (window.location.pathname.includes("chat.html")) {

  const username = sessionStorage.getItem("username");

  if (!username) {
    window.location.href = "index.html";
  } else {
    document.getElementById("usernameDisplay").innerText = username;
    connect();
  }
}

function toggleUsers() {
  const list = document.getElementById("usersList");

  if (list.style.display === "none") {
    list.style.display = "block";
  } else {
    list.style.display = "none";
  }
}

function showUsers(users) {
  const list = document.getElementById("usersList");
  list.innerHTML = "";

  users.forEach(user => {
    const div = document.createElement("div");
    div.innerText = user;
    list.appendChild(div);
  });
}*/


//
//console.log("JS LOADED ✅");
//let selectedUser = null;
//let stompClient = null;
//let username = sessionStorage.getItem("username");

// CONNECT WEBSOCKET
//function connect() {
//  const socket = new SockJS('/chat?username=' + username);
//  stompClient = Stomp.over(socket);
//
//  stompClient.connect({}, function () {
//
//    console.log("Connected");
//
//    stompClient.subscribe('/user/queue/messages', function (message) {
//      const msg = JSON.parse(message.body);
//
//      displayMessage({
//        sender: msg.sender,
//        content: msg.content,
//        timestamp: msg.timestamp,
//        isMine: msg.sender === username
//      });
//    });
//
//    // Receive messages
//    stompClient.subscribe('/topic/messages', function (message) {
//      const msg = JSON.parse(message.body);
//
//      const newMessage = {
//        id: Date.now(),
//        sender: msg.sender,
//        content: msg.content,
//        timestamp: msg.timestamp,
//        isMine: msg.sender === username
//      };
//
//      displayMessage(newMessage);
//    });
//
//    // Receive users list
//    stompClient.subscribe('/topic/users', function (users) {
//      showUsers(JSON.parse(users.body));
//    });
//
//    stompClient.send("/app/addUser", {}, JSON.stringify({
//        sender: username
//      }));
//
//    // Request users list
//    stompClient.send("/app/getUsers", {}, {});
//  });
//  stompClient.subscribe('/user/queue/messages', function (message) {
//    const msg = JSON.parse(message.body);
//
//    displayMessage({
//      sender: msg.sender,
//      content: msg.content,
//      timestamp: msg.timestamp,
//      isMine: msg.sender === username
//    });
//  });
//}
//
//function connect() {
//  const socket = new SockJS('/chat?username=' + username);
//  stompClient = Stomp.over(socket);
//
//  stompClient.connect({}, function () {
//
//    console.log("✅ Connected as:", username);

    // PRIVATE messages
//    stompClient.subscribe('/user/queue/messages', function (message) {
//      const msg = JSON.parse(message.body);
//
//      console.log("PRIVATE RECEIVED:", msg);
//
//      displayMessage({
//        sender: msg.sender,
//        content: msg.content,
//        timestamp: msg.timestamp,
//        isMine: msg.sender === username
//      });
//    });

//    stompClient.subscribe('/topic/private/' + username, function (message) {
//      const msg = JSON.parse(message.body);
//
//      console.log("PRIVATE RECEIVED:", msg);
//
//      displayMessage({
//        sender: msg.sender,
//        content: msg.content,
//        timestamp: msg.timestamp,
//        isMine: msg.sender === username
//      });
//    });
//
//    // GROUP messages
//    stompClient.subscribe('/topic/messages', function (message) {
//      const msg = JSON.parse(message.body);
//
//      displayMessage({
//        sender: msg.sender,
//        content: msg.content,
//        timestamp: msg.timestamp,
//        isMine: msg.sender === username
//      });
//    });
//
//    // Receive chat history
//    stompClient.subscribe('/user/queue/history', function (response) {
//      const messages = JSON.parse(response.body);
//
//      console.log("📥 HISTORY RECEIVED:", messages);
//
//      const chatBox = document.getElementById('chatBox');
//      chatBox.innerHTML = ''; // clear old messages
//
//      messages.forEach(msg => {
//      console.log("MSG:", msg);
//        displayMessage({
//          id: Date.now(),
//          sender: msg.sender,
//          content: msg.content,
//          timestamp: msg.timestamp,
//          isMine: msg.sender === username
//        });
//      });
//    });
//
//    // USERS
//    stompClient.subscribe('/topic/users', function (users) {
//      showUsers(JSON.parse(users.body));
//    });
//
//    // 🔥 IMPORTANT: SEND ONLY AFTER CONNECT
//    stompClient.send("/app/addUser", {}, JSON.stringify({
//      sender: username
//    }));
//
//    stompClient.send("/app/getUsers", {}, {});
//  });
//}
//
//function sendMessage() {
//  const input = document.getElementById('messageInput');
//  const messageText = input.value.trim();
//
//  if (!stompClient || !stompClient.connected) {
//    console.log("❌ Not connected yet");
//    return;
//  }
//
//  if (messageText === '') return;
//  console.log("Sending:", messageText);
//
//  const now = new Date();
//  const timeString = now.toLocaleTimeString('en-US', {
//    hour: 'numeric',
//    minute: '2-digit'
//  });
//
//  const msg = {
//    sender: username,
//    receiver: selectedUser,
//    content: messageText,
//    timestamp: timeString
//  };
//
//  // Send to backend
////  stompClient.send("/app/sendMessage", {}, JSON.stringify(msg));
//if (selectedUser) {
//  // PRIVATE MESSAGE
//  displayMessage({
//      sender: username,
//      content: messageText,
//      timestamp: timeString,
//      isMine: true
//    });
//  stompClient.send("/app/privateMessage", {}, JSON.stringify(msg));
//} else {
//  // GROUP MESSAGE
//  stompClient.send("/app/sendMessage", {}, JSON.stringify(msg));
//}
//
//  input.value = '';
//  input.focus();
//}


//function showUsers(users) {
//  const usersContainer = document.querySelector('.users-list');
//  usersContainer.innerHTML = '';
//
//  users.forEach(user => {
//    const userDiv = document.createElement('div');
//    userDiv.className = 'user-item';
//
//    userDiv.innerHTML = `
//      <div class="avatar-wrapper">
//        <div class="avatar">${user.charAt(0).toUpperCase()}</div>
//        <div class="status-dot online"></div>
//      </div>
//      <span class="user-name">${user}</span>
//    `;
//
//    usersContainer.appendChild(userDiv);
//  });
//}

//function showUsers(users) {
//  const usersContainer = document.querySelector('.users-list');
//  usersContainer.innerHTML = '';
//
//  users.forEach(user => {
//    const userDiv = document.createElement('div');
//    userDiv.className = 'user-item';
//
//    userDiv.innerHTML = `
//      <div class="avatar-wrapper">
//        <div class="avatar">${user.charAt(0).toUpperCase()}</div>
//        <div class="status-dot online"></div>
//      </div>
//      <span class="user-name">${user}</span>
//    `;
//
//    // 🔥 CLICK EVENT
//    userDiv.onclick = function () {
////      selectedUser = user;
//
//      console.log("Selected:", user);
//      selectUser(user);
//
//      // remove highlight from others
//      document.querySelectorAll('.user-item').forEach(el => {
//        el.classList.remove('active-user');
//      });
//
//      // highlight selected
//      userDiv.classList.add('active-user');
//
//      document.getElementById("chatTitle").innerText = "Chat with " + user;
//
//    };
//
//    usersContainer.appendChild(userDiv);
//  });
//}
//
//function handleKeyPress(event) {
//  if (event.key === 'Enter') {
//    sendMessage();
//  }
//}
//
//window.addEventListener('load', function () {
//
//  if (!username) {
//    window.location.href = "index.html";
//    return;
//  }
//
//  document.getElementById("usernameDisplay").innerText = username;
//
//  connect();
//
//  const lastUser = sessionStorage.getItem("selectedUser");
//
//    if (lastUser) {
//      setTimeout(() => {
//        selectUser(lastUser);
//      }, 500); // wait for websocket
//    }
//});
//
//
//function displayMessage(message) {
//  const chatBox = document.getElementById('chatBox');
//
//  const messageDiv = document.createElement('div');
//  messageDiv.className = `message ${message.isMine ? 'sent' : 'received'}`;
//
//  const bubble = document.createElement('div');
//  bubble.className = 'message-bubble';
//
//  // Show sender name (only for received)
//  if (!message.isMine) {
//    const sender = document.createElement('div');
//    sender.className = 'message-sender';
//    sender.textContent = message.sender;
//    bubble.appendChild(sender);
//  }
//
//  const content = document.createElement('div');
//  content.className = 'message-content';
//  content.textContent = message.content;
//  bubble.appendChild(content);
//
//  const time = document.createElement('div');
//  time.className = 'message-time';
//  time.textContent = message.timestamp;
//  bubble.appendChild(time);
//
//  messageDiv.appendChild(bubble);
//  chatBox.appendChild(messageDiv);
//
//  // Scroll to bottom
//  chatBox.scrollTop = chatBox.scrollHeight;
//}
//
//function toggleUsers() {
//  const panel = document.getElementById('usersList');
//
//  panel.classList.toggle('show');
//
//  // Fetch users when opened
//  if (panel.classList.contains('show')) {
//    stompClient.send("/app/getUsers", {}, {});
//  }
//}
//
//function selectUser(user) {
//  selectedUser = user;
//
//  sessionStorage.setItem("selectedUser", user);
//
//  console.log("Selected:", user);
//
//  document.getElementById("chatTitle").innerText = "Chat with " + user;
//
//  // 🔥 Request chat history
//  stompClient.send("/app/getChatHistory", {}, JSON.stringify({
//    sender: username,
//    receiver: user
//  }));
//}



console.log("JS LOADED ✅");

let stompClient = null;
let username = sessionStorage.getItem("username");
let selectedUser = null; // null = group chat

//----------------------------------
// CONNECT WEBSOCKET
//----------------------------------
function connect() {
  const socket = new SockJS('/chat?username=' + username);
  stompClient = Stomp.over(socket);

  stompClient.connect({}, function () {

    console.log("✅ Connected as:", username);

    // 🔹 GROUP MESSAGES
    stompClient.subscribe('/topic/messages', function (message) {
      const msg = JSON.parse(message.body);

      if (!selectedUser) {
        displayMessage(msg);
      }
    });

    // 🔹 PRIVATE MESSAGES
    stompClient.subscribe('/topic/private/' + username, function (message) {
      const msg = JSON.parse(message.body);

      console.log("📩 PRIVATE:", msg);

      if (selectedUser === msg.sender) {
        displayMessage(msg);
      }
    });

    // 🔹 USERS LIST
    stompClient.subscribe('/topic/users', function (users) {
      showUsers(JSON.parse(users.body));
    });

    // 🔹 CHAT HISTORY
    stompClient.subscribe('/topic/history/' + username, function (response) {
      const messages = JSON.parse(response.body);

      console.log("📥 HISTORY:", messages);

      const chatBox = document.getElementById('chatBox');
      chatBox.innerHTML = '';

      messages.forEach(msg => {
        displayMessage({
           sender: msg.sender,
           content: msg.content,
           timestamp: msg.timestamp,
           isMine: msg.sender === username
        });;
      });
    });

    stompClient.subscribe('/topic/groupHistory/' + username, function(response) {

        const messages = JSON.parse(response.body);

        const chatBox = document.getElementById('chatBox');
        chatBox.innerHTML = '';

        messages.forEach(msg => {

            displayMessage({
                sender: msg.sender,
                content: msg.content,
                timestamp: msg.timestamp
            });

        });

    });

    // 🔥 REGISTER USER
    stompClient.send("/app/addUser", {}, JSON.stringify({
      sender: username
    }));

    // 🔥 LOAD USERS
    stompClient.send("/app/getUsers", {}, {});

    stompClient.send(
        "/app/getGroupHistory",
        {},
        JSON.stringify({
            sender: username
        })
    );

    const lastUser = sessionStorage.getItem("selectedUser");

    if (lastUser) {
        console.log("🔄 Restoring chat with:", lastUser);
        selectUser(lastUser);
    }
  });
}

//----------------------------------
// SEND MESSAGE
//----------------------------------
function sendMessage() {
  const input = document.getElementById('messageInput');
  const text = input.value.trim();

  if (!text || !stompClient || !stompClient.connected) {
    console.log("❌ Not connected");
    return;
  }

  const msg = {
    sender: username,
    receiver: selectedUser,
    content: text,
    timestamp: new Date().toLocaleTimeString()
  };

  // 🔹 PRIVATE MESSAGE
  if (selectedUser) {
    stompClient.send("/app/privateMessage", {}, JSON.stringify(msg));

    // show instantly
    displayMessage(msg);
  }
  // 🔹 GROUP MESSAGE
  else {
    stompClient.send("/app/sendMessage", {}, JSON.stringify(msg));
  }

  input.value = "";
}

//----------------------------------
// DISPLAY MESSAGE
//----------------------------------
function displayMessage(message) {
  const chatBox = document.getElementById('chatBox');

  const isMine = message.sender === username;

  const messageDiv = document.createElement('div');
  messageDiv.className = `message ${isMine ? 'sent' : 'received'}`;

  const bubble = document.createElement('div');
  bubble.className = 'message-bubble';

  if (!isMine) {
    const sender = document.createElement('div');
    sender.className = 'message-sender';
    sender.innerText = message.sender;
    bubble.appendChild(sender);
  }

  const content = document.createElement('div');
  content.className = 'message-content';
  content.innerText = message.content;

  const time = document.createElement('div');
  time.className = 'message-time';
  time.innerText = message.timestamp;

  bubble.appendChild(content);
  bubble.appendChild(time);
  messageDiv.appendChild(bubble);
  chatBox.appendChild(messageDiv);

  chatBox.scrollTop = chatBox.scrollHeight;
}

//----------------------------------
// SHOW USERS
//----------------------------------
function showUsers(users) {
  const container = document.querySelector('.users-list');
  container.innerHTML = '';

  users.forEach(user => {

    if (user === username) return;

    const div = document.createElement('div');
    div.className = 'user-item';

    div.innerHTML = `
      <div class="avatar">${user.charAt(0).toUpperCase()}</div>
      <span>${user}</span>
    `;

    div.onclick = function () {
      selectUser(user);
    };

    container.appendChild(div);
  });
}

//----------------------------------
// SELECT USER (PRIVATE CHAT)
//----------------------------------
function selectUser(user) {
  selectedUser = user;

  sessionStorage.setItem("selectedUser", user);

  console.log("👤 Selected:", user);

  document.getElementById("chatTitle").innerText = "Chat with " + user;

  const chatBox = document.getElementById('chatBox');
  chatBox.innerHTML = '';

  stompClient.send("/app/getChatHistory", {}, JSON.stringify({
    sender: username,
    receiver: user
  }));
}

//----------------------------------
// BACK TO GROUP CHAT
//----------------------------------
function goToGroupChat() {
  selectedUser = null;

  sessionStorage.removeItem("selectedUser");

  document.getElementById("chatTitle").innerText = "Chat Room";

//  const chatBox = document.getElementById('chatBox');
//  chatBox.innerHTML = '';

    stompClient.send(
            "/app/getGroupHistory",
            {},
            JSON.stringify({
                sender: username
            })
        );
}

//----------------------------------
// TOGGLE USERS PANEL
//----------------------------------
function toggleUsers() {
  const panel = document.getElementById('usersList');

  panel.classList.toggle('show');

  if (panel.classList.contains('show')) {
    stompClient.send("/app/getUsers", {}, {});
  }
}

//----------------------------------
// ENTER KEY
//----------------------------------
function handleKeyPress(event) {
  if (event.key === 'Enter') {
    sendMessage();
  }
}

//----------------------------------
// PAGE LOAD
//----------------------------------
window.addEventListener('load', function () {

//const lastUser = sessionStorage.getItem("selectedUser");
//
//if (lastUser) {
//  console.log("🔄 Restoring chat with:", lastUser);
//
//  setTimeout(() => {
//    selectUser(lastUser);
//  }, 700); // wait for websocket connection
//}

  if (!username) {
    window.location.href = "index.html";
    return;
  }

  document.getElementById("usernameDisplay").innerText = username;

  connect();
});