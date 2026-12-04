package com.aiassistant.controller;

import com.aiassistant.model.AppConfig;
import com.aiassistant.model.dto.ApiResponse;
import com.aiassistant.service.ConfigService;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

/**
 * 配置 API 控制器
 * 
 * @author AI Assistant
 * @version 1.0.0
 */
@RestController
@RequestMapping("/api/config")
public class ConfigController {

    private static final Logger logger = LoggerFactory.getLogger(ConfigController.class);

    @Autowired
    private ConfigService configService;

    /**
     * 获取配置（脱敏）
     */
    @GetMapping
    public ApiResponse<AppConfig> getConfig() {
        return ApiResponse.ok(configService.getConfig());
    }

    /**
     * 保存配置
     */
    @PostMapping
    public ApiResponse<Void> saveConfig(@RequestBody AppConfig config) {
        try {
            configService.saveConfig(config);
            return ApiResponse.ok();
        } catch (Exception e) {
            logger.error("保存配置失败", e);
            return ApiResponse.error("保存失败: " + e.getMessage());
        }
    }

    /**
     * 检查是否已配置 API Key
     */
    @GetMapping("/has-api-key")
    public ApiResponse<Boolean> hasApiKey() {
        return ApiResponse.ok(configService.hasApiKey());
    }

    /**
     * 获取当前 AI 服务名称
     */
    @GetMapping("/ai-service")
    public ApiResponse<String> getAIService() {
        return ApiResponse.ok(configService.getCurrentAIServiceDisplayName());
    }
}
