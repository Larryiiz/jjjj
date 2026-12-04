# 🤖 AI 智能问答助手

> 基于 Java + Spring Boot + DeepSeek API 的 Web 版 AI 问答助手
>
> Java 语言及网络编程课程结课作业

![Java](https://img.shields.io/badge/Java-8+-orange)
![Spring Boot](https://img.shields.io/badge/Spring%20Boot-2.7-green)
![DeepSeek](https://img.shields.io/badge/AI-DeepSeek-blue)
![License](https://img.shields.io/badge/license-MIT-yellow)

## ✨ 项目简介

本项目是一个功能完整的 Web 版 AI 智能问答助手，通过调用 DeepSeek 大模型 API 实现多轮对话、角色设定、历史记录管理等功能。项目采用 **AI 大模型工程化编程方法**（SDD 规约驱动 + AI Agent 辅助开发），是「传统 Java Web 技术 + AI 前沿技术」相结合的实践。

## 🎯 功能特性

### 核心功能
- **💬 智能对话**：支持多轮上下文对话，自动维护对话历史
- **🎭 角色系统**：5 个内置预设角色 + 自定义角色
- **📚 会话管理**：多会话支持，历史记录持久化，支持导出
- **⚙️ 系统配置**：API 配置、模型参数调节（temperature、max_tokens）
- **🎪 Mock 模式**：无 API Key 时自动降级，可离线演示

### 预设角色
| 角色 | 说明 |
|:---|:---|
| 🤖 通用助手 | 通用问答，简洁明了 |
| 💻 代码专家 | 编程问题解答，代码示例 |
| 🌐 翻译官 | 中英互译，准确地道 |
| ✍️ 写作助手 | 文章润色，内容构思 |
| 🎯 面试官 | 技术面试，逐题提问 |

## 🏗️ 技术架构

### 技术栈
- **后端**：Java 8 + Spring Boot 2.7.x
- **前端**：Thymeleaf + 原生 HTML/CSS/JavaScript
- **HTTP 客户端**：OkHttp 4.x
- **JSON 处理**：Jackson
- **数据存储**：本地 JSON 文件（轻量级）
- **构建工具**：Maven

### 架构设计
- **MVC 分层架构**：Controller → Service → Repository
- **策略模式 AI 服务层**：AIService 接口 → DeepSeekAIService / MockAIService
- **可插拔设计**：新增 AI 服务只需实现接口，无需修改业务代码

## 🚀 快速开始

### 环境要求
- JDK 8 及以上
- Maven 3.6+（或使用项目自带的 Maven Wrapper）
- DeepSeek API Key（可选，不配置则使用 Mock 模式）

### 运行项目

```bash
# 克隆项目
git clone https://github.com/your-username/ai-assistant.git
cd ai-assistant

# 编译项目
./mvnw clean package -DskipTests   # Linux/Mac
mvnw.cmd clean package -DskipTests  # Windows

# 运行项目
java -jar target/ai-assistant-1.0.0.jar
```

启动后访问：http://localhost:8080

### 配置 API Key

1. 点击左下角「⚙️ 设置」按钮
2. 在「API 配置」中输入你的 DeepSeek API Key
3. 点击保存，系统自动切换为真实 AI 服务

> 没有 API Key？没关系，系统会自动使用 Mock 模式进行演示。

## 📁 项目结构

```
ai-assistant/
├── src/main/java/com/aiassistant/
│   ├── AiAssistantApplication.java    # 启动类
│   ├── controller/                     # 控制层
│   │   ├── ChatController.java
│   │   ├── SessionController.java
│   │   ├── RoleController.java
│   │   ├── ConfigController.java
│   │   └── PageController.java
│   ├── service/                        # 业务层
│   │   ├── ChatService.java
│   │   ├── SessionService.java
│   │   ├── RoleService.java
│   │   └── ConfigService.java
│   ├── ai/                             # AI 服务层（策略模式）
│   │   ├── AIService.java
│   │   ├── DeepSeekAIService.java
│   │   └── MockAIService.java
│   ├── repository/                     # 数据访问层
│   │   ├── SessionRepository.java
│   │   └── ConfigRepository.java
│   ├── model/                          # 数据模型
│   │   ├── ChatSession.java
│   │   ├── ChatMessage.java
│   │   ├── ChatRole.java
│   │   ├── AppConfig.java
│   │   └── dto/
│   └── util/                           # 工具类
│       ├── EncryptUtil.java
│       └── JsonUtil.java
├── src/main/resources/
│   ├── templates/                      # Thymeleaf 模板
│   ├── static/                         # 静态资源
│   └── application.properties          # 配置文件
├── docs/                               # 项目文档
└── screenshots/                        # 运行截图
```

## 🧠 AI 工程化实践

本项目实践了 AI 大模型工程化编程方法：

1. **SDD 规约驱动开发**：将需求转化为可验收的规格文档（Software Design Description）
2. **AI Agent 辅助编码**：根据 SDD 规约生成代码，提升开发效率
3. **高风险动作人工审批**：API 调用、加密算法、数据结构变更等高风险动作需人工审核
4. **测试评测集**：19 项功能测试 + 7 项非功能测试，可量化验收

完整 SDD 规约见 [docs/02-SDD规约-AI问答助手开发Skill.md](docs/02-SDD规约-AI问答助手开发Skill.md)

## 📸 界面预览

| 主界面 | 对话效果 |
|:---:|:---:|
| ![主界面](screenshots/01_home.png) | ![对话效果](screenshots/02_chat.png) |
| 角色系统 | 设置页面 |
| ![角色系统](screenshots/04_roles.png) | ![设置页面](screenshots/03_settings.png) |

## 📊 测试结果

| 测试类别 | 用例数 | 通过率 |
|:---|:---:|:---:|
| 功能测试 | 19 项 | 100% |
| 非功能测试 | 6 项 | 100% |
| 用户故事 | 10 个 | 100% |
| 代码质量评分 | — | 89 分 |

## 🌟 技术亮点

- **策略模式 AI 服务层**：DeepSeek API / Mock 模式无缝切换
- **SDD 规约驱动开发**：所有功能可量化验收
- **传统 + 前沿结合**：Java Web 传统技术 + AI 大模型工程化
- **轻量级持久化**：JSON 文件存储，无需数据库
- **API Key 安全存储**：AES 对称加密，保护敏感信息

## 📝 课程文档

- [需求分析文档](docs/01-需求分析文档.docx)
- [SDD 开发规约](docs/02-SDD规约-AI问答助手开发Skill.md)
- [方案论证与系统设计](docs/03-方案论证与系统设计.docx)
- [系统验证与测试报告](docs/04-系统验证与测试报告.docx)
- [课程报告](Java课程报告_AI智能问答助手.docx)
- [汇报 PPT](docs/AI智能问答助手-汇报PPT.pptx)

## 🛣️ 未来展望

- [ ] 支持 Markdown 渲染（代码高亮、公式）
- [ ] 支持流式输出（SSE）
- [ ] 接入更多大模型 API
- [ ] 支持文件上传和分析
- [ ] 多用户支持
- [ ] 移动端适配

## 📄 许可证

MIT License

---

> 💡 本项目为 Java 语言及网络编程课程结课作业，采用 AI 大模型工程化编程方法开发。
