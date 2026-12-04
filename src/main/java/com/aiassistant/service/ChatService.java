package com.aiassistant.service;

import com.aiassistant.ai.AIService;
import com.aiassistant.ai.DeepSeekAIService;
import com.aiassistant.ai.MockAIService;
import com.aiassistant.model.AppConfig;
import com.aiassistant.model.ChatMessage;
import com.aiassistant.model.ChatRole;
import com.aiassistant.model.ChatSession;
import com.aiassistant.repository.ConfigRepository;
import com.aiassistant.repository.SessionRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Qualifier;
import org.springframework.stereotype.Service;

import javax.annotation.PostConstruct;
import java.util.ArrayList;
import java.util.List;

/**
 * 对话业务服务
 * 
 * @author AI Assistant
 * @version 1.0.0
 */
@Service
public class ChatService {

    private static final Logger logger = LoggerFactory.getLogger(ChatService.class);

    @Autowired
    @Qualifier("deepseekAIService")
    private DeepSeekAIService deepSeekAIService;

    @Autowired
    @Qualifier("mockAIService")
    private MockAIService mockAIService;

    @Autowired
    private SessionRepository sessionRepository;

    @Autowired
    private ConfigRepository configRepository;

    @Autowired
    private RoleService roleService;

    private AppConfig appConfig;

    @PostConstruct
    public void init() {
        reloadConfig();
    }

    /**
     * 重新加载配置
     */
    public void reloadConfig() {
        this.appConfig = configRepository.load();
        // 配置 DeepSeek 服务
        if (appConfig.getApiKey() != null && !appConfig.getApiKey().isEmpty()) {
            deepSeekAIService.configure(appConfig.getApiKey(), appConfig.getApiBaseUrl());
        }
        logger.info("对话服务配置已刷新，AI 服务类型: {}", appConfig.getAiServiceType());
    }

    /**
     * 发送消息并获取 AI 回复
     * 
     * @param sessionId 会话ID（null表示新会话）
     * @param content 用户消息内容
     * @param roleId 角色ID
     * @return AI 回复的消息
     */
    public ChatMessage sendMessage(String sessionId, String content, String roleId) {
        // 参数校验
        if (content == null || content.trim().isEmpty()) {
            throw new IllegalArgumentException("消息内容不能为空");
        }
        if (content.length() > 4000) {
            throw new IllegalArgumentException("消息内容过长，不能超过 4000 字");
        }

        // 获取或创建会话
        ChatSession session;
        if (sessionId == null || sessionId.isEmpty()) {
            session = createNewSession(roleId);
        } else {
            session = sessionRepository.findById(sessionId)
                    .orElseGet(() -> createNewSession(roleId));
        }

        // 添加用户消息
        ChatMessage userMsg = ChatMessage.userMessage(content);
        session.addMessage(userMsg);

        try {
            // 构建上下文消息
            List<ChatMessage> contextMessages = buildContextMessages(session);

            // 获取当前 AI 服务
            AIService aiService = getCurrentAIService();

            // 调用 AI 服务
            String aiReply = aiService.chat(
                    contextMessages,
                    appConfig.getModel(),
                    appConfig.getTemperature(),
                    appConfig.getMaxTokens()
            );

            // 添加 AI 回复
            ChatMessage aiMsg = ChatMessage.assistantMessage(aiReply);
            session.addMessage(aiMsg);

            // 保存会话
            sessionRepository.save(session);

            logger.info("对话成功 - sessionId: {}, service: {}, userMsg: {} chars, aiReply: {} chars",
                    session.getId(), aiService.getName(), content.length(), aiReply.length());

            return aiMsg;
        } catch (Exception e) {
            logger.error("对话失败", e);
            // 保存用户消息（即使失败）
            sessionRepository.save(session);
            throw new RuntimeException("AI 回复失败: " + e.getMessage(), e);
        }
    }

    /**
     * 构建上下文消息列表
     * 包含：系统提示词 + 最近 N 轮对话
     */
    public List<ChatMessage> buildContextMessages(ChatSession session) {
        List<ChatMessage> result = new ArrayList<>();

        // 1. 添加系统提示词（角色设定）
        ChatRole role = roleService.getRoleById(session.getRoleId());
        if (role != null && role.getSystemPrompt() != null && !role.getSystemPrompt().isEmpty()) {
            result.add(ChatMessage.systemMessage(role.getSystemPrompt()));
        }

        // 2. 添加历史消息（只保留最近 N 轮）
        List<ChatMessage> allMessages = session.getMessages();
        int maxRounds = appConfig.getMaxContextRounds();
        int maxMessages = maxRounds * 2; // 每轮包含 user + assistant 两条

        if (allMessages.size() > maxMessages) {
            // 取最后 maxMessages 条
            result.addAll(allMessages.subList(allMessages.size() - maxMessages, allMessages.size()));
        } else {
            result.addAll(allMessages);
        }

        return result;
    }

    /**
     * 获取当前使用的 AI 服务
     */
    public AIService getCurrentAIService() {
        String serviceType = appConfig.getAiServiceType();

        if ("mock".equalsIgnoreCase(serviceType)) {
            return mockAIService;
        } else if ("deepseek".equalsIgnoreCase(serviceType)) {
            if (deepSeekAIService.isAvailable()) {
                return deepSeekAIService;
            }
            logger.warn("DeepSeek 服务不可用，降级到 Mock 模式");
            return mockAIService;
        } else {
            // auto 模式：优先使用 DeepSeek，不可用时用 Mock
            if (deepSeekAIService.isAvailable()) {
                return deepSeekAIService;
            }
            return mockAIService;
        }
    }

    /**
     * 获取当前 AI 服务名称
     */
    public String getCurrentAIServiceName() {
        return getCurrentAIService().getName();
    }

    /**
     * 创建新会话
     */
    private ChatSession createNewSession(String roleId) {
        ChatSession session = new ChatSession();
        session.setTitle("新对话");
        session.setRoleId(roleId != null ? roleId : "general");
        session.setCreatedAt(java.time.LocalDateTime.now());
        session.setUpdatedAt(java.time.LocalDateTime.now());
        return sessionRepository.save(session);
    }
}
