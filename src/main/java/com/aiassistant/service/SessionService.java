package com.aiassistant.service;

import com.aiassistant.model.ChatMessage;
import com.aiassistant.model.ChatSession;
import com.aiassistant.repository.SessionRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.format.DateTimeFormatter;
import java.util.List;
import java.util.Optional;

/**
 * 会话管理业务服务
 * 
 * @author AI Assistant
 * @version 1.0.0
 */
@Service
public class SessionService {

    private static final Logger logger = LoggerFactory.getLogger(SessionService.class);
    private static final DateTimeFormatter DATE_FORMATTER = DateTimeFormatter.ofPattern("yyyy-MM-dd HH:mm:ss");

    @Autowired
    private SessionRepository sessionRepository;

    /**
     * 获取所有会话列表
     */
    public List<ChatSession> listSessions() {
        return sessionRepository.findAll();
    }

    /**
     * 根据 ID 获取会话
     */
    public Optional<ChatSession> getSession(String sessionId) {
        return sessionRepository.findById(sessionId);
    }

    /**
     * 创建新会话
     */
    public ChatSession createSession(String title, String roleId) {
        ChatSession session = new ChatSession();
        session.setTitle(title != null && !title.isEmpty() ? title : "新对话");
        session.setRoleId(roleId != null ? roleId : "general");
        session.setCreatedAt(java.time.LocalDateTime.now());
        session.setUpdatedAt(java.time.LocalDateTime.now());
        ChatSession saved = sessionRepository.save(session);
        logger.info("创建新会话: id={}, title={}", saved.getId(), saved.getTitle());
        return saved;
    }

    /**
     * 删除会话
     */
    public void deleteSession(String sessionId) {
        sessionRepository.deleteById(sessionId);
        logger.info("删除会话: {}", sessionId);
    }

    /**
     * 清空所有会话
     */
    public void clearAllSessions() {
        sessionRepository.deleteAll();
        logger.info("清空所有会话");
    }

    /**
     * 导出会话为文本格式
     */
    public String exportSession(String sessionId) {
        Optional<ChatSession> sessionOpt = sessionRepository.findById(sessionId);
        if (!sessionOpt.isPresent()) {
            throw new IllegalArgumentException("会话不存在: " + sessionId);
        }

        ChatSession session = sessionOpt.get();
        StringBuilder sb = new StringBuilder();

        // 标题
        sb.append("═══════════════════════════════════════\n");
        sb.append("  对话导出\n");
        sb.append("═══════════════════════════════════════\n\n");
        sb.append("会话标题: ").append(session.getTitle()).append("\n");
        sb.append("创建时间: ").append(session.getCreatedAt().format(DATE_FORMATTER)).append("\n");
        sb.append("更新时间: ").append(session.getUpdatedAt().format(DATE_FORMATTER)).append("\n");
        sb.append("消息数量: ").append(session.getMessageCount()).append("\n");
        sb.append("\n───────────────────────────────────────\n\n");

        // 消息内容
        int index = 1;
        for (ChatMessage msg : session.getMessages()) {
            String roleName = "user".equals(msg.getRole()) ? "👤 用户" :
                              "assistant".equals(msg.getRole()) ? "🤖 AI助手" :
                              "system".equals(msg.getRole()) ? "⚙️ 系统" : msg.getRole();
            
            sb.append("[").append(index++).append("] ").append(roleName);
            if (msg.getTimestamp() != null) {
                sb.append("  (").append(msg.getTimestamp().format(DATE_FORMATTER)).append(")");
            }
            sb.append("\n\n");
            sb.append(msg.getContent()).append("\n\n");
        }

        sb.append("───────────────────────────────────────\n");
        sb.append("  导出时间: ").append(java.time.LocalDateTime.now().format(DATE_FORMATTER)).append("\n");
        sb.append("  AI 智能问答助手\n");
        sb.append("═══════════════════════════════════════\n");

        return sb.toString();
    }

    /**
     * 获取或创建默认会话
     * 如果没有任何会话，创建一个新的
     */
    public ChatSession getOrCreateDefaultSession() {
        List<ChatSession> sessions = sessionRepository.findAll();
        if (sessions.isEmpty()) {
            return createSession("新对话", "general");
        }
        return sessions.get(0); // 返回最新的一个
    }
}
