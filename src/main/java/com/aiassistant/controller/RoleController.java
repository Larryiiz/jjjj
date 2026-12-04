package com.aiassistant.controller;

import com.aiassistant.model.ChatRole;
import com.aiassistant.model.dto.ApiResponse;
import com.aiassistant.service.RoleService;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

/**
 * 角色 API 控制器
 * 
 * @author AI Assistant
 * @version 1.0.0
 */
@RestController
@RequestMapping("/api/roles")
public class RoleController {

    private static final Logger logger = LoggerFactory.getLogger(RoleController.class);

    @Autowired
    private RoleService roleService;

    /**
     * 获取所有角色
     */
    @GetMapping
    public ApiResponse<List<ChatRole>> getAllRoles() {
        List<ChatRole> roles = roleService.getAllRoles();
        return ApiResponse.ok(roles);
    }

    /**
     * 获取内置角色
     */
    @GetMapping("/builtin")
    public ApiResponse<List<ChatRole>> getBuiltInRoles() {
        return ApiResponse.ok(roleService.getBuiltInRoles());
    }

    /**
     * 获取自定义角色
     */
    @GetMapping("/custom")
    public ApiResponse<List<ChatRole>> getCustomRoles() {
        return ApiResponse.ok(roleService.getCustomRoles());
    }

    /**
     * 获取角色详情
     */
    @GetMapping("/{id}")
    public ApiResponse<ChatRole> getRole(@PathVariable String id) {
        ChatRole role = roleService.getRoleById(id);
        if (role != null) {
            return ApiResponse.ok(role);
        }
        return ApiResponse.error(404, "角色不存在");
    }

    /**
     * 添加自定义角色
     */
    @PostMapping
    public ApiResponse<ChatRole> addRole(
            @RequestParam String name,
            @RequestParam(required = false) String description,
            @RequestParam String systemPrompt,
            @RequestParam(required = false) String icon) {
        try {
            if (name == null || name.trim().isEmpty()) {
                return ApiResponse.error(400, "角色名称不能为空");
            }
            if (systemPrompt == null || systemPrompt.trim().isEmpty()) {
                return ApiResponse.error(400, "系统提示词不能为空");
            }
            
            ChatRole role = roleService.addCustomRole(name.trim(), description, systemPrompt.trim(), icon);
            return ApiResponse.ok(role);
        } catch (Exception e) {
            logger.error("添加角色失败", e);
            return ApiResponse.error("添加失败: " + e.getMessage());
        }
    }

    /**
     * 删除自定义角色
     */
    @DeleteMapping("/{id}")
    public ApiResponse<Void> deleteRole(@PathVariable String id) {
        try {
            boolean deleted = roleService.deleteCustomRole(id);
            if (deleted) {
                return ApiResponse.ok();
            }
            return ApiResponse.error(404, "角色不存在或为内置角色，无法删除");
        } catch (Exception e) {
            logger.error("删除角色失败", e);
            return ApiResponse.error("删除失败: " + e.getMessage());
        }
    }
}
