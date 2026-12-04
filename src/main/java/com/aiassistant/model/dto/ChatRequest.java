package com.aiassistant.model.dto;

import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;

/**
 * 对话请求 DTO
 * 
 * @author AI Assistant
 * @version 1.0.0
 */
@Data
@NoArgsConstructor
@AllArgsConstructor
public class ChatRequest {

    /**
     * 会话ID（为空表示新会话）
     */
    private String sessionId;

    /**
     * 用户消息内容
     */
    private String message;

    /**
     * 角色ID
     */
    private String roleId;
}
