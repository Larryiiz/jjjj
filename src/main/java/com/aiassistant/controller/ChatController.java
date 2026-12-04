package com.aiassistant.controller;

import com.aiassistant.model.ChatMessage;
import com.aiassistant.model.dto.ApiResponse;
import com.aiassistant.model.dto.ChatRequest;
import com.aiassistant.model.dto.ChatResponse;
import com.aiassistant.service.ChatService;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

/**
 * 对话 API 控制器
 * 
 * @author AI Assistant
 * @version 1.0.0
 */
@RestController
@RequestMapping("/api/chat")
public class ChatController {

    private static final Logger logger = LoggerFactory.getLogger(ChatController.class);

    @Autowired
    private ChatService chatService;

    /**
     * 发送消息
     */
    @PostMapping("/send")
    public ApiResponse<ChatResponse> sendMessage(@RequestBody ChatRequest request) {
        try {
            logger.info("收到对话请求 - sessionId: {}, roleId: {}, message: {} chars",
                    request.getSessionId(), request.getRoleId(),
                    request.getMessage() != null ? request.getMessage().length() : 0);

            ChatMessage aiMessage = chatService.sendMessage(
                    request.getSessionId(),
                    request.getMessage(),
                    request.getRoleId()
            );

            ChatResponse response = ChatResponse.success(
                    // 需要从 chatService 获取 sessionId，这里简化处理
                    request.getSessionId() != null ? request.getSessionId() : "",
                    aiMessage.getContent(),
                    chatService.getCurrentAIServiceName()
            );
            response.setTimestamp(aiMessage.getTimestamp());

            return ApiResponse.ok(response);
        } catch (IllegalArgumentException e) {
            logger.warn("请求参数错误: {}", e.getMessage());
            return ApiResponse.error(400, e.getMessage());
        } catch (Exception e) {
            logger.error("对话失败", e);
            return ApiResponse.error(500, "对话失败: " + e.getMessage());
        }
    }

    /**
     * 获取当前 AI 服务状态
     */
    @GetMapping("/status")
    public ApiResponse<String> getStatus() {
        return ApiResponse.ok(chatService.getCurrentAIServiceName());
    }
}
