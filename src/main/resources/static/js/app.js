// AI 智能问答助手 - 主页面 JavaScript

let currentSessionId = document.getElementById('currentSessionId').value;
let currentRoleId = document.getElementById('currentRoleId').value;
let isLoading = false;

// 初始化
document.addEventListener('DOMContentLoaded', function() {
    scrollToBottom();
    checkWelcomeScreen();
    
    // 会话列表点击事件（事件委托）
    document.getElementById('sessionList').addEventListener('click', function(e) {
        const deleteBtn = e.target.closest('.btn-delete-session');
        const sessionItem = e.target.closest('.session-item');
        
        if (deleteBtn && sessionItem) {
            // 删除按钮
            e.stopPropagation();
            const sessionId = sessionItem.getAttribute('data-id');
            deleteSession(sessionId);
        } else if (sessionItem) {
            // 点击会话项
            const sessionId = sessionItem.getAttribute('data-id');
            switchSession(sessionId);
        }
    });
});

// 处理键盘事件
function handleKeyDown(event) {
    if (event.key === 'Enter' && !event.shiftKey) {
        event.preventDefault();
        sendMessage();
    }
}

// 发送消息
function sendMessage() {
    const input = document.getElementById('messageInput');
    const message = input.value.trim();
    
    if (!message || isLoading) {
        return;
    }
    
    if (message.length > 4000) {
        alert('消息内容过长，不能超过 4000 字');
        return;
    }
    
    // 隐藏欢迎界面
    hideWelcomeScreen();
    
    // 添加用户消息
    appendMessage('user', message);
    input.value = '';
    scrollToBottom();
    
    // 显示加载状态
    showTypingIndicator();
    isLoading = true;
    document.getElementById('sendBtn').disabled = true;
    
    // 发送请求
    fetch('/api/chat/send', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            sessionId: currentSessionId,
            message: message,
            roleId: currentRoleId
        })
    })
    .then(response => response.json())
    .then(data => {
        hideTypingIndicator();
        isLoading = false;
        document.getElementById('sendBtn').disabled = false;
        
        if (data.success && data.data) {
            // 更新会话ID（如果是新会话）
            if (data.data.sessionId && data.data.sessionId !== currentSessionId) {
                currentSessionId = data.data.sessionId;
                document.getElementById('currentSessionId').value = currentSessionId;
                // 刷新会话列表
                loadSessionList();
            }
            appendMessage('assistant', data.data.content);
            // 更新状态栏
            updateStatusBadge(data.data.aiService);
        } else {
            appendMessage('assistant', '❌ 错误: ' + (data.message || '未知错误'));
        }
        scrollToBottom();
    })
    .catch(error => {
        hideTypingIndicator();
        isLoading = false;
        document.getElementById('sendBtn').disabled = false;
        appendMessage('assistant', '❌ 网络错误: ' + error.message);
        scrollToBottom();
    });
}

// 快捷提问
function sendQuickPrompt(prompt) {
    document.getElementById('messageInput').value = prompt;
    sendMessage();
}

// 添加消息到界面
function appendMessage(role, content) {
    const messageList = document.getElementById('messageList');
    const now = new Date();
    const timeStr = now.toLocaleTimeString('zh-CN', { hour12: false });
    
    const messageDiv = document.createElement('div');
    messageDiv.className = 'message message-' + role;
    
    const avatar = role === 'user' ? '👤' : '🤖';
    
    messageDiv.innerHTML = `
        <div class="message-avatar">${avatar}</div>
        <div class="message-content">
            <div class="message-bubble">${escapeHtml(content)}</div>
            <div class="message-time">${timeStr}</div>
        </div>
    `;
    
    messageList.appendChild(messageDiv);
}

// 显示输入指示器
function showTypingIndicator() {
    const messageList = document.getElementById('messageList');
    const indicator = document.createElement('div');
    indicator.id = 'typingIndicator';
    indicator.className = 'message message-ai';
    indicator.innerHTML = `
        <div class="message-avatar">🤖</div>
        <div class="message-content">
            <div class="message-bubble">
                <div class="typing-indicator">
                    <span></span>
                    <span></span>
                    <span></span>
                </div>
            </div>
        </div>
    `;
    messageList.appendChild(indicator);
    scrollToBottom();
}

// 隐藏输入指示器
function hideTypingIndicator() {
    const indicator = document.getElementById('typingIndicator');
    if (indicator) {
        indicator.remove();
    }
}

// 滚动到底部
function scrollToBottom() {
    const chatContainer = document.getElementById('chatContainer');
    chatContainer.scrollTop = chatContainer.scrollHeight;
}

