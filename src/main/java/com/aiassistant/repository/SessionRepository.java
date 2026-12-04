package com.aiassistant.repository;

import com.aiassistant.model.ChatSession;
import com.aiassistant.util.JsonUtil;
import com.fasterxml.jackson.core.type.TypeReference;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Repository;

import javax.annotation.PostConstruct;
import java.io.File;
import java.util.ArrayList;
import java.util.Comparator;
import java.util.List;
import java.util.Optional;
import java.util.UUID;

/**
 * 会话数据访问层
 * 基于 JSON 文件的持久化实现
 * 
 * @author AI Assistant
 * @version 1.0.0
 */
@Repository
public class SessionRepository {

    private static final Logger logger = LoggerFactory.getLogger(SessionRepository.class);

    @Value("${app.data-dir:${user.home}/.ai-assistant}")
    private String dataDir;

    private File sessionsFile;

    /**
     * 初始化数据文件路径
     */
    @PostConstruct
    public void init() {
        File dir = new File(dataDir);
        if (!dir.exists()) {
            dir.mkdirs();
            logger.info("创建数据目录: {}", dir.getAbsolutePath());
        }
        sessionsFile = new File(dir, "sessions.json");
        logger.info("会话数据文件: {}", sessionsFile.getAbsolutePath());
    }

    /**
     * 加载所有会话
     */
    public List<ChatSession> findAll() {
        if (!sessionsFile.exists()) {
            return new ArrayList<>();
        }
        try {
            List<ChatSession> sessions = JsonUtil.fromFile(sessionsFile, 
                new TypeReference<List<ChatSession>>() {});
            // 按更新时间倒序排列
            sessions.sort(Comparator.comparing(ChatSession::getUpdatedAt).reversed());
            return sessions;
        } catch (Exception e) {
            logger.error("加载会话数据失败", e);
            return new ArrayList<>();
        }
    }

    /**
     * 根据ID查找会话
     */
    public Optional<ChatSession> findById(String id) {
        return findAll().stream()
                .filter(s -> s.getId().equals(id))
                .findFirst();
    }

    /**
     * 保存会话（新增或更新）
     */
    public ChatSession save(ChatSession session) {
        List<ChatSession> sessions = findAll();
        
        // 检查是否已存在
        Optional<ChatSession> existing = sessions.stream()
                .filter(s -> s.getId().equals(session.getId()))
                .findFirst();
        
        if (existing.isPresent()) {
            // 更新
            int index = sessions.indexOf(existing.get());
            sessions.set(index, session);
            logger.debug("更新会话: {}", session.getId());
        } else {
            // 新增
            if (session.getId() == null || session.getId().isEmpty()) {
                session.setId(generateId());
            }
            sessions.add(0, session); // 新的放前面
            logger.debug("新增会话: {}", session.getId());
        }
        
        // 写入文件
        saveToFile(sessions);
        return session;
    }

    /**
     * 删除会话
     */
    public void deleteById(String id) {
        List<ChatSession> sessions = findAll();
        sessions.removeIf(s -> s.getId().equals(id));
        saveToFile(sessions);
        logger.info("删除会话: {}", id);
    }

    /**
     * 清空所有会话
     */
    public void deleteAll() {
        saveToFile(new ArrayList<>());
        logger.info("清空所有会话");
    }

    /**
     * 保存到文件
     */
    private void saveToFile(List<ChatSession> sessions) {
        try {
            JsonUtil.toFile(sessions, sessionsFile);
        } catch (Exception e) {
            logger.error("保存会话数据失败", e);
            throw new RuntimeException("保存会话数据失败", e);
        }
    }

    /**
     * 生成会话ID
     */
    private String generateId() {
        return "sess_" + UUID.randomUUID().toString().replace("-", "").substring(0, 16);
    }
}
