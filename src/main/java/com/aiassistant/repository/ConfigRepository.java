package com.aiassistant.repository;

import com.aiassistant.model.AppConfig;
import com.aiassistant.util.EncryptUtil;
import com.aiassistant.util.JsonUtil;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Repository;

import javax.annotation.PostConstruct;
import java.io.File;

/**
 * 配置数据访问层
 * 基于 JSON 文件的持久化实现
 * 
 * @author AI Assistant
 * @version 1.0.0
 */
@Repository
public class ConfigRepository {

    private static final Logger logger = LoggerFactory.getLogger(ConfigRepository.class);

    @Value("${app.data-dir:${user.home}/.ai-assistant}")
    private String dataDir;

    @Value("${app.default-ai-service:auto}")
    private String defaultAiService;

    @Value("${app.default-model:deepseek-chat}")
    private String defaultModel;

    @Value("${app.default-temperature:0.7}")
    private double defaultTemperature;

    @Value("${app.default-max-tokens:2048}")
    private int defaultMaxTokens;

    @Value("${app.default-max-context-rounds:10}")
    private int defaultMaxContextRounds;

    private File configFile;

    /**
     * 初始化数据文件路径
     */
    @PostConstruct
    public void init() {
        File dir = new File(dataDir);
        if (!dir.exists()) {
            dir.mkdirs();
            logger.info("创建数据目录: {}", dir.getAbsolutePath());
        }
        configFile = new File(dir, "config.json");
        logger.info("配置数据文件: {}", configFile.getAbsolutePath());
    }

    /**
     * 加载配置
     */
    public AppConfig load() {
        if (!configFile.exists()) {
            // 首次使用，返回默认配置
            AppConfig defaultConfig = createDefaultConfig();
            save(defaultConfig);
            return defaultConfig;
        }
        try {
            AppConfig config = JsonUtil.fromFile(configFile, AppConfig.class);
            // 解密 API Key（如果是加密的）
            if (config.getApiKey() != null && !config.getApiKey().isEmpty()) {
                if (EncryptUtil.isEncrypted(config.getApiKey())) {
                    // 已经是加密的，解密后使用（内存中是明文）
                    config.setApiKey(EncryptUtil.decrypt(config.getApiKey()));
                }
                // 如果是明文，会在保存时加密
            }
            return config;
        } catch (Exception e) {
            logger.error("加载配置失败，使用默认配置", e);
            return createDefaultConfig();
        }
    }

    /**
     * 保存配置
     */
    public void save(AppConfig config) {
        try {
            // 保存时加密 API Key
            AppConfig configToSave = new AppConfig();
            configToSave.setApiBaseUrl(config.getApiBaseUrl());
            configToSave.setModel(config.getModel());
            configToSave.setTemperature(config.getTemperature());
            configToSave.setMaxTokens(config.getMaxTokens());
            configToSave.setMaxContextRounds(config.getMaxContextRounds());
            configToSave.setAiServiceType(config.getAiServiceType());
            configToSave.setCustomRoles(config.getCustomRoles());
            
            // 加密存储 API Key
            if (config.getApiKey() != null && !config.getApiKey().isEmpty()) {
                if (!EncryptUtil.isEncrypted(config.getApiKey())) {
                    configToSave.setApiKey(EncryptUtil.encrypt(config.getApiKey()));
                } else {
                    configToSave.setApiKey(config.getApiKey());
                }
            } else {
                configToSave.setApiKey("");
            }
            
            JsonUtil.toFile(configToSave, configFile);
            logger.info("配置已保存");
        } catch (Exception e) {
            logger.error("保存配置失败", e);
            throw new RuntimeException("保存配置失败", e);
        }
    }

    /**
     * 创建默认配置
     */
    private AppConfig createDefaultConfig() {
        AppConfig config = new AppConfig();
        config.setApiKey("");
        config.setApiBaseUrl("https://api.deepseek.com/v1");
        config.setModel(defaultModel);
        config.setTemperature(defaultTemperature);
        config.setMaxTokens(defaultMaxTokens);
        config.setMaxContextRounds(defaultMaxContextRounds);
        config.setAiServiceType(defaultAiService);
        return config;
    }
}
