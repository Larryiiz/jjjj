package com.aiassistant.util;

import javax.crypto.Cipher;
import javax.crypto.spec.IvParameterSpec;
import javax.crypto.spec.SecretKeySpec;
import java.nio.charset.StandardCharsets;
import java.security.MessageDigest;
import java.util.Base64;

/**
 * 加密工具类
 * 用于加密存储 API Key 等敏感信息
 * 
 * @author AI Assistant
 * @version 1.0.0
 */
public class EncryptUtil {

    private static final String ALGORITHM = "AES/CBC/PKCS5Padding";
    private static final String KEY_ALGORITHM = "AES";
    private static final String IV = "ai_assistant_iv!"; // 16字节IV

    /**
     * 生成密钥（基于设备信息）
     * 同一设备生成相同密钥，确保可解密
     */
    private static SecretKeySpec generateKey() {
        try {
            // 使用主机名 + 用户名作为密钥来源
            String hostname = java.net.InetAddress.getLocalHost().getHostName();
            String username = System.getProperty("user.name");
            String seed = "ai_assistant_" + hostname + "_" + username + "_secret";
            
            MessageDigest sha = MessageDigest.getInstance("SHA-256");
            byte[] keyBytes = sha.digest(seed.getBytes(StandardCharsets.UTF_8));
            // 取前16字节作为AES-128密钥
            byte[] key16 = new byte[16];
            System.arraycopy(keyBytes, 0, key16, 0, 16);
            
            return new SecretKeySpec(key16, KEY_ALGORITHM);
        } catch (Exception e) {
            // 如果获取失败，使用固定密钥作为降级
            byte[] fallbackKey = "ai_assistant_2026!".getBytes(StandardCharsets.UTF_8);
            return new SecretKeySpec(fallbackKey, KEY_ALGORITHM);
        }
    }

    /**
     * 加密字符串
     * 
     * @param plainText 明文
     * @return Base64编码的密文
     */
    public static String encrypt(String plainText) {
        if (plainText == null || plainText.isEmpty()) {
            return plainText;
        }
        try {
            SecretKeySpec key = generateKey();
            IvParameterSpec iv = new IvParameterSpec(IV.getBytes(StandardCharsets.UTF_8));
            
            Cipher cipher = Cipher.getInstance(ALGORITHM);
            cipher.init(Cipher.ENCRYPT_MODE, key, iv);
            
            byte[] encrypted = cipher.doFinal(plainText.getBytes(StandardCharsets.UTF_8));
            return Base64.getEncoder().encodeToString(encrypted);
        } catch (Exception e) {
            throw new RuntimeException("加密失败", e);
        }
    }

    /**
     * 解密字符串
     * 
     * @param cipherText Base64编码的密文
     * @return 明文
     */
    public static String decrypt(String cipherText) {
        if (cipherText == null || cipherText.isEmpty()) {
            return cipherText;
        }
        try {
            SecretKeySpec key = generateKey();
            IvParameterSpec iv = new IvParameterSpec(IV.getBytes(StandardCharsets.UTF_8));
            
            Cipher cipher = Cipher.getInstance(ALGORITHM);
            cipher.init(Cipher.DECRYPT_MODE, key, iv);
            
            byte[] decoded = Base64.getDecoder().decode(cipherText);
            byte[] decrypted = cipher.doFinal(decoded);
            return new String(decrypted, StandardCharsets.UTF_8);
        } catch (Exception e) {
            // 解密失败可能是因为配置从别处复制的，返回空
            return "";
        }
    }

    /**
     * 检查字符串是否是加密格式（简单判断）
     */
    public static boolean isEncrypted(String text) {
        if (text == null || text.isEmpty()) {
            return false;
        }
        try {
            Base64.getDecoder().decode(text);
            // 能Base64解码且解密后非空，认为是加密的
            String decrypted = decrypt(text);
            return decrypted != null && !decrypted.isEmpty();
        } catch (Exception e) {
            return false;
        }
    }
}
