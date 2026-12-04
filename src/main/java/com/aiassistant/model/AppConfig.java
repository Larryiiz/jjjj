package com.aiassistant.model;

import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;

import java.util.ArrayList;
import java.util.List;

/**
 * 应用配置实体类
 * 
 * @author AI Assistant
 * @version 1.0.0
 */
@Data
@NoArgsConstructor
@AllArgsConstructor
public class AppConfig {

    /**
     * API Key（加密存储）
     */
    private String apiKey;

    /**
     * API Base URL
     */
    private String apiBaseUrl = "https://api.deepseek.com/v1";

    /**
     * 模型名称
     */
    private String model = "deepseek-chat";

    /**
     * 温度参数 (0.0 - 2.0)
     */
    private double temperature = 0.7;

    /**
     * 最大输出 token 数
     */
    private int maxTokens = 2048;

    /**
     * 最大上下文轮数
     */
    private int maxContextRounds = 10;

    /**
     * 当前 AI 服务类型 (auto/deepseek/mock)
     */
    private String aiServiceType = "auto";

    /**
     * 自定义角色列表
     */
    private List<ChatRole> customRoles = new ArrayList<>();
}
