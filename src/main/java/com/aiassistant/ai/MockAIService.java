package com.aiassistant.ai;

import com.aiassistant.model.ChatMessage;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;

import java.util.Arrays;
import java.util.List;
import java.util.Random;

/**
 * Mock AI 服务实现
 * 模拟 AI 对话，用于开发测试和无 API Key 时演示
 * 
 * @author AI Assistant
 * @version 1.0.0
 */
@Service("mockAIService")
public class MockAIService implements AIService {

    private static final Logger logger = LoggerFactory.getLogger(MockAIService.class);
    private static final Random random = new Random();

    // 预设的模拟回复模板
    private static final String[] GENERAL_REPLIES = {
        "这是一个很好的问题！让我来为你解答...\n\n（这是 Mock 模式的模拟回复，配置 API Key 后可获得真实的 AI 回答）",
        "你好！我是 AI 助手（Mock 模式）。我收到了你的消息：\"%s\"\n\n这是一个演示版本，配置真实的 API Key 后就能使用完整的 AI 功能了。",
        "收到你的消息了！在 Mock 模式下，我会返回模拟回复。\n\n你可以在设置中配置 DeepSeek API Key，开启真正的 AI 对话体验。",
        "好的，我理解你的意思。当前是 Mock 演示模式，所以我只能给出模拟回答。\n\n配置 API Key 的步骤：点击右上角设置 → 输入你的 DeepSeek API Key → 保存即可。",
        "这是一个有趣的话题！（Mock 模式提示：这是模拟回复）\n\n要获得真实的 AI 回答，请在设置中配置你的 API Key。"
    };

    private static final String[] CODING_REPLIES = {
        "好的，关于编程问题，我来给你一个示例（Mock 模式）：\n\n```java\npublic class Hello {\n    public static void main(String[] args) {\n        System.out.println(\"Hello, AI!\");\n    }\n}\n```\n\n配置 API Key 后可获得真实代码解答。",
        "这是一个经典的编程问题。在 Mock 模式下，我给你一些思路：\n1. 首先分析需求\n2. 设计数据结构\n3. 实现核心逻辑\n4. 测试验证\n\n配置 API Key 获取完整解答。"
    };

    private static final String[] TRANSLATION_REPLIES = {
        "（Mock 模式）翻译结果示例：\n\n原文：%s\n译文：This is a mock translation result.\n\n配置 API Key 后可获得真实翻译。",
        "翻译助手已收到！（Mock 模式）\n原文：%s\n译文：这是模拟的翻译结果。\n\n请配置 API Key 以获得准确翻译。"
    };

    @Override
    public String chat(List<ChatMessage> messages, String model, double temperature, int maxTokens) throws Exception {
        logger.debug("Mock AI 服务被调用，消息数: {}", messages.size());

        // 模拟网络延迟
        try {
            Thread.sleep(500 + random.nextInt(1000));
        } catch (InterruptedException e) {
            Thread.currentThread().interrupt();
        }

        // 获取最后一条用户消息
        String lastUserMessage = "";
        String systemPrompt = "";
        for (ChatMessage msg : messages) {
            if ("user".equals(msg.getRole())) {
                lastUserMessage = msg.getContent();
            } else if ("system".equals(msg.getRole())) {
                systemPrompt = msg.getContent();
            }
        }

        // 根据角色选择回复
        String reply;
        if (systemPrompt.contains("代码") || systemPrompt.contains("编程") || systemPrompt.contains("coder")) {
            reply = CODING_REPLIES[random.nextInt(CODING_REPLIES.length)];
        } else if (systemPrompt.contains("翻译") || systemPrompt.contains("translator")) {
            reply = String.format(TRANSLATION_REPLIES[random.nextInt(TRANSLATION_REPLIES.length)], 
                    truncate(lastUserMessage, 30));
        } else {
            reply = String.format(GENERAL_REPLIES[random.nextInt(GENERAL_REPLIES.length)], 
                    truncate(lastUserMessage, 30));
        }

        // 如果有多轮对话，在回复中体现上下文感知
        int userMsgCount = 0;
        for (ChatMessage msg : messages) {
            if ("user".equals(msg.getRole())) {
                userMsgCount++;
            }
        }
        if (userMsgCount > 1) {
            reply += "\n\n💡 提示：当前是第 " + userMsgCount + " 轮对话（上下文已维护）";
        }

        return reply;
    }

    @Override
    public boolean isAvailable() {
        // Mock 服务始终可用
        return true;
    }

    @Override
    public String getName() {
        return "mock";
    }

    @Override
    public String getDisplayName() {
        return "Mock 模拟模式";
    }

    /**
     * 截断字符串
     */
    private String truncate(String str, int maxLen) {
        if (str == null || str.length() <= maxLen) {
            return str == null ? "" : str;
        }
        return str.substring(0, maxLen) + "...";
    }
}
