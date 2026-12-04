// 设置页面 JavaScript

// 保存配置
function saveConfig() {
    const apiKey = document.getElementById('apiKey').value;
    const apiBaseUrl = document.getElementById('apiBaseUrl').value;
    const aiServiceType = document.getElementById('aiServiceType').value;
    const model = document.getElementById('model').value;
    const temperature = parseFloat(document.getElementById('temperature').value);
    const maxTokens = parseInt(document.getElementById('maxTokens').value);
    const maxContextRounds = parseInt(document.getElementById('maxContextRounds').value);
    
    const config = {
        apiKey: apiKey,
        apiBaseUrl: apiBaseUrl,
        aiServiceType: aiServiceType,
        model: model,
        temperature: temperature,
        maxTokens: maxTokens,
        maxContextRounds: maxContextRounds,
        customRoles: [] // 角色单独管理
    };
    
    fetch('/api/config', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(config)
    })
    .then(response => response.json())
    .then(data => {
        showMessage(data.success ? '设置保存成功！' : '保存失败: ' + data.message, data.success);
    })
    .catch(error => {
        showMessage('保存失败: ' + error.message, false);
    });
}

// 显示提示消息
function showMessage(text, isSuccess) {
    const msgEl = document.getElementById('saveMessage');
    msgEl.textContent = text;
    msgEl.className = 'save-message ' + (isSuccess ? 'success' : 'error');
    msgEl.style.display = 'block';
    
    setTimeout(() => {
        msgEl.style.display = 'none';
    }, 3000);
}

// 添加角色
function addRole() {
    const name = document.getElementById('newRoleName').value.trim();
    const icon = document.getElementById('newRoleIcon').value.trim();
    const description = document.getElementById('newRoleDesc').value.trim();
    const systemPrompt = document.getElementById('newRolePrompt').value.trim();
    
    if (!name) {
        alert('请输入角色名称');
        return;
    }
    if (!systemPrompt) {
        alert('请输入系统提示词');
        return;
    }
    
    const formData = new URLSearchParams();
    formData.append('name', name);
    formData.append('icon', icon || '🎭');
    formData.append('description', description);
    formData.append('systemPrompt', systemPrompt);
    
    fetch('/api/roles', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: formData.toString()
    })
    .then(response => response.json())
    .then(data => {
        if (data.success) {
            showMessage('角色添加成功！', true);
            // 清空表单
            document.getElementById('newRoleName').value = '';
            document.getElementById('newRoleIcon').value = '🎭';
            document.getElementById('newRoleDesc').value = '';
            document.getElementById('newRolePrompt').value = '';
            // 刷新页面
            setTimeout(() => location.reload(), 1000);
        } else {
            showMessage('添加失败: ' + data.message, false);
        }
    })
    .catch(error => {
        showMessage('添加失败: ' + error.message, false);
    });
}

// 删除角色
function deleteRole(roleId) {
    if (!confirm('确定要删除这个角色吗？')) {
        return;
    }
    
    fetch('/api/roles/' + roleId, {
        method: 'DELETE'
    })
    .then(response => response.json())
    .then(data => {
        if (data.success) {
            showMessage('角色已删除', true);
            setTimeout(() => location.reload(), 1000);
        } else {
            showMessage('删除失败: ' + data.message, false);
        }
    })
    .catch(error => {
        showMessage('删除失败: ' + error.message, false);
    });
}
