package com.aiassistant.service;

import com.aiassistant.model.AppConfig;
import com.aiassistant.repository.ConfigRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

/**
 * 配置管理业务服务
 * 
 * @author AI Assistant
 * @version 1.0.0
 */
@Service
public class ConfigService {

    private static final Logger logger = LoggerFactory.getLogger(ConfigService.class);

    @Autowired
    private ConfigRepository configRepository;

    @Autowired
    private ChatService chatService;

    /**
     * 获取配置（脱敏，不返回 API Key 明文）
     */
    public AppConfig getConfig() {
        AppConfig config = configRepository.load();
        // 脱敏：API Key 只显示前 4 位和后 4 位，中间用 * 代替
        if (config.getApiKey() != null && !config.getApiKey().isEmpty()) {
            String key = config.getApiKey();
            if (key.length() > 8) {
                config.setApiKey(key.substring(0, 4) + "****" + key.substring(key.length() - 4));
            } else {
                config.setApiKey("****");
            }
        }
        return config;
    }

    /**
     * 获取原始配置（内部使用，含明文 API Key）
     */
    public AppConfig getRawConfig() {
        return configRepository.load();
    }

    /**
     * 保存配置
     */
    public void saveConfig(AppConfig config) {
        // 处理 API Key：如果是脱敏格式（包含 ****），则保留原值
        AppConfig currentConfig = configRepository.load();
        
        if (config.getApiKey() != null && config.getApiKey().contains("****")) {
            // 脱敏格式，说明用户没有修改 API Key，保留原值
            config.setApiKey(currentConfig.getApiKey());
        }
        // 如果是空的或新值，直接使用（会在 repository 层加密）

        // 参数校验
        if (config.getTemperature() < 0.0) {
            config.setTemperature(0.0);
        }
        if (config.getTemperature() > 2.0) {
            config.setTemperature(2.0);
        }
        if (config.getMaxTokens() < 1) {
            config.setMaxTokens(1);
        }
        if (config.getMaxTokens() > 8192) {
            config.setMaxTokens(8192);
        }
        if (config.getMaxContextRounds() < 1) {
            config.setMaxContextRounds(1);
        }
        if (config.getMaxContextRounds() > 50) {
            config.setMaxContextRounds(50);
        }

        configRepository.save(config);
        logger.info("配置已保存");

        // 刷新对话服务配置
        chatService.reloadConfig();
    }

    /**
     * 检查是否已配置 API Key
     */
    public boolean hasApiKey() {
        AppConfig config = configRepository.load();
        return config.getApiKey() != null && !config.getApiKey().isEmpty();
    }

    /**
     * 获取当前 AI 服务类型显示名称
     */
    public String getCurrentAIServiceDisplayName() {
        AppConfig config = configRepository.load();
        String type = config.getAiServiceType();
        
        if ("auto".equalsIgnoreCase(type)) {
            if (config.getApiKey() != null && !config.getApiKey().isEmpty()) {
                return "DeepSeek AI（自动）";
            } else {
                return "Mock 模拟模式（自动降级）";
            }
        } else if ("deepseek".equalsIgnoreCase(type)) {
            return "DeepSeek AI";
        } else if ("mock".equalsIgnoreCase(type)) {
            return "Mock 模拟模式";
        }
        return type;
    }
}
