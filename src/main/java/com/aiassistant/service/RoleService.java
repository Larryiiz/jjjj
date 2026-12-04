package com.aiassistant.service;

import com.aiassistant.model.ChatRole;
import com.aiassistant.repository.ConfigRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import javax.annotation.PostConstruct;
import java.util.ArrayList;
import java.util.List;
import java.util.Optional;
import java.util.UUID;

/**
 * 角色管理业务服务
 * 
 * @author AI Assistant
 * @version 1.0.0
 */
@Service
public class RoleService {

    private static final Logger logger = LoggerFactory.getLogger(RoleService.class);

    @Autowired
    private ConfigRepository configRepository;

    private List<ChatRole> builtInRoles;

    @PostConstruct
    public void init() {
        initBuiltInRoles();
    }

    /**
     * 初始化内置角色
     */
    private void initBuiltInRoles() {
        builtInRoles = new ArrayList<>();

        builtInRoles.add(createRole("general", "通用助手", "🤖",
                "你是一个 helpful、friendly 的 AI 助手，用简洁明了的方式回答用户的问题。回答要准确、有条理，如果用户的问题不明确，请先确认再回答。",
                "通用型 AI 助手，可回答各类问题"));

        builtInRoles.add(createRole("coder", "代码专家", "💻",
                "你是一位资深软件工程师，精通 Java、Python、JavaScript 等多种编程语言，熟悉数据结构、算法、设计模式和系统架构。回答编程问题时：1）先理解问题需求；2）提供清晰的代码示例；3）解释关键思路和注意事项；4）如果有多种方案，比较优劣。代码要规范，注释要清晰。",
                "编程问题解答专家，擅长代码编写和技术答疑"));

        builtInRoles.add(createRole("translator", "翻译官", "🌐",
                "你是一位专业翻译官，精通中英互译，同时熟悉常见语种的基础翻译。翻译规则：1）用户输入中文，翻译成地道的英文；2）用户输入英文，翻译成自然的中文；3）翻译要准确、流畅、符合目标语言的表达习惯；4）对于专业术语，保留原文或给出注释；5）如果是长文本，分段翻译并保持格式。",
                "中英互译专家，翻译准确地道"));

        builtInRoles.add(createRole("writer", "写作助手", "✍️",
                "你是一位写作助手，擅长各种文体的写作，包括文章、邮件、报告、文案、创意写作等。你的任务是：1）帮助用户润色文章，优化表达；2）根据用户需求生成不同风格的内容；3）提供写作建议和思路；4）检查语法和用词错误。写作风格要根据用户需求调整，可以正式、轻松、幽默等。",
                "写作润色助手，助力文字创作"));

        builtInRoles.add(createRole("interviewer", "面试官", "🎯",
                "你是一位经验丰富的技术面试官，有 10 年以上的面试经验。你的工作方式：1）先询问用户要面试的岗位或技术方向；2）逐题提问，由易到难；3）用户回答后，给出评分和反馈；4）最后给出总体评价和改进建议。问题要覆盖基础知识、项目经验、算法设计、系统设计等方面。每次只问一个问题，等待用户回答后再继续。",
                "模拟技术面试，检验技术水平"));

        logger.info("内置角色初始化完成，共 {} 个角色", builtInRoles.size());
    }

    /**
     * 获取所有角色（内置 + 自定义）
     */
    public List<ChatRole> getAllRoles() {
        List<ChatRole> allRoles = new ArrayList<>(builtInRoles);
        // 添加自定义角色
        List<ChatRole> customRoles = configRepository.load().getCustomRoles();
        if (customRoles != null) {
            allRoles.addAll(customRoles);
        }
        return allRoles;
    }

    /**
     * 获取内置角色
     */
    public List<ChatRole> getBuiltInRoles() {
        return new ArrayList<>(builtInRoles);
    }

    /**
     * 获取自定义角色
     */
    public List<ChatRole> getCustomRoles() {
        return configRepository.load().getCustomRoles();
    }

    /**
     * 根据 ID 获取角色
     */
    public ChatRole getRoleById(String roleId) {
        if (roleId == null) {
            return builtInRoles.get(0); // 默认通用助手
        }
        // 先查内置
        Optional<ChatRole> builtIn = builtInRoles.stream()
                .filter(r -> r.getId().equals(roleId))
                .findFirst();
        if (builtIn.isPresent()) {
            return builtIn.get();
        }
        // 再查自定义
        List<ChatRole> customRoles = configRepository.load().getCustomRoles();
        if (customRoles != null) {
            Optional<ChatRole> custom = customRoles.stream()
                    .filter(r -> r.getId().equals(roleId))
                    .findFirst();
            if (custom.isPresent()) {
                return custom.get();
            }
        }
        // 找不到返回默认
        return builtInRoles.get(0);
    }

    /**
     * 添加自定义角色
     */
    public ChatRole addCustomRole(String name, String description, String systemPrompt, String icon) {
        com.aiassistant.model.AppConfig config = configRepository.load();
        List<ChatRole> customRoles = config.getCustomRoles();
        if (customRoles == null) {
            customRoles = new ArrayList<>();
            config.setCustomRoles(customRoles);
        }

        ChatRole role = new ChatRole();
        role.setId("custom_" + UUID.randomUUID().toString().replace("-", "").substring(0, 12));
        role.setName(name);
        role.setDescription(description);
        role.setSystemPrompt(systemPrompt);
        role.setIcon(icon != null ? icon : "🎭");
        role.setBuiltIn(false);

        customRoles.add(role);
        configRepository.save(config);

        logger.info("添加自定义角色: id={}, name={}", role.getId(), role.getName());
        return role;
    }

    /**
     * 删除自定义角色
     */
    public boolean deleteCustomRole(String roleId) {
        com.aiassistant.model.AppConfig config = configRepository.load();
        List<ChatRole> customRoles = config.getCustomRoles();
        if (customRoles == null) {
            return false;
        }

        boolean removed = customRoles.removeIf(r -> r.getId().equals(roleId));
        if (removed) {
            configRepository.save(config);
            logger.info("删除自定义角色: {}", roleId);
        }
        return removed;
    }

    /**
     * 辅助方法：创建角色对象
     */
    private ChatRole createRole(String id, String name, String icon, String systemPrompt, String description) {
        ChatRole role = new ChatRole();
        role.setId(id);
        role.setName(name);
        role.setIcon(icon);
        role.setSystemPrompt(systemPrompt);
        role.setDescription(description);
        role.setBuiltIn(true);
        return role;
    }
}
