package com.aiassistant.ai;

import com.aiassistant.model.ChatMessage;

import java.util.List;

/**
 * AI 服务接口（策略模式）
 * 定义 AI 对话服务的统一接口
 * 
 * @author AI Assistant
 * @version 1.0.0
 */
public interface AIService {

    /**
     * 发送对话请求，获取 AI 回复
     * 
     * @param messages 消息列表（包含上下文）
     * @param model 模型名称
     * @param temperature 温度参数
     * @param maxTokens 最大输出 token 数
     * @return AI 回复的内容
     * @throws Exception 调用失败时抛出异常
     */
    String chat(List<ChatMessage> messages, String model, double temperature, int maxTokens) throws Exception;

    /**
     * 检查该 AI 服务是否可用
     * 
     * @return true 表示可用
     */
    boolean isAvailable();

    /**
     * 获取服务名称
     * 
     * @return 服务名称标识
     */
    String getName();

    /**
     * 获取服务显示名称
     * 
     * @return 显示名称
     */
    String getDisplayName();
}
