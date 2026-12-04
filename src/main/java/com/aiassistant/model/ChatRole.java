package com.aiassistant.model;

import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;

/**
 * 聊天角色实体类
 * 
 * @author AI Assistant
 * @version 1.0.0
 */
@Data
@NoArgsConstructor
@AllArgsConstructor
public class ChatRole {

    /**
     * 角色ID
     */
    private String id;

    /**
     * 角色名称
     */
    private String name;

    /**
     * 角色描述
     */
    private String description;

    /**
     * 系统提示词（System Prompt）
     */
    private String systemPrompt;

    /**
     * 是否为内置角色
     */
    private boolean builtIn;

    /**
     * 角色图标（emoji）
     */
    private String icon;
}
