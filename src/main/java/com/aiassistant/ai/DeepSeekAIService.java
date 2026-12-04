package com.aiassistant.ai;

import com.aiassistant.model.ChatMessage;
import okhttp3.*;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.fasterxml.jackson.databind.node.ArrayNode;
import com.fasterxml.jackson.databind.node.ObjectNode;

import java.util.List;
import java.util.concurrent.TimeUnit;

/**
 * DeepSeek AI 服务实现
 * 调用 DeepSeek API 进行对话
 * 
 * @author AI Assistant
 * @version 1.0.0
 */
@Service("deepseekAIService")
public class DeepSeekAIService implements AIService {

    private static final Logger logger = LoggerFactory.getLogger(DeepSeekAIService.class);
    private static final MediaType JSON_MEDIA = MediaType.parse("application/json; charset=utf-8");

    @Value("${app.api-timeout:60}")
    private int apiTimeout;

    private String apiKey;
    private String apiBaseUrl;
    private final ObjectMapper objectMapper = new ObjectMapper();
    private OkHttpClient httpClient;

    /**
     * 配置 API 信息
     */
    public void configure(String apiKey, String apiBaseUrl) {
        this.apiKey = apiKey;
        this.apiBaseUrl = apiBaseUrl;
        // 每次配置时重新创建客户端
        this.httpClient = new OkHttpClient.Builder()
                .connectTimeout(apiTimeout, TimeUnit.SECONDS)
                .readTimeout(apiTimeout, TimeUnit.SECONDS)
                .writeTimeout(apiTimeout, TimeUnit.SECONDS)
                .build();
        logger.info("DeepSeek AI 服务已配置: baseUrl={}", apiBaseUrl);
    }

    @Override
    public String chat(List<ChatMessage> messages, String model, double temperature, int maxTokens) throws Exception {
        if (!isAvailable()) {
            throw new IllegalStateException("DeepSeek API 未配置或不可用");
        }

        String url = apiBaseUrl + "/chat/completions";
        logger.debug("调用 DeepSeek API: {}, 消息数: {}", url, messages.size());

        // 构建请求体
        ObjectNode requestBody = objectMapper.createObjectNode();
        requestBody.put("model", model);
        requestBody.put("temperature", temperature);
        requestBody.put("max_tokens", maxTokens);
        requestBody.put("stream", false);

        ArrayNode messagesArray = requestBody.putArray("messages");
        for (ChatMessage msg : messages) {
            ObjectNode msgNode = messagesArray.addObject();
            msgNode.put("role", msg.getRole());
            msgNode.put("content", msg.getContent());
        }

        // 发送请求
        Request request = new Request.Builder()
                .url(url)
                .addHeader("Authorization", "Bearer " + apiKey)
                .addHeader("Content-Type", "application/json")
                .post(RequestBody.create(requestBody.toString(), JSON_MEDIA))
                .build();

        try (Response response = httpClient.newCall(request).execute()) {
            if (!response.isSuccessful()) {
                String errorBody = response.body() != null ? response.body().string() : "无响应体";
                logger.error("DeepSeek API 调用失败: code={}, body={}", response.code(), errorBody);
                throw new RuntimeException("API 调用失败，状态码: " + response.code() + "，错误: " + parseError(errorBody));
            }

            String responseBody = response.body() != null ? response.body().string() : "";
            logger.debug("DeepSeek API 响应: {}", responseBody.length() > 200 ? 
                    responseBody.substring(0, 200) + "..." : responseBody);

            // 解析响应
            JsonNode jsonNode = objectMapper.readTree(responseBody);
            JsonNode choices = jsonNode.get("choices");
            if (choices != null && choices.isArray() && choices.size() > 0) {
                JsonNode firstChoice = choices.get(0);
                JsonNode message = firstChoice.get("message");
                if (message != null && message.has("content")) {
                    return message.get("content").asText();
                }
            }
            
            throw new RuntimeException("API 响应格式异常，无法解析回复内容");
        }
    }

    @Override
    public boolean isAvailable() {
        return apiKey != null && !apiKey.isEmpty() && apiBaseUrl != null && !apiBaseUrl.isEmpty();
    }

    @Override
    public String getName() {
        return "deepseek";
    }

    @Override
    public String getDisplayName() {
        return "DeepSeek AI";
    }

    /**
     * 解析错误信息
     */
    private String parseError(String errorBody) {
        try {
            JsonNode jsonNode = objectMapper.readTree(errorBody);
            if (jsonNode.has("error")) {
                JsonNode error = jsonNode.get("error");
                if (error.has("message")) {
                    return error.get("message").asText();
                }
            }
            return errorBody;
        } catch (Exception e) {
            return errorBody;
        }
    }
}
