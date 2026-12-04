package com.aiassistant.model;

import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;

import java.time.LocalDateTime;

/**
 * 聊天消息实体类
 * 
 * @author AI Assistant
 * @version 1.0.0
 */
@Data
@NoArgsConstructor
@AllArgsConstructor
public class ChatMessage {

    /**
     * 消息角色: user（用户）、assistant（AI助手）、system（系统提示词）
     */
    private String role;

    /**
     * 消息内容
     */
    private String content;

    /**
     * 消息时间戳
     */
    private LocalDateTime timestamp;

    /**
     * 创建用户消息
     */
    public static ChatMessage userMessage(String content) {
        return new ChatMessage("user", content, LocalDateTime.now());
    }

    /**
     * 创建助手消息
     */
    public static ChatMessage assistantMessage(String content) {
        return new ChatMessage("assistant", content, LocalDateTime.now());
    }

    /**
     * 创建系统消息
     */
    public static ChatMessage systemMessage(String content) {
        return new ChatMessage("system", content, LocalDateTime.now());
    }

    /**
     * 获取格式化的时间戳（HH:mm:ss）
     */
    public String getTimestampStr() {
        if (timestamp == null) return "";
        return String.format("%02d:%02d:%02d",
                timestamp.getHour(),
                timestamp.getMinute(),
                timestamp.getSecond());
    }
}