// 隐藏欢迎界面
function hideWelcomeScreen() {
    const welcome = document.getElementById('welcomeScreen');
    if (welcome) {
        welcome.style.display = 'none';
    }
}

// 检查是否显示欢迎界面
function checkWelcomeScreen() {
    const messageList = document.getElementById('messageList');
    const welcome = document.getElementById('welcomeScreen');
    if (messageList && messageList.children.length === 0 && welcome) {
        welcome.style.display = 'block';
    } else if (welcome) {
        welcome.style.display = 'none';
    }
}

// 创建新会话
function createNewSession() {
    if (isLoading) return;
    
    fetch('/api/sessions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: 'title=新对话&roleId=' + currentRoleId
    })
    .then(response => response.json())
    .then(data => {
        if (data.success && data.data) {
            currentSessionId = data.data.id;
            document.getElementById('currentSessionId').value = currentSessionId;
            // 清空消息列表
            document.getElementById('messageList').innerHTML = '';
            // 显示欢迎界面
            const welcome = document.getElementById('welcomeScreen');
            if (welcome) welcome.style.display = 'block';
            // 刷新会话列表
            loadSessionList();
        }
    })
    .catch(error => {
        console.error('创建会话失败:', error);
    });
}

// 切换会话
function switchSession(sessionId) {
    if (isLoading) return;
    
    window.location.href = '/session/' + sessionId;
}

// 删除会话
function deleteSession(sessionId) {
    if (!confirm('确定要删除这个会话吗？')) {
        return;
    }
    
    fetch('/api/sessions/' + sessionId, {
        method: 'DELETE'
    })
    .then(response => response.json())
    .then(data => {
        if (data.success) {
            // 如果删除的是当前会话，跳转到首页
            if (sessionId === currentSessionId) {
                window.location.href = '/';
            } else {
                loadSessionList();
            }
        } else {
            alert('删除失败: ' + data.message);
        }
    })
    .catch(error => {
        alert('删除失败: ' + error.message);
    });
}

// 清空所有会话
function clearAllSessions() {
    if (!confirm('确定要清空所有历史会话吗？此操作不可恢复。')) {
        return;
    }
    
    fetch('/api/sessions', {
        method: 'DELETE'
    })
    .then(response => response.json())
    .then(data => {
        if (data.success) {
            window.location.href = '/';
        } else {
            alert('清空失败: ' + data.message);
        }
    })
    .catch(error => {
        alert('清空失败: ' + error.message);
    });
}

// 加载会话列表
function loadSessionList() {
    fetch('/api/sessions')
    .then(response => response.json())
    .then(data => {
        if (data.success && data.data) {
            renderSessionList(data.data);
        }
    })
    .catch(error => {
        console.error('加载会话列表失败:', error);
    });
}

// 渲染会话列表
function renderSessionList(sessions) {
    const sessionList = document.getElementById('sessionList');
    sessionList.innerHTML = '';
    
    sessions.forEach(session => {
        const item = document.createElement('div');
        item.className = 'session-item' + (session.id === currentSessionId ? ' active' : '');
        item.onclick = function() { switchSession(session.id); };
        
        const updatedAt = new Date(session.updatedAt);
        const timeStr = (updatedAt.getMonth() + 1).toString().padStart(2, '0') + '-' +
                       updatedAt.getDate().toString().padStart(2, '0') + ' ' +
                       updatedAt.getHours().toString().padStart(2, '0') + ':' +
                       updatedAt.getMinutes().toString().padStart(2, '0');
        
        item.innerHTML = `
            <div class="session-title">${escapeHtml(session.title)}</div>
            <div class="session-time">${timeStr}</div>
            <button class="btn-delete-session" onclick="event.stopPropagation(); deleteSession('${session.id}')" title="删除">×</button>
        `;
        
        sessionList.appendChild(item);
    });
}

// 切换角色
function changeRole() {
    const selector = document.getElementById('roleSelector');
    currentRoleId = selector.value;
    document.getElementById('currentRoleId').value = currentRoleId;
    // 提示用户
    console.log('角色已切换为:', currentRoleId);
}

// 更新状态徽章
function updateStatusBadge(serviceName) {
    const badge = document.querySelector('.status-badge span:last-child');
    if (badge) {
        const displayNames = {
            'deepseek': 'DeepSeek AI',
            'mock': 'Mock 模拟模式'
        };
        badge.textContent = displayNames[serviceName] || serviceName;
    }
}

// HTML 转义
function escapeHtml(text) {
    const div = document.createElement('div');
    div.appendChild(document.createTextNode(text));
    return div.innerHTML;
}
