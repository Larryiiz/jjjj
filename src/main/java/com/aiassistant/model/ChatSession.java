package com.aiassistant.model;

import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

/**
 * 聊天会话实体类
 * 
 * @author AI Assistant
 * @version 1.0.0
 */
@Data
@NoArgsConstructor
@AllArgsConstructor
public class ChatSession {

    /**
     * 会话ID
     */
    private String id;

    /**
     * 会话标题
     */
    private String title;

    /**
     * 当前使用的角色ID
     */
    private String roleId;

    /**
     * 创建时间
     */
    private LocalDateTime createdAt;

    /**
     * 更新时间
     */
    private LocalDateTime updatedAt;

    /**
     * 消息列表
     */
    private List<ChatMessage> messages = new ArrayList<>();

    /**
     * 添加消息
     */
    public void addMessage(ChatMessage message) {
        this.messages.add(message);
        this.updatedAt = LocalDateTime.now();
        // 首条用户消息作为标题
        if (this.title == null || this.title.equals("新对话") || this.title.equals("")) {
            if ("user".equals(message.getRole()) && message.getContent() != null) {
                String content = message.getContent().trim();
                if (content.length() > 20) {
                    this.title = content.substring(0, 20) + "...";
                } else if (content.length() > 0) {
                    this.title = content;
                }
            }
        }
    }

    /**
     * 获取消息数量
     */
    public int getMessageCount() {
        return messages.size();
    }

    /**
     * 获取格式化的更新时间（MM-dd HH:mm）
     */
    public String getUpdatedAtStr() {
        if (updatedAt == null) return "";
        return String.format("%02d-%02d %02d:%02d",
                updatedAt.getMonthValue(),
                updatedAt.getDayOfMonth(),
                updatedAt.getHour(),
                updatedAt.getMinute());
    }

    /**
     * 获取格式化的创建时间
     */
    public String getCreatedAtStr() {
        if (createdAt == null) return "";
        return String.format("%02d-%02d %02d:%02d",
                createdAt.getMonthValue(),
                createdAt.getDayOfMonth(),
                createdAt.getHour(),
                createdAt.getMinute());
    }
}
