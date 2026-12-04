package com.aiassistant.controller;

import com.aiassistant.model.ChatRole;
import com.aiassistant.model.ChatSession;
import com.aiassistant.service.ConfigService;
import com.aiassistant.service.RoleService;
import com.aiassistant.service.SessionService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;

import java.util.List;
import java.util.Optional;

/**
 * 页面控制器
 * 负责页面路由和渲染
 * 
 * @author AI Assistant
 * @version 1.0.0
 */
@Controller
public class PageController {

    @Autowired
    private SessionService sessionService;

    @Autowired
    private RoleService roleService;

    @Autowired
    private ConfigService configService;

    /**
     * 首页 - 对话主页面
     */
    @GetMapping("/")
    public String index(Model model) {
        // 获取默认会话
        ChatSession defaultSession = sessionService.getOrCreateDefaultSession();
        
        // 获取会话列表
        List<ChatSession> sessions = sessionService.listSessions();
        
        // 获取角色列表
        List<ChatRole> roles = roleService.getAllRoles();
        
        model.addAttribute("currentSession", defaultSession);
        model.addAttribute("sessions", sessions);
        model.addAttribute("roles", roles);
        model.addAttribute("currentRoleId", defaultSession.getRoleId());
        model.addAttribute("hasApiKey", configService.hasApiKey());
        model.addAttribute("aiServiceName", configService.getCurrentAIServiceDisplayName());
        
        return "index";
    }

    /**
     * 指定会话的对话页面
     */
    @GetMapping("/session/{sessionId}")
    public String session(@PathVariable String sessionId, Model model) {
        Optional<ChatSession> sessionOpt = sessionService.getSession(sessionId);
        ChatSession session;
        if (sessionOpt.isPresent()) {
            session = sessionOpt.get();
        } else {
            session = sessionService.getOrCreateDefaultSession();
        }
        
        List<ChatSession> sessions = sessionService.listSessions();
        List<ChatRole> roles = roleService.getAllRoles();
        
        model.addAttribute("currentSession", session);
        model.addAttribute("sessions", sessions);
        model.addAttribute("roles", roles);
        model.addAttribute("currentRoleId", session.getRoleId());
        model.addAttribute("hasApiKey", configService.hasApiKey());
        model.addAttribute("aiServiceName", configService.getCurrentAIServiceDisplayName());
        
        return "index";
    }

    /**
     * 设置页面
     */
    @GetMapping("/settings")
    public String settings(Model model) {
        model.addAttribute("config", configService.getConfig());
        model.addAttribute("roles", roleService.getAllRoles());
        return "settings";
    }
}
