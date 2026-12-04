const { Document, Packer, Paragraph, TextRun, Table, TableRow, TableCell,
        AlignmentType, LevelFormat, HeadingLevel, BorderStyle, WidthType,
        ShadingType, PageNumber, Header, Footer, ImageRun } = require('docx');
const fs = require('fs');

const border = { style: BorderStyle.SINGLE, size: 1, color: "CCCCCC" };
const borders = { top: border, bottom: border, left: border, right: border };
const cellMargins = { top: 80, bottom: 80, left: 120, right: 120 };

function hCell(text, width) {
  return new TableCell({
    borders, width: { size: width, type: WidthType.DXA },
    shading: { fill: "2B579A", type: ShadingType.CLEAR },
    margins: cellMargins,
    children: [new Paragraph({ children: [new TextRun({ text, bold: true, color: "FFFFFF", font: { eastAsia: "Microsoft YaHei", ascii: "Arial" }, size: 22 })] })]
  });
}

function dCell(text, width) {
  return new TableCell({
    borders, width: { size: width, type: WidthType.DXA },
    margins: cellMargins,
    children: [new Paragraph({ children: [new TextRun({ text, font: { eastAsia: "Microsoft YaHei", ascii: "Arial" }, size: 22 })] })]
  });
}

function dCellMulti(lines, width) {
  return new TableCell({
    borders, width: { size: width, type: WidthType.DXA },
    margins: cellMargins,
    children: lines.map(l => new Paragraph({ children: [new TextRun({ text: l, font: { eastAsia: "Microsoft YaHei", ascii: "Arial" }, size: 22 })] }))
  });
}

