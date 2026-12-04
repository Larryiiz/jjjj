package com.aiassistant.controller;

import com.aiassistant.model.ChatSession;
import com.aiassistant.model.dto.ApiResponse;
import com.aiassistant.service.SessionService;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.nio.charset.StandardCharsets;
import java.util.List;

/**
 * 会话 API 控制器
 * 
 * @author AI Assistant
 * @version 1.0.0
 */
@RestController
@RequestMapping("/api/sessions")
public class SessionController {

    private static final Logger logger = LoggerFactory.getLogger(SessionController.class);

    @Autowired
    private SessionService sessionService;

    /**
     * 获取会话列表
     */
    @GetMapping
    public ApiResponse<List<ChatSession>> listSessions() {
        List<ChatSession> sessions = sessionService.listSessions();
        return ApiResponse.ok(sessions);
    }

    /**
     * 获取会话详情
     */
    @GetMapping("/{id}")
    public ApiResponse<ChatSession> getSession(@PathVariable String id) {
        return sessionService.getSession(id)
                .map(ApiResponse::ok)
                .orElse(ApiResponse.error(404, "会话不存在"));
    }

    /**
     * 创建新会话
     */
    @PostMapping
    public ApiResponse<ChatSession> createSession(
            @RequestParam(required = false) String title,
            @RequestParam(required = false) String roleId) {
        ChatSession session = sessionService.createSession(title, roleId);
        return ApiResponse.ok(session);
    }

    /**
     * 删除会话
     */
    @DeleteMapping("/{id}")
    public ApiResponse<Void> deleteSession(@PathVariable String id) {
        try {
            sessionService.deleteSession(id);
            return ApiResponse.ok();
        } catch (Exception e) {
            logger.error("删除会话失败", e);
            return ApiResponse.error("删除失败: " + e.getMessage());
        }
    }

    /**
     * 清空所有会话
     */
    @DeleteMapping
    public ApiResponse<Void> clearAllSessions() {
        try {
            sessionService.clearAllSessions();
            return ApiResponse.ok();
        } catch (Exception e) {
            logger.error("清空会话失败", e);
            return ApiResponse.error("清空失败: " + e.getMessage());
        }
    }

    /**
     * 导出会话
     */
    @GetMapping("/{id}/export")
    public ResponseEntity<byte[]> exportSession(@PathVariable String id) {
        try {
            String content = sessionService.exportSession(id);
            String filename = "对话导出_" + id + ".txt";
            
            byte[] bytes = content.getBytes(StandardCharsets.UTF_8);
            
            HttpHeaders headers = new HttpHeaders();
            headers.setContentType(MediaType.TEXT_PLAIN);
            headers.setContentDispositionFormData("attachment", 
                    new String(filename.getBytes(StandardCharsets.UTF_8), StandardCharsets.ISO_8859_1));
            
            return ResponseEntity.ok()
                    .headers(headers)
                    .body(bytes);
        } catch (Exception e) {
            logger.error("导出会话失败", e);
            return ResponseEntity.badRequest().build();
        }
    }
}
