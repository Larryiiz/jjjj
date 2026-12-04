package com.aiassistant.model.dto;

import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;

import java.time.LocalDateTime;

/**
 * 对话响应 DTO
 * 
 * @author AI Assistant
 * @version 1.0.0
 */
@Data
@NoArgsConstructor
@AllArgsConstructor
public class ChatResponse {

    /**
     * 是否成功
     */
    private boolean success;

    /**
     * 会话ID
     */
    private String sessionId;

    /**
     * AI 回复内容
     */
    private String content;

    /**
     * 消息角色
     */
    private String role;

    /**
     * 时间戳
     */
    private LocalDateTime timestamp;

    /**
     * 错误信息（失败时）
     */
    private String errorMessage;

    /**
     * 当前使用的 AI 服务
     */
    private String aiService;

    /**
     * 成功响应
     */
    public static ChatResponse success(String sessionId, String content, String aiService) {
        ChatResponse resp = new ChatResponse();
        resp.setSuccess(true);
        resp.setSessionId(sessionId);
        resp.setContent(content);
        resp.setRole("assistant");
        resp.setTimestamp(LocalDateTime.now());
        resp.setAiService(aiService);
        return resp;
    }

    /**
     * 失败响应
     */
    public static ChatResponse fail(String errorMessage) {
        ChatResponse resp = new ChatResponse();
        resp.setSuccess(false);
        resp.setErrorMessage(errorMessage);
        return resp;
    }
}