const doc = new Document({
  styles: {
    default: {
      document: {
        run: { font: { ascii: "Arial", hAnsi: "Arial", eastAsia: "Microsoft YaHei" }, size: 24 }
      }
    },
    paragraphStyles: [
      { id: "Heading1", name: "Heading 1", basedOn: "Normal", next: "Normal", quickFormat: true,
        run: { size: 36, bold: true, color: "2B579A",
          font: { ascii: "Arial", hAnsi: "Arial", eastAsia: "Microsoft YaHei" } },
        paragraph: { spacing: { before: 360, after: 200 }, outlineLevel: 0, keepNext: false, keepLines: false } },
      { id: "Heading2", name: "Heading 2", basedOn: "Normal", next: "Normal", quickFormat: true,
        run: { size: 28, bold: true, color: "2E75B6",
          font: { ascii: "Arial", hAnsi: "Arial", eastAsia: "Microsoft YaHei" } },
        paragraph: { spacing: { before: 280, after: 160 }, outlineLevel: 1, keepNext: false, keepLines: false } },
      { id: "Heading3", name: "Heading 3", basedOn: "Normal", next: "Normal", quickFormat: true,
        run: { size: 24, bold: true,
          font: { ascii: "Arial", hAnsi: "Arial", eastAsia: "Microsoft YaHei" } },
        paragraph: { spacing: { before: 200, after: 120 }, outlineLevel: 2, keepNext: false, keepLines: false } },
    ]
  },
  numbering: {
    config: [
      { reference: "bullets", levels: [{ level: 0, format: LevelFormat.BULLET, text: "•", alignment: AlignmentType.LEFT,
        style: { paragraph: { indent: { left: 720, hanging: 360 } } } }] },
      { reference: "numbers", levels: [{ level: 0, format: LevelFormat.DECIMAL, text: "%1.", alignment: AlignmentType.LEFT,
        style: { paragraph: { indent: { left: 720, hanging: 360 } } } }] },
    ]
  },
  sections: [{
    properties: {
      page: { size: { width: 11906, height: 16838 }, margin: { top: 1440, right: 1440, bottom: 1440, left: 1440 } }
    },
    headers: {
      default: new Header({ children: [new Paragraph({
        alignment: AlignmentType.RIGHT,
        children: [new TextRun({ text: "AI 智能问答助手 - 方案论证文档", size: 18, color: "888888",
          font: { eastAsia: "Microsoft YaHei", ascii: "Arial" } })]
      })] })
    },
    footers: {
      default: new Footer({ children: [new Paragraph({
        alignment: AlignmentType.CENTER,
        children: [
          new TextRun({ text: "第 ", size: 18, font: { eastAsia: "Microsoft YaHei", ascii: "Arial" } }),
          new TextRun({ children: [PageNumber.CURRENT], size: 18, font: { eastAsia: "Microsoft YaHei", ascii: "Arial" } }),
          new TextRun({ text: " 页", size: 18, font: { eastAsia: "Microsoft YaHei", ascii: "Arial" } })
        ]
      })] })
    },
    children: [
      // 标题
      new Paragraph({ alignment: AlignmentType.CENTER, spacing: { before: 600, after: 100 },
        children: [new TextRun({ text: "AI 智能问答助手", bold: true, size: 48, color: "2B579A",
          font: { eastAsia: "Microsoft YaHei", ascii: "Arial" } })] }),
      new Paragraph({ alignment: AlignmentType.CENTER, spacing: { after: 100 },
        children: [new TextRun({ text: "方案论证与系统设计文档", bold: true, size: 36, color: "2E75B6",
          font: { eastAsia: "Microsoft YaHei", ascii: "Arial" } })] }),
      new Paragraph({ alignment: AlignmentType.CENTER, spacing: { after: 600 },
        children: [new TextRun({ text: "Java 课程结课作业", size: 24, color: "666666",
          font: { eastAsia: "Microsoft YaHei", ascii: "Arial" } })] }),

      // 1. 技术选型论证
      new Paragraph({ heading: HeadingLevel.HEADING_1, children: [new TextRun("1  技术选型论证")] }),

      new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("1.1  后端技术选型")] }),
      new Table({
        width: { size: 9026, type: WidthType.DXA },
        columnWidths: [1800, 3613, 3613],
        rows: [
          new TableRow({ cantSplit: true, children: [
            hCell("技术项", 1800), hCell("选型", 3613), hCell("选型理由", 3613)
          ]}),
          new TableRow({ cantSplit: true, children: [
            dCell("开发语言", 1800), dCell("Java 8", 3613),
            dCell("课程要求，兼容性最好，生态最成熟", 3613)
          ]}),
          new TableRow({ cantSplit: true, children: [
            dCell("Web 框架", 1800), dCell("Spring Boot 2.7.x", 3613),
            dCell("最后一个支持 Java 8 的 LTS 版本，自动配置简化开发", 3613)
          ]}),
          new TableRow({ cantSplit: true, children: [
            dCell("模板引擎", 1800), dCell("Thymeleaf", 3613),
            dCell("Spring Boot 默认推荐，原生 HTML 模板，前后端不分离", 3613)
          ]}),
          new TableRow({ cantSplit: true, children: [
            dCell("HTTP 客户端", 1800), dCell("OkHttp 4.x", 3613),
            dCell("高性能、API 简洁，支持同步/异步调用，兼容 Java 8", 3613)
          ]}),
          new TableRow({ cantSplit: true, children: [
            dCell("JSON 处理", 1800), dCell("Jackson", 3613),
            dCell("Spring Boot 默认集成，性能优异", 3613)
          ]}),
          new TableRow({ cantSplit: true, children: [
            dCell("构建工具", 1800), dCell("Maven", 3613),
            dCell("Java 项目标准构建工具，依赖管理成熟", 3613)
          ]}),
          new TableRow({ cantSplit: true, children: [
            dCell("日志框架", 1800), dCell("SLF4J + Logback", 3613),
            dCell("Spring Boot 默认日志实现，配置灵活", 3613)
          ]}),
        ]
      }),

      new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("1.2  前端技术选型")] }),
      new Table({
        width: { size: 9026, type: WidthType.DXA },
        columnWidths: [1800, 3613, 3613],
        rows: [
          new TableRow({ cantSplit: true, children: [
            hCell("技术项", 1800), hCell("选型", 3613), hCell("选型理由", 3613)
          ]}),
          new TableRow({ cantSplit: true, children: [
            dCell("HTML/CSS/JS", 1800), dCell("原生实现", 3613),
            dCell("项目规模小，无需重型框架，减少依赖", 3613)
          ]}),
          new TableRow({ cantSplit: true, children: [
            dCell("CSS 框架", 1800), dCell("纯 CSS 自定义", 3613),
            dCell("保持轻量，界面简洁即可", 3613)
          ]}),
          new TableRow({ cantSplit: true, children: [
            dCell("图标", 1800), dCell("Unicode 图标 / SVG", 3613),
            dCell("无需引入字体库，减少网络请求", 3613)
          ]}),
        ]
      }),

      new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("1.3  AI API 选型")] }),
      new Table({
        width: { size: 9026, type: WidthType.DXA },
        columnWidths: [2000, 3513, 3513],
        rows: [
          new TableRow({ cantSplit: true, children: [
            hCell("方案", 2000), hCell("优点", 3513), hCell("缺点", 3513)
          ]}),
          new TableRow({ cantSplit: true, children: [
            dCell("DeepSeek API", 2000),
            dCellMulti(["国内访问稳定", "中文效果好", "价格便宜", "兼容 OpenAI 格式"], 3513),
            dCellMulti(["需注册获取 API Key", "需联网使用"], 3513)
          ]}),
          new TableRow({ cantSplit: true, children: [
            dCell("OpenAI GPT", 2000),
            dCellMulti(["功能最强", "生态完善"], 3513),
            dCellMulti(["国内访问困难", "费用较高", "需科学上网"], 3513)
          ]}),
          new TableRow({ cantSplit: true, children: [
            dCell("Mock 模拟", 2000),
            dCellMulti(["无需 API Key", "离线可用", "便于演示"], 3513),
            dCellMulti(["回复非真实 AI 生成", "功能受限"], 3513)
          ]}),
        ]
      }),
      new Paragraph({ spacing: { before: 120, after: 120 }, children: [
        new TextRun({ text: "最终方案：", bold: true }),
        new TextRun("采用策略模式设计 AI 服务层，默认支持 DeepSeek API，同时内置 Mock 模式作为降级方案。API 层设计为可插拔，方便后续扩展其他大模型。")
      ]}),

      // 2. 系统架构设计
      new Paragraph({ heading: HeadingLevel.HEADING_1, children: [new TextRun("2  系统架构设计")] }),

      new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("2.1  整体架构图")] }),
      new Paragraph({ spacing: { after: 120 }, children: [
        new TextRun("系统采用经典的 MVC 分层架构，整体结构如下：")
      ]}),

      // 架构图（用表格模拟）
      new Table({
        width: { size: 9026, type: WidthType.DXA },
        columnWidths: [9026],
        rows: [
          new TableRow({ cantSplit: true, children: [
            new TableCell({ borders, margins: cellMargins,
              shading: { fill: "E8F0FE", type: ShadingType.CLEAR },
              children: [
                new Paragraph({ alignment: AlignmentType.CENTER,
                  children: [new TextRun({ text: "表示层 (Presentation Layer)", bold: true, size: 22,
                    font: { eastAsia: "Microsoft YaHei", ascii: "Arial" } })] }),
                new Paragraph({ alignment: AlignmentType.CENTER,
                  children: [new TextRun({ text: "Thymeleaf 模板 / HTML / CSS / JavaScript", size: 20,
                    font: { eastAsia: "Microsoft YaHei", ascii: "Arial" }, color: "555555" })] }),
              ]
            })
          ]}),
          new TableRow({ cantSplit: true, children: [
            new TableCell({ borders, margins: cellMargins,
              shading: { fill: "FFF3E0", type: ShadingType.CLEAR },
              children: [
                new Paragraph({ alignment: AlignmentType.CENTER,
                  children: [new TextRun({ text: "控制层 (Controller Layer)", bold: true, size: 22,
                    font: { eastAsia: "Microsoft YaHei", ascii: "Arial" } })] }),
                new Paragraph({ alignment: AlignmentType.CENTER,
                  children: [new TextRun({ text: "ChatController / SessionController / RoleController / ConfigController",
                    size: 20, font: { eastAsia: "Microsoft YaHei", ascii: "Arial" }, color: "555555" })] }),
              ]
            })
          ]}),
          new TableRow({ cantSplit: true, children: [
            new TableCell({ borders, margins: cellMargins,
              shading: { fill: "E8F5E9", type: ShadingType.CLEAR },
              children: [
                new Paragraph({ alignment: AlignmentType.CENTER,
                  children: [new TextRun({ text: "业务层 (Service Layer)", bold: true, size: 22,
                    font: { eastAsia: "Microsoft YaHei", ascii: "Arial" } })] }),
                new Paragraph({ alignment: AlignmentType.CENTER,
                  children: [new TextRun({ text: "ChatService / SessionService / RoleService / ConfigService",
                    size: 20, font: { eastAsia: "Microsoft YaHei", ascii: "Arial" }, color: "555555" })] }),
              ]
            })
          ]}),
          new TableRow({ cantSplit: true, children: [
            new TableCell({ borders, margins: cellMargins,
              shading: { fill: "F3E5F5", type: ShadingType.CLEAR },
              children: [
                new Paragraph({ alignment: AlignmentType.CENTER,
                  children: [new TextRun({ text: "AI 服务层 (AI Service Layer)", bold: true, size: 22,
                    font: { eastAsia: "Microsoft YaHei", ascii: "Arial" } })] }),
                new Paragraph({ alignment: AlignmentType.CENTER,
                  children: [new TextRun({ text: "AIService 接口 → DeepSeekAIService / MockAIService (策略模式)",
                    size: 20, font: { eastAsia: "Microsoft YaHei", ascii: "Arial" }, color: "555555" })] }),
              ]
            })
          ]}),
          new TableRow({ cantSplit: true, children: [
            new TableCell({ borders, margins: cellMargins,
              shading: { fill: "FFEBEE", type: ShadingType.CLEAR },
              children: [
                new Paragraph({ alignment: AlignmentType.CENTER,
                  children: [new TextRun({ text: "数据访问层 (DAO / Repository Layer)", bold: true, size: 22,
                    font: { eastAsia: "Microsoft YaHei", ascii: "Arial" } })] }),
                new Paragraph({ alignment: AlignmentType.CENTER,
                  children: [new TextRun({ text: "SessionRepository / ConfigRepository (JSON 文件存储)",
                    size: 20, font: { eastAsia: "Microsoft YaHei", ascii: "Arial" }, color: "555555" })] }),
              ]
            })
          ]}),
        ]
      }),

      new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("2.2  架构设计原则")] }),
      new Paragraph({ numbering: { reference: "bullets", level: 0 }, children: [
        new TextRun({ text: "单一职责原则：", bold: true }),
        new TextRun("每个类只负责一个功能，职责清晰")
      ]}),
      new Paragraph({ numbering: { reference: "bullets", level: 0 }, children: [
        new TextRun({ text: "依赖倒置原则：", bold: true }),
        new TextRun("上层依赖抽象（接口），不依赖具体实现")
      ]}),
      new Paragraph({ numbering: { reference: "bullets", level: 0 }, children: [
        new TextRun({ text: "开闭原则：", bold: true }),
        new TextRun("对扩展开放，对修改关闭（AI 服务层可插拔）")
      ]}),
      new Paragraph({ numbering: { reference: "bullets", level: 0 }, children: [
        new TextRun({ text: "分层解耦：", bold: true }),
        new TextRun("各层之间通过接口交互，层内聚层间松耦合")
      ]}),

      // 3. 模块设计
      new Paragraph({ heading: HeadingLevel.HEADING_1, children: [new TextRun("3  模块详细设计")] }),

      new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("3.1  包结构设计")] }),
      new Paragraph({ spacing: { after: 120 }, children: [
        new TextRun({ text: "com.aiassistant", font: { ascii: "Consolas", eastAsia: "Microsoft YaHei" } })
      ]}),
      new Paragraph({ spacing: { after: 40 }, children: [
        new TextRun({ text: "    ├── AiAssistantApplication.java        # Spring Boot 启动类", font: { ascii: "Consolas", eastAsia: "Microsoft YaHei" }, size: 20 })
      ]}),
      new Paragraph({ spacing: { after: 40 }, children: [
        new TextRun({ text: "    ├── controller/                            # 控制层", font: { ascii: "Consolas", eastAsia: "Microsoft YaHei" }, size: 20 })
      ]}),
      new Paragraph({ spacing: { after: 40 }, children: [
        new TextRun({ text: "    │   ├── ChatController.java             # 对话控制器", font: { ascii: "Consolas", eastAsia: "Microsoft YaHei" }, size: 20 })
      ]}),
      new Paragraph({ spacing: { after: 40 }, children: [
        new TextRun({ text: "    │   ├── SessionController.java          # 会话控制器", font: { ascii: "Consolas", eastAsia: "Microsoft YaHei" }, size: 20 })
      ]}),
      new Paragraph({ spacing: { after: 40 }, children: [
        new TextRun({ text: "    │   ├── RoleController.java             # 角色控制器", font: { ascii: "Consolas", eastAsia: "Microsoft YaHei" }, size: 20 })
      ]}),
      new Paragraph({ spacing: { after: 40 }, children: [
        new TextRun({ text: "    │   └── ConfigController.java           # 配置控制器", font: { ascii: "Consolas", eastAsia: "Microsoft YaHei" }, size: 20 })
      ]}),
      new Paragraph({ spacing: { after: 40 }, children: [
        new TextRun({ text: "    ├── service/                               # 业务层", font: { ascii: "Consolas", eastAsia: "Microsoft YaHei" }, size: 20 })
      ]}),
      new Paragraph({ spacing: { after: 40 }, children: [
        new TextRun({ text: "    │   ├── ChatService.java                # 对话业务逻辑", font: { ascii: "Consolas", eastAsia: "Microsoft YaHei" }, size: 20 })
      ]}),
      new Paragraph({ spacing: { after: 40 }, children: [
        new TextRun({ text: "    │   ├── SessionService.java             # 会话管理业务", font: { ascii: "Consolas", eastAsia: "Microsoft YaHei" }, size: 20 })
      ]}),
      new Paragraph({ spacing: { after: 40 }, children: [
        new TextRun({ text: "    │   ├── RoleService.java                # 角色管理业务", font: { ascii: "Consolas", eastAsia: "Microsoft YaHei" }, size: 20 })
      ]}),
      new Paragraph({ spacing: { after: 40 }, children: [
        new TextRun({ text: "    │   └── ConfigService.java              # 配置管理业务", font: { ascii: "Consolas", eastAsia: "Microsoft YaHei" }, size: 20 })
      ]}),
      new Paragraph({ spacing: { after: 40 }, children: [
        new TextRun({ text: "    ├── ai/                                    # AI 服务层（策略模式）", font: { ascii: "Consolas", eastAsia: "Microsoft YaHei" }, size: 20 })
      ]}),
      new Paragraph({ spacing: { after: 40 }, children: [
        new TextRun({ text: "    │   ├── AIService.java                  # AI 服务接口", font: { ascii: "Consolas", eastAsia: "Microsoft YaHei" }, size: 20 })
      ]}),
      new Paragraph({ spacing: { after: 40 }, children: [
        new TextRun({ text: "    │   ├── DeepSeekAIService.java          # DeepSeek 实现", font: { ascii: "Consolas", eastAsia: "Microsoft YaHei" }, size: 20 })
      ]}),
      new Paragraph({ spacing: { after: 40 }, children: [
        new TextRun({ text: "    │   └── MockAIService.java              # Mock 模拟实现", font: { ascii: "Consolas", eastAsia: "Microsoft YaHei" }, size: 20 })
      ]}),
      new Paragraph({ spacing: { after: 40 }, children: [
        new TextRun({ text: "    ├── repository/                           # 数据访问层", font: { ascii: "Consolas", eastAsia: "Microsoft YaHei" }, size: 20 })
      ]}),
      new Paragraph({ spacing: { after: 40 }, children: [
        new TextRun({ text: "    │   ├── SessionRepository.java          # 会话数据访问", font: { ascii: "Consolas", eastAsia: "Microsoft YaHei" }, size: 20 })
      ]}),
      new Paragraph({ spacing: { after: 40 }, children: [
        new TextRun({ text: "    │   └── ConfigRepository.java           # 配置数据访问", font: { ascii: "Consolas", eastAsia: "Microsoft YaHei" }, size: 20 })
      ]}),
      new Paragraph({ spacing: { after: 40 }, children: [
        new TextRun({ text: "    ├── model/                               # 数据模型", font: { ascii: "Consolas", eastAsia: "Microsoft YaHei" }, size: 20 })
      ]}),
      new Paragraph({ spacing: { after: 40 }, children: [
        new TextRun({ text: "    │   ├── ChatSession.java                # 会话实体", font: { ascii: "Consolas", eastAsia: "Microsoft YaHei" }, size: 20 })
      ]}),
      new Paragraph({ spacing: { after: 40 }, children: [
        new TextRun({ text: "    │   ├── ChatMessage.java                # 消息实体", font: { ascii: "Consolas", eastAsia: "Microsoft YaHei" }, size: 20 })
      ]}),
      new Paragraph({ spacing: { after: 40 }, children: [
        new TextRun({ text: "    │   ├── ChatRole.java                   # 角色实体", font: { ascii: "Consolas", eastAsia: "Microsoft YaHei" }, size: 20 })
      ]}),
      new Paragraph({ spacing: { after: 40 }, children: [
        new TextRun({ text: "    │   ├── AppConfig.java                  # 配置实体", font: { ascii: "Consolas", eastAsia: "Microsoft YaHei" }, size: 20 })
      ]}),
      new Paragraph({ spacing: { after: 40 }, children: [
        new TextRun({ text: "    │   └── dto/                            # 数据传输对象", font: { ascii: "Consolas", eastAsia: "Microsoft YaHei" }, size: 20 })
      ]}),
      new Paragraph({ spacing: { after: 40 }, children: [
        new TextRun({ text: "    │       ├── ChatRequest.java            # 对话请求 DTO", font: { ascii: "Consolas", eastAsia: "Microsoft YaHei" }, size: 20 })
      ]}),
      new Paragraph({ spacing: { after: 40 }, children: [
        new TextRun({ text: "    │       ├── ChatResponse.java           # 对话响应 DTO", font: { ascii: "Consolas", eastAsia: "Microsoft YaHei" }, size: 20 })
      ]}),
      new Paragraph({ spacing: { after: 40 }, children: [
        new TextRun({ text: "    │       └── ApiResponse.java            # API 通用响应", font: { ascii: "Consolas", eastAsia: "Microsoft YaHei" }, size: 20 })
      ]}),
      new Paragraph({ spacing: { after: 40 }, children: [
        new TextRun({ text: "    ├── util/                                # 工具类", font: { ascii: "Consolas", eastAsia: "Microsoft YaHei" }, size: 20 })
      ]}),
      new Paragraph({ spacing: { after: 40 }, children: [
        new TextRun({ text: "    │   ├── EncryptUtil.java                # 加密工具", font: { ascii: "Consolas", eastAsia: "Microsoft YaHei" }, size: 20 })
      ]}),
      new Paragraph({ spacing: { after: 40 }, children: [
        new TextRun({ text: "    │   └── JsonUtil.java                   # JSON 工具", font: { ascii: "Consolas", eastAsia: "Microsoft YaHei" }, size: 20 })
      ]}),
      new Paragraph({ spacing: { after: 40 }, children: [
        new TextRun({ text: "    └── config/                              # 配置类", font: { ascii: "Consolas", eastAsia: "Microsoft YaHei" }, size: 20 })
      ]}),
      new Paragraph({ spacing: { after: 40 }, children: [
        new TextRun({ text: "        └── AppConfigBean.java             # Bean 配置", font: { ascii: "Consolas", eastAsia: "Microsoft YaHei" }, size: 20 })
      ]}),

      new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("3.2  核心类设计")] }),

      new Paragraph({ heading: HeadingLevel.HEADING_3, children: [new TextRun("3.2.1  AIService 接口（策略模式核心）")] }),
      new Table({
        width: { size: 9026, type: WidthType.DXA },
        columnWidths: [2200, 2200, 4626],
        rows: [
          new TableRow({ cantSplit: true, children: [
            hCell("方法名", 2200), hCell("返回值", 2200), hCell("说明", 4626)
          ]}),
          new TableRow({ cantSplit: true, children: [
            dCell("chat(messages, config)", 2200), dCell("String", 2200),
            dCell("发送对话请求，返回 AI 回复内容", 4626)
          ]}),
          new TableRow({ cantSplit: true, children: [
            dCell("isAvailable()", 2200), dCell("boolean", 2200),
            dCell("检查该 AI 服务是否可用", 4626)
          ]}),
          new TableRow({ cantSplit: true, children: [
            dCell("getName()", 2200), dCell("String", 2200),
            dCell("返回服务名称（如 deepseek / mock）", 4626)
          ]}),
        ]
      }),

      new Paragraph({ heading: HeadingLevel.HEADING_3, children: [new TextRun("3.2.2  ChatService 对话业务类")] }),
      new Table({
        width: { size: 9026, type: WidthType.DXA },
        columnWidths: [2500, 2000, 4526],
        rows: [
          new TableRow({ cantSplit: true, children: [
            hCell("方法名", 2500), hCell("返回值", 2000), hCell("说明", 4526)
          ]}),
          new TableRow({ cantSplit: true, children: [
            dCell("sendMessage(sessionId, content, role)", 2500), dCell("ChatMessage", 2000),
            dCell("发送消息并获取 AI 回复，保存到会话", 4526)
          ]}),
          new TableRow({ cantSplit: true, children: [
            dCell("buildContextMessages(session, maxRounds)", 2500), dCell("List<ChatMessage>", 2000),
            dCell("构建上下文消息列表（含系统提示词）", 4526)
          ]}),
          new TableRow({ cantSplit: true, children: [
            dCell("getCurrentAIService()", 2500), dCell("AIService", 2000),
            dCell("根据配置获取当前可用的 AI 服务", 4526)
          ]}),
        ]
      }),

      new Paragraph({ heading: HeadingLevel.HEADING_3, children: [new TextRun("3.2.3  SessionService 会话管理类")] }),
      new Table({
        width: { size: 9026, type: WidthType.DXA },
        columnWidths: [2500, 2000, 4526],
        rows: [
          new TableRow({ cantSplit: true, children: [
            hCell("方法名", 2500), hCell("返回值", 2000), hCell("说明", 4526)
          ]}),
          new TableRow({ cantSplit: true, children: [
            dCell("createSession(title, roleId)", 2500), dCell("ChatSession", 2000),
            dCell("创建新会话", 4526)
          ]}),
          new TableRow({ cantSplit: true, children: [
            dCell("getSession(sessionId)", 2500), dCell("ChatSession", 2000),
            dCell("根据 ID 获取会话详情", 4526)
          ]}),
          new TableRow({ cantSplit: true, children: [
            dCell("listSessions()", 2500), dCell("List<ChatSession>", 2000),
            dCell("获取所有会话列表（按时间倒序）", 4526)
          ]}),
          new TableRow({ cantSplit: true, children: [
            dCell("deleteSession(sessionId)", 2500), dCell("void", 2000),
            dCell("删除指定会话", 4526)
          ]}),
          new TableRow({ cantSplit: true, children: [
            dCell("clearAllSessions()", 2500), dCell("void", 2000),
            dCell("清空所有会话", 4526)
          ]}),
          new TableRow({ cantSplit: true, children: [
            dCell("exportSession(sessionId)", 2500), dCell("String", 2000),
            dCell("导出会话为文本格式", 4526)
          ]}),
        ]
      }),

      // 4. 数据存储设计
      new Paragraph({ heading: HeadingLevel.HEADING_1, children: [new TextRun("4  数据存储设计")] }),

      new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("4.1  存储方案选择")] }),
      new Paragraph({ spacing: { after: 120 }, children: [
        new TextRun("由于系统为单用户本地使用，数据量较小，选择 JSON 文件存储方案，无需部署数据库，降低部署复杂度。数据文件保存在用户主目录下的 .ai-assistant 文件夹中。")
      ]}),

      new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("4.2  数据文件结构")] }),

      new Paragraph({ heading: HeadingLevel.HEADING_3, children: [new TextRun("4.2.1  会话数据 (sessions.json)")] }),
      new Paragraph({ spacing: { after: 40 }, children: [
        new TextRun({ text: "[", font: { ascii: "Consolas", eastAsia: "Microsoft YaHei" }, size: 20 })
      ]}),
      new Paragraph({ spacing: { after: 40 }, children: [
        new TextRun({ text: "  {", font: { ascii: "Consolas", eastAsia: "Microsoft YaHei" }, size: 20 })
      ]}),
      new Paragraph({ spacing: { after: 40 }, children: [
        new TextRun({ text: '    "id": "sess_001",', font: { ascii: "Consolas", eastAsia: "Microsoft YaHei" }, size: 20 })
      ]}),
      new Paragraph({ spacing: { after: 40 }, children: [
        new TextRun({ text: '    "title": "新对话",', font: { ascii: "Consolas", eastAsia: "Microsoft YaHei" }, size: 20 })
      ]}),
      new Paragraph({ spacing: { after: 40 }, children: [
        new TextRun({ text: '    "roleId": "general",', font: { ascii: "Consolas", eastAsia: "Microsoft YaHei" }, size: 20 })
      ]}),
      new Paragraph({ spacing: { after: 40 }, children: [
        new TextRun({ text: '    "createdAt": "2026-11-29T10:00:00",', font: { ascii: "Consolas", eastAsia: "Microsoft YaHei" }, size: 20 })
      ]}),
      new Paragraph({ spacing: { after: 40 }, children: [
        new TextRun({ text: '    "updatedAt": "2026-11-29T10:05:00",', font: { ascii: "Consolas", eastAsia: "Microsoft YaHei" }, size: 20 })
      ]}),
      new Paragraph({ spacing: { after: 40 }, children: [
        new TextRun({ text: '    "messages": [', font: { ascii: "Consolas", eastAsia: "Microsoft YaHei" }, size: 20 })
      ]}),
      new Paragraph({ spacing: { after: 40 }, children: [
        new TextRun({ text: '      { "role": "user", "content": "你好", "timestamp": "..." },', font: { ascii: "Consolas", eastAsia: "Microsoft YaHei" }, size: 20 })
      ]}),
      new Paragraph({ spacing: { after: 40 }, children: [
        new TextRun({ text: '      { "role": "assistant", "content": "你好！有什么可以帮你的？", "timestamp": "..." }', font: { ascii: "Consolas", eastAsia: "Microsoft YaHei" }, size: 20 })
      ]}),
      new Paragraph({ spacing: { after: 40 }, children: [
        new TextRun({ text: "    ]", font: { ascii: "Consolas", eastAsia: "Microsoft YaHei" }, size: 20 })
      ]}),
      new Paragraph({ spacing: { after: 40 }, children: [
        new TextRun({ text: "  }", font: { ascii: "Consolas", eastAsia: "Microsoft YaHei" }, size: 20 })
      ]}),
      new Paragraph({ spacing: { after: 120 }, children: [
        new TextRun({ text: "]", font: { ascii: "Consolas", eastAsia: "Microsoft YaHei" }, size: 20 })
      ]}),

      new Paragraph({ heading: HeadingLevel.HEADING_3, children: [new TextRun("4.2.2  配置数据 (config.json)")] }),
      new Paragraph({ spacing: { after: 40 }, children: [
        new TextRun({ text: "{", font: { ascii: "Consolas", eastAsia: "Microsoft YaHei" }, size: 20 })
      ]}),
      new Paragraph({ spacing: { after: 40 }, children: [
        new TextRun({ text: '  "apiKey": "加密后的API Key",', font: { ascii: "Consolas", eastAsia: "Microsoft YaHei" }, size: 20 })
      ]}),
      new Paragraph({ spacing: { after: 40 }, children: [
        new TextRun({ text: '  "apiBaseUrl": "https://api.deepseek.com/v1",', font: { ascii: "Consolas", eastAsia: "Microsoft YaHei" }, size: 20 })
      ]}),
      new Paragraph({ spacing: { after: 40 }, children: [
        new TextRun({ text: '  "model": "deepseek-chat",', font: { ascii: "Consolas", eastAsia: "Microsoft YaHei" }, size: 20 })
      ]}),
      new Paragraph({ spacing: { after: 40 }, children: [
        new TextRun({ text: '  "temperature": 0.7,', font: { ascii: "Consolas", eastAsia: "Microsoft YaHei" }, size: 20 })
      ]}),
      new Paragraph({ spacing: { after: 40 }, children: [
        new TextRun({ text: '  "maxTokens": 2048,', font: { ascii: "Consolas", eastAsia: "Microsoft YaHei" }, size: 20 })
      ]}),
      new Paragraph({ spacing: { after: 40 }, children: [
        new TextRun({ text: '  "maxContextRounds": 10,', font: { ascii: "Consolas", eastAsia: "Microsoft YaHei" }, size: 20 })
      ]}),
      new Paragraph({ spacing: { after: 40 }, children: [
        new TextRun({ text: '  "customRoles": [ ... ]', font: { ascii: "Consolas", eastAsia: "Microsoft YaHei" }, size: 20 })
      ]}),
      new Paragraph({ spacing: { after: 120 }, children: [
        new TextRun({ text: "}", font: { ascii: "Consolas", eastAsia: "Microsoft YaHei" }, size: 20 })
      ]}),

      new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("4.3  API Key 加密方案")] }),
      new Paragraph({ numbering: { reference: "bullets", level: 0 }, children: [
        new TextRun("加密算法：AES/CBC/PKCS5Padding")
      ]}),
      new Paragraph({ numbering: { reference: "bullets", level: 0 }, children: [
        new TextRun("密钥来源：基于设备信息生成固定密钥（确保同一设备可解密）")
      ]}),
      new Paragraph({ numbering: { reference: "bullets", level: 0 }, children: [
        new TextRun("存储格式：Base64 编码的密文 + IV 向量")
      ]}),
      new Paragraph({ numbering: { reference: "bullets", level: 0 }, children: [
        new TextRun("注意：此方案为轻量级保护，防止明文泄露，非高强度安全方案")
      ]}),

      // 5. 接口设计
      new Paragraph({ heading: HeadingLevel.HEADING_1, children: [new TextRun("5  接口设计")] }),

      new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("5.1  页面路由")] }),
      new Table({
        width: { size: 9026, type: WidthType.DXA },
        columnWidths: [1500, 2500, 5026],
        rows: [
          new TableRow({ cantSplit: true, children: [
            hCell("方法", 1500), hCell("路径", 2500), hCell("说明", 5026)
          ]}),
          new TableRow({ cantSplit: true, children: [
            dCell("GET", 1500), dCell("/", 2500),
            dCell("首页 - 对话主页面", 5026)
          ]}),
          new TableRow({ cantSplit: true, children: [
            dCell("GET", 1500), dCell("/settings", 2500),
            dCell("设置页面 - API 配置、参数配置", 5026)
          ]}),
        ]
      }),

      new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("5.2  API 接口")] }),
      new Table({
        width: { size: 9026, type: WidthType.DXA },
        columnWidths: [1000, 2200, 2200, 3626],
        rows: [
          new TableRow({ cantSplit: true, children: [
            hCell("方法", 1000), hCell("路径", 2200), hCell("模块", 2200), hCell("说明", 3626)
          ]}),
          new TableRow({ cantSplit: true, children: [
            dCell("POST", 1000), dCell("/api/chat/send", 2200), dCell("对话", 2200),
            dCell("发送消息，获取 AI 回复", 3626)
          ]}),
          new TableRow({ cantSplit: true, children: [
            dCell("GET", 1000), dCell("/api/sessions", 2200), dCell("会话", 2200),
            dCell("获取会话列表", 3626)
          ]}),
          new TableRow({ cantSplit: true, children: [
            dCell("POST", 1000), dCell("/api/sessions", 2200), dCell("会话", 2200),
            dCell("创建新会话", 3626)
          ]}),
          new TableRow({ cantSplit: true, children: [
            dCell("GET", 1000), dCell("/api/sessions/{id}", 2200), dCell("会话", 2200),
            dCell("获取会话详情", 3626)
          ]}),
          new TableRow({ cantSplit: true, children: [
            dCell("DELETE", 1000), dCell("/api/sessions/{id}", 2200), dCell("会话", 2200),
            dCell("删除会话", 3626)
          ]}),
          new TableRow({ cantSplit: true, children: [
            dCell("GET", 1000), dCell("/api/sessions/{id}/export", 2200), dCell("会话", 2200),
            dCell("导出对话记录", 3626)
          ]}),
          new TableRow({ cantSplit: true, children: [
            dCell("GET", 1000), dCell("/api/roles", 2200), dCell("角色", 2200),
            dCell("获取角色列表", 3626)
          ]}),
          new TableRow({ cantSplit: true, children: [
            dCell("POST", 1000), dCell("/api/roles", 2200), dCell("角色", 2200),
            dCell("创建自定义角色", 3626)
          ]}),
          new TableRow({ cantSplit: true, children: [
            dCell("GET", 1000), dCell("/api/config", 2200), dCell("配置", 2200),
            dCell("获取配置（不含敏感信息）", 3626)
          ]}),
          new TableRow({ cantSplit: true, children: [
            dCell("POST", 1000), dCell("/api/config", 2200), dCell("配置", 2200),
            dCell("保存配置", 3626)
          ]}),
        ]
      }),

      // 6. 关键技术方案
      new Paragraph({ heading: HeadingLevel.HEADING_1, children: [new TextRun("6  关键技术方案")] }),

      new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("6.1  AI 服务策略模式")] }),
      new Paragraph({ spacing: { after: 120 }, children: [
        new TextRun("使用策略模式封装不同 AI 服务的实现，上层业务代码依赖 AIService 接口，不依赖具体实现。通过配置动态选择使用哪种 AI 服务。")
      ]}),
      new Paragraph({ spacing: { after: 120 }, children: [
        new TextRun({ text: "优势：", bold: true }),
        new TextRun("1）新增 AI 服务只需实现接口，无需修改业务代码；2）Mock 模式可随时切换，便于开发测试；3）符合开闭原则")
      ]}),

      new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("6.2  多轮上下文管理")] }),
      new Paragraph({ spacing: { after: 120 }, children: [
        new TextRun("每次对话请求时，从会话中提取最近 N 轮消息，加上系统提示词（角色设定），组装成完整的 messages 数组发送给 API。N 的值由 maxContextRounds 配置项控制。")
      ]}),
      new Paragraph({ spacing: { after: 120 }, children: [
        new TextRun({ text: "消息组装顺序：", bold: true }),
        new TextRun("System Prompt（角色）→ 最近 N 轮历史消息 → 当前用户消息")
      ]}),

      new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("6.3  JSON 文件持久化")] }),
      new Paragraph({ numbering: { reference: "bullets", level: 0 }, children: [
        new TextRun("使用 Jackson 将对象序列化为 JSON 写入文件")
      ]}),
      new Paragraph({ numbering: { reference: "bullets", level: 0 }, children: [
        new TextRun("每次数据变更后立即写入文件，确保数据不丢失")
      ]}),
      new Paragraph({ numbering: { reference: "bullets", level: 0 }, children: [
        new TextRun("启动时从文件加载数据到内存，运行时操作内存数据")
      ]}),
      new Paragraph({ numbering: { reference: "bullets", level: 0 }, children: [
        new TextRun("文件锁机制防止并发写入（单用户场景风险低）")
      ]}),

      new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("6.4  前端交互方案")] }),
      new Paragraph({ spacing: { after: 120 }, children: [
        new TextRun("使用原生 JavaScript 的 fetch API 与后端交互，发送消息采用异步请求，等待期间显示加载动画。对话区域自动滚动到底部。")
      ]}),
      new Paragraph({ numbering: { reference: "bullets", level: 0 }, children: [
        new TextRun("Enter 发送消息，Shift+Enter 换行")
      ]}),
      new Paragraph({ numbering: { reference: "bullets", level: 0 }, children: [
        new TextRun("消息气泡区分用户和 AI，支持 Markdown 基础渲染")
      ]}),
      new Paragraph({ numbering: { reference: "bullets", level: 0 }, children: [
        new TextRun("响应式布局，适配不同屏幕宽度")
      ]}),

      // 7. 预设角色设计
      new Paragraph({ heading: HeadingLevel.HEADING_1, children: [new TextRun("7  预设角色设计")] }),
      new Table({
        width: { size: 9026, type: WidthType.DXA },
        columnWidths: [1500, 2000, 5526],
        rows: [
          new TableRow({ cantSplit: true, children: [
            hCell("角色ID", 1500), hCell("角色名称", 2000), hCell("系统提示词", 5526)
          ]}),
          new TableRow({ cantSplit: true, children: [
            dCell("general", 1500), dCell("通用助手", 2000),
            dCell("你是一个 helpful 的 AI 助手，用简洁明了的方式回答用户的问题。", 5526)
          ]}),
          new TableRow({ cantSplit: true, children: [
            dCell("coder", 1500), dCell("代码专家", 2000),
            dCell("你是一位资深软件工程师，擅长各种编程语言和算法。回答编程问题时请提供清晰的代码示例和详细解释。", 5526)
          ]}),
          new TableRow({ cantSplit: true, children: [
            dCell("translator", 1500), dCell("翻译官", 2000),
            dCell("你是一位专业翻译官，精通中英互译。用户输入中文请翻译成英文，输入英文请翻译成中文。翻译要准确、自然、地道。", 5526)
          ]}),
          new TableRow({ cantSplit: true, children: [
            dCell("writer", 1500), dCell("写作助手", 2000),
            dCell("你是一位写作助手，擅长各种文体的写作。请帮助用户润色文章、构思内容、优化表达。", 5526)
          ]}),
          new TableRow({ cantSplit: true, children: [
            dCell("interviewer", 1500), dCell("面试官", 2000),
            dCell("你是一位经验丰富的技术面试官。请针对用户指定的岗位/技术方向，逐题提问，评估回答质量并给出反馈。", 5526)
          ]}),
        ]
      }),

      // 8. 项目里程碑
      new Paragraph({ heading: HeadingLevel.HEADING_1, children: [new TextRun("8  实现计划与里程碑")] }),
      new Table({
        width: { size: 9026, type: WidthType.DXA },
        columnWidths: [800, 2200, 3526, 2500],
        rows: [
          new TableRow({ cantSplit: true, children: [
            hCell("阶段", 800), hCell("任务", 2200), hCell("交付物", 3526), hCell("验证标准", 2500)
          ]}),
          new TableRow({ cantSplit: true, children: [
            dCell("M1", 800), dCell("项目初始化", 2200),
            dCell("Maven 项目结构、Spring Boot 启动、Hello 页面", 3526),
            dCell("项目启动正常，访问首页成功", 2500)
          ]}),
          new TableRow({ cantSplit: true, children: [
            dCell("M2", 800), dCell("核心对话", 2200),
            dCell("AIService 接口、Mock 实现、对话接口、对话页面", 3526),
            dCell("能发送消息收到 Mock 回复", 2500)
          ]}),
          new TableRow({ cantSplit: true, children: [
            dCell("M3", 800), dCell("会话管理", 2200),
            dCell("会话存储、会话列表、多会话切换", 3526),
            dCell("支持多会话，历史记录持久化", 2500)
          ]}),
          new TableRow({ cantSplit: true, children: [
            dCell("M4", 800), dCell("角色系统", 2200),
            dCell("预设角色、自定义角色、角色切换", 3526),
            dCell("可切换角色，AI 回答风格变化", 2500)
          ]}),
          new TableRow({ cantSplit: true, children: [
            dCell("M5", 800), dCell("DeepSeek API", 2200),
            dCell("DeepSeek 实现、API 配置、加密存储", 3526),
            dCell("配置 API Key 后可调用真实 API", 2500)
          ]}),
          new TableRow({ cantSplit: true, children: [
            dCell("M6", 800), dCell("完善优化", 2200),
            dCell("导出功能、参数配置、界面优化、测试", 3526),
            dCell("P0/P1 功能全部完成，界面美观", 2500)
          ]}),
        ]
      }),
    ]
  }]
});

Packer.toBuffer(doc).then(buffer => {
  fs.writeFileSync("docs/03-方案论证与系统设计.docx", buffer);
  console.log("方案论证文档生成成功: docs/03-方案论证与系统设计.docx");
});
