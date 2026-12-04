const { Document, Packer, Paragraph, TextRun, Table, TableRow, TableCell,
        AlignmentType, LevelFormat, HeadingLevel, BorderStyle, WidthType,
        ShadingType, PageNumber, Header, Footer } = require('docx');
const fs = require('fs');

const border = { style: BorderStyle.SINGLE, size: 1, color: "CCCCCC" };
const borders = { top: border, bottom: border, left: border, right: border };
const cellMargins = { top: 80, bottom: 80, left: 120, right: 120 };

function headerCell(text, width) {
  return new TableCell({
    borders,
    width: { size: width, type: WidthType.DXA },
    shading: { fill: "2B579A", type: ShadingType.CLEAR },
    margins: cellMargins,
    children: [new Paragraph({
      children: [new TextRun({ text, bold: true, color: "FFFFFF", font: { eastAsia: "Microsoft YaHei", ascii: "Arial" }, size: 22 })]
    })]
  });
}

function dataCell(text, width) {
  return new TableCell({
    borders,
    width: { size: width, type: WidthType.DXA },
    margins: cellMargins,
    children: [new Paragraph({
      children: [new TextRun({ text, font: { eastAsia: "Microsoft YaHei", ascii: "Arial" }, size: 22 })]
    })]
  });
}

const doc = new Document({
  styles: {
    default: {
      document: {
        run: {
          font: { ascii: "Arial", hAnsi: "Arial", eastAsia: "Microsoft YaHei" },
          size: 24
        }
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
      { reference: "bullets",
        levels: [{ level: 0, format: LevelFormat.BULLET, text: "•", alignment: AlignmentType.LEFT,
          style: { paragraph: { indent: { left: 720, hanging: 360 } } } }] },
      { reference: "numbers",
        levels: [{ level: 0, format: LevelFormat.DECIMAL, text: "%1.", alignment: AlignmentType.LEFT,
          style: { paragraph: { indent: { left: 720, hanging: 360 } } } }] },
    ]
  },
  sections: [{
    properties: {
      page: {
        size: { width: 11906, height: 16838 },
        margin: { top: 1440, right: 1440, bottom: 1440, left: 1440 }
      }
    },
    headers: {
      default: new Header({
        children: [new Paragraph({
          alignment: AlignmentType.RIGHT,
          children: [new TextRun({ text: "AI 智能问答助手 - 需求分析文档", size: 18, color: "888888",
            font: { eastAsia: "Microsoft YaHei", ascii: "Arial" } })]
        })]
      })
    },
    footers: {
      default: new Footer({
        children: [new Paragraph({
          alignment: AlignmentType.CENTER,
          children: [
            new TextRun({ text: "第 ", size: 18, font: { eastAsia: "Microsoft YaHei", ascii: "Arial" } }),
            new TextRun({ children: [PageNumber.CURRENT], size: 18, font: { eastAsia: "Microsoft YaHei", ascii: "Arial" } }),
            new TextRun({ text: " 页", size: 18, font: { eastAsia: "Microsoft YaHei", ascii: "Arial" } })
          ]
        })]
      })
    },
    children: [
      // 标题
      new Paragraph({ alignment: AlignmentType.CENTER, spacing: { before: 600, after: 100 },
        children: [new TextRun({ text: "AI 智能问答助手", bold: true, size: 48, color: "2B579A",
          font: { eastAsia: "Microsoft YaHei", ascii: "Arial" } })] }),
      new Paragraph({ alignment: AlignmentType.CENTER, spacing: { after: 100 },
        children: [new TextRun({ text: "需求分析文档", bold: true, size: 36, color: "2E75B6",
          font: { eastAsia: "Microsoft YaHei", ascii: "Arial" } })] }),
      new Paragraph({ alignment: AlignmentType.CENTER, spacing: { after: 600 },
        children: [new TextRun({ text: "Java 课程结课作业", size: 24, color: "666666",
          font: { eastAsia: "Microsoft YaHei", ascii: "Arial" } })] }),

      // 版本信息表
      new Table({
        width: { size: 9026, type: WidthType.DXA },
        columnWidths: [2256, 2256, 2257, 2257],
        rows: [
          new TableRow({ cantSplit: true,
            children: [
              headerCell("文档版本", 2256),
              dataCell("V1.0", 2256),
              headerCell("创建日期", 2257),
              dataCell("2026-11-29", 2257),
            ]
          }),
          new TableRow({ cantSplit: true,
            children: [
              headerCell("项目名称", 2256),
              dataCell("AI 智能问答助手", 2256),
              headerCell("技术栈", 2257),
              dataCell("Java 8 + Spring Boot + DeepSeek API", 2257),
            ]
          }),
        ]
      }),

      // 1. 项目概述
      new Paragraph({ heading: HeadingLevel.HEADING_1, children: [new TextRun("1  项目概述")] }),

      new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("1.1  项目背景")] }),
      new Paragraph({ spacing: { after: 120 }, children: [
        new TextRun("随着大语言模型（LLM）技术的快速发展，AI 对话助手已成为人们获取信息、提升效率的重要工具。本项目旨在基于 Java 技术栈，开发一款 Web 版 AI 智能问答助手，通过调用 DeepSeek 大模型 API，实现多轮对话、角色设定、历史记录等功能，为用户提供便捷的智能问答服务。")
      ]}),
      new Paragraph({ spacing: { after: 120 }, children: [
        new TextRun("本项目作为 Java 课程的结课作业，采用「传统 Java 技术 + AI 前沿技术」相结合的方式，既巩固 Java Web 开发的基础知识，又探索 AI 大模型工程化编程的实践方法。")
      ]}),

      new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("1.2  项目目标")] }),
      new Paragraph({ numbering: { reference: "bullets", level: 0 }, children: [
        new TextRun("实现一个基于 Web 的 AI 智能问答助手，用户可通过浏览器与 AI 进行对话")
      ]}),
      new Paragraph({ numbering: { reference: "bullets", level: 0 }, children: [
        new TextRun("支持多轮对话上下文理解，保持对话连贯性")
      ]}),
      new Paragraph({ numbering: { reference: "bullets", level: 0 }, children: [
        new TextRun("支持多种 AI 角色设定（如通用助手、代码专家、翻译官等）")
      ]}),
      new Paragraph({ numbering: { reference: "bullets", level: 0 }, children: [
        new TextRun("支持对话历史的保存、查看和管理")
      ]}),
      new Paragraph({ numbering: { reference: "bullets", level: 0 }, children: [
        new TextRun("采用 AI 大模型工程化编程方法（SDD 规约 + AI Agent 辅助开发）")
      ]}),

      new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("1.3  项目范围")] }),
      new Table({
        width: { size: 9026, type: WidthType.DXA },
        columnWidths: [4513, 4513],
        rows: [
          new TableRow({ cantSplit: true,
            children: [
              headerCell("包含范围（In Scope）", 4513),
              headerCell("不包含范围（Out of Scope）", 4513),
            ]
          }),
          new TableRow({ cantSplit: true,
            children: [
              dataCell("Web 端对话界面", 4513),
              dataCell("移动端 App", 4513),
            ]
          }),
          new TableRow({ cantSplit: true,
            children: [
              dataCell("DeepSeek API 对接", 4513),
              dataCell("自研大模型训练", 4513),
            ]
          }),
          new TableRow({ cantSplit: true,
            children: [
              dataCell("多轮对话上下文管理", 4513),
              dataCell("语音输入/输出", 4513),
            ]
          }),
          new TableRow({ cantSplit: true,
            children: [
              dataCell("角色设定功能", 4513),
              dataCell("文件上传分析", 4513),
            ]
          }),
          new TableRow({ cantSplit: true,
            children: [
              dataCell("对话历史本地存储", 4513),
              dataCell("用户注册登录系统", 4513),
            ]
          }),
          new TableRow({ cantSplit: true,
            children: [
              dataCell("单用户本地使用", 4513),
              dataCell("多用户并发服务", 4513),
            ]
          }),
        ]
      }),

      // 2. 功能需求
      new Paragraph({ heading: HeadingLevel.HEADING_1, children: [new TextRun("2  功能需求")] }),

      new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("2.1  对话功能")] }),
      new Paragraph({ heading: HeadingLevel.HEADING_3, children: [new TextRun("2.1.1  发送消息")] }),
      new Paragraph({ numbering: { reference: "bullets", level: 0 }, children: [
        new TextRun("用户在输入框中输入问题，点击发送按钮或按回车提交")
      ]}),
      new Paragraph({ numbering: { reference: "bullets", level: 0 }, children: [
        new TextRun("系统将用户消息发送至 DeepSeek API，并等待响应")
      ]}),
      new Paragraph({ numbering: { reference: "bullets", level: 0 }, children: [
        new TextRun("AI 回复内容实时展示在对话区域中")
      ]}),
      new Paragraph({ numbering: { reference: "bullets", level: 0 }, children: [
        new TextRun("消息气泡区分用户和 AI，左侧为 AI 回复，右侧为用户消息")
      ]}),

      new Paragraph({ heading: HeadingLevel.HEADING_3, children: [new TextRun("2.1.2  多轮上下文对话")] }),
      new Paragraph({ numbering: { reference: "bullets", level: 0 }, children: [
        new TextRun("系统自动维护当前会话的对话历史上下文")
      ]}),
      new Paragraph({ numbering: { reference: "bullets", level: 0 }, children: [
        new TextRun("每次请求将历史对话一并发送给 API，确保 AI 理解上下文")
      ]}),
      new Paragraph({ numbering: { reference: "bullets", level: 0 }, children: [
        new TextRun("支持上下文轮数配置（默认保留最近 10 轮对话）")
      ]}),
      new Paragraph({ numbering: { reference: "bullets", level: 0 }, children: [
        new TextRun("当上下文超出 token 限制时，自动截断较早的对话")
      ]}),

      new Paragraph({ heading: HeadingLevel.HEADING_3, children: [new TextRun("2.1.3  新建会话")] }),
      new Paragraph({ numbering: { reference: "bullets", level: 0 }, children: [
        new TextRun("用户可创建新的对话会话，清空当前上下文")
      ]}),
      new Paragraph({ numbering: { reference: "bullets", level: 0 }, children: [
        new TextRun("每个会话独立保存对话记录")
      ]}),

      new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("2.2  角色设定功能")] }),
      new Paragraph({ heading: HeadingLevel.HEADING_3, children: [new TextRun("2.2.1  预设角色")] }),
      new Paragraph({ numbering: { reference: "bullets", level: 0 }, children: [
        new TextRun("系统内置多个预设角色：通用助手、代码专家、翻译官、写作助手、面试官")
      ]}),
      new Paragraph({ numbering: { reference: "bullets", level: 0 }, children: [
        new TextRun("每个角色有对应的系统提示词（System Prompt），定义 AI 的行为风格")
      ]}),
      new Paragraph({ numbering: { reference: "bullets", level: 0 }, children: [
        new TextRun("用户可在对话开始前或对话中切换角色")
      ]}),

      new Paragraph({ heading: HeadingLevel.HEADING_3, children: [new TextRun("2.2.2  自定义角色")] }),
      new Paragraph({ numbering: { reference: "bullets", level: 0 }, children: [
        new TextRun("用户可自定义角色名称和系统提示词")
      ]}),
      new Paragraph({ numbering: { reference: "bullets", level: 0 }, children: [
        new TextRun("自定义角色保存到本地配置，下次启动仍可用")
      ]}),

      new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("2.3  历史记录功能")] }),
      new Paragraph({ heading: HeadingLevel.HEADING_3, children: [new TextRun("2.3.1  历史会话列表")] }),
      new Paragraph({ numbering: { reference: "bullets", level: 0 }, children: [
        new TextRun("左侧边栏展示所有历史会话列表")
      ]}),
      new Paragraph({ numbering: { reference: "bullets", level: 0 }, children: [
        new TextRun("每条会话显示标题（首条消息摘要）和时间")
      ]}),
      new Paragraph({ numbering: { reference: "bullets", level: 0 }, children: [
        new TextRun("点击会话可切换查看对应对话内容")
      ]}),

      new Paragraph({ heading: HeadingLevel.HEADING_3, children: [new TextRun("2.3.2  会话管理")] }),
      new Paragraph({ numbering: { reference: "bullets", level: 0 }, children: [
        new TextRun("支持删除单个会话")
      ]}),
      new Paragraph({ numbering: { reference: "bullets", level: 0 }, children: [
        new TextRun("支持清空所有历史记录")
      ]}),
      new Paragraph({ numbering: { reference: "bullets", level: 0 }, children: [
        new TextRun("支持导出对话记录为文本文件")
      ]}),

      new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("2.4  系统配置功能")] }),
      new Paragraph({ heading: HeadingLevel.HEADING_3, children: [new TextRun("2.4.1  API 配置")] }),
      new Paragraph({ numbering: { reference: "bullets", level: 0 }, children: [
        new TextRun("用户可配置 DeepSeek API Key")
      ]}),
      new Paragraph({ numbering: { reference: "bullets", level: 0 }, children: [
        new TextRun("支持配置 API Base URL（兼容其他 OpenAI 格式 API）")
      ]}),
      new Paragraph({ numbering: { reference: "bullets", level: 0 }, children: [
        new TextRun("API Key 加密存储在本地配置文件中")
      ]}),

      new Paragraph({ heading: HeadingLevel.HEADING_3, children: [new TextRun("2.4.2  模型参数配置")] }),
      new Paragraph({ numbering: { reference: "bullets", level: 0 }, children: [
        new TextRun("可选择模型版本（如 deepseek-chat）")
      ]}),
      new Paragraph({ numbering: { reference: "bullets", level: 0 }, children: [
        new TextRun("可调节 temperature（温度）参数，控制回复随机性")
      ]}),
      new Paragraph({ numbering: { reference: "bullets", level: 0 }, children: [
        new TextRun("可设置 max_tokens（最大输出长度）")
      ]}),

      new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("2.5  Mock 模式")] }),
      new Paragraph({ numbering: { reference: "bullets", level: 0 }, children: [
        new TextRun("当未配置 API Key 或网络不可用时，自动切换为 Mock 模式")
      ]}),
      new Paragraph({ numbering: { reference: "bullets", level: 0 }, children: [
        new TextRun("Mock 模式下返回模拟回复，确保系统可演示和测试")
      ]}),
      new Paragraph({ numbering: { reference: "bullets", level: 0 }, children: [
        new TextRun("Mock 回复包含随机延迟，模拟真实 API 响应体验")
      ]}),

      // 功能需求汇总表
      new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("2.6  功能需求汇总")] }),
      new Table({
        width: { size: 9026, type: WidthType.DXA },
        columnWidths: [800, 2000, 3626, 1200, 1400],
        rows: [
          new TableRow({ cantSplit: true,
            children: [
              headerCell("编号", 800),
              headerCell("功能模块", 2000),
              headerCell("功能描述", 3626),
              headerCell("优先级", 1200),
              headerCell("状态", 1400),
            ]
          }),
          new TableRow({ cantSplit: true, children: [
            dataCell("FR-001", 800), dataCell("发送消息", 2000),
            dataCell("用户输入问题并发送，获取 AI 回复", 3626),
            dataCell("P0 - 必须", 1200), dataCell("待开发", 1400)
          ]}),
          new TableRow({ cantSplit: true, children: [
            dataCell("FR-002", 800), dataCell("多轮对话", 2000),
            dataCell("维护对话上下文，支持多轮连贯对话", 3626),
            dataCell("P0 - 必须", 1200), dataCell("待开发", 1400)
          ]}),
          new TableRow({ cantSplit: true, children: [
            dataCell("FR-003", 800), dataCell("新建会话", 2000),
            dataCell("创建新对话，清空上下文", 3626),
            dataCell("P1 - 重要", 1200), dataCell("待开发", 1400)
          ]}),
          new TableRow({ cantSplit: true, children: [
            dataCell("FR-004", 800), dataCell("预设角色", 2000),
            dataCell("内置多种 AI 角色，切换不同对话风格", 3626),
            dataCell("P1 - 重要", 1200), dataCell("待开发", 1400)
          ]}),
          new TableRow({ cantSplit: true, children: [
            dataCell("FR-005", 800), dataCell("自定义角色", 2000),
            dataCell("用户自定义角色和系统提示词", 3626),
            dataCell("P2 - 一般", 1200), dataCell("待开发", 1400)
          ]}),
          new TableRow({ cantSplit: true, children: [
            dataCell("FR-006", 800), dataCell("历史列表", 2000),
            dataCell("查看所有历史会话", 3626),
            dataCell("P1 - 重要", 1200), dataCell("待开发", 1400)
          ]}),
          new TableRow({ cantSplit: true, children: [
            dataCell("FR-007", 800), dataCell("会话管理", 2000),
            dataCell("删除会话、清空历史、导出对话", 3626),
            dataCell("P2 - 一般", 1200), dataCell("待开发", 1400)
          ]}),
          new TableRow({ cantSplit: true, children: [
            dataCell("FR-008", 800), dataCell("API 配置", 2000),
            dataCell("配置 API Key 和 Base URL", 3626),
            dataCell("P0 - 必须", 1200), dataCell("待开发", 1400)
          ]}),
          new TableRow({ cantSplit: true, children: [
            dataCell("FR-009", 800), dataCell("参数配置", 2000),
            dataCell("调节模型参数（temperature、max_tokens）", 3626),
            dataCell("P2 - 一般", 1200), dataCell("待开发", 1400)
          ]}),
          new TableRow({ cantSplit: true, children: [
            dataCell("FR-010", 800), dataCell("Mock 模式", 2000),
            dataCell("无 API 时模拟对话，支持演示", 3626),
            dataCell("P1 - 重要", 1200), dataCell("待开发", 1400)
          ]}),
        ]
      }),

      // 3. 非功能需求
      new Paragraph({ heading: HeadingLevel.HEADING_1, children: [new TextRun("3  非功能需求")] }),

      new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("3.1  性能需求")] }),
      new Table({
        width: { size: 9026, type: WidthType.DXA },
        columnWidths: [1500, 5026, 2500],
        rows: [
          new TableRow({ cantSplit: true, children: [
            headerCell("指标", 1500), headerCell("要求", 5026), headerCell("说明", 2500)
          ]}),
          new TableRow({ cantSplit: true, children: [
            dataCell("响应时间", 1500),
            dataCell("首字响应时间 ≤ 3 秒（网络正常情况下）", 5026),
            dataCell("取决于 API 响应速度", 2500)
          ]}),
          new TableRow({ cantSplit: true, children: [
            dataCell("页面加载", 1500),
            dataCell("首屏加载时间 ≤ 2 秒", 5026),
            dataCell("本地 Web 服务", 2500)
          ]}),
          new TableRow({ cantSplit: true, children: [
            dataCell("并发能力", 1500),
            dataCell("支持单用户同时 1 个对话会话", 5026),
            dataCell("单用户本地使用", 2500)
          ]}),
          new TableRow({ cantSplit: true, children: [
            dataCell("历史加载", 1500),
            dataCell("加载 50 条历史会话时间 ≤ 1 秒", 5026),
            dataCell("本地 JSON 文件存储", 2500)
          ]}),
        ]
      }),

      new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("3.2  安全需求")] }),
      new Paragraph({ numbering: { reference: "bullets", level: 0 }, children: [
        new TextRun("API Key 加密存储：用户的 API Key 不得以明文形式存储，需使用对称加密算法加密后保存")
      ]}),
      new Paragraph({ numbering: { reference: "bullets", level: 0 }, children: [
        new TextRun("输入校验：对用户输入的内容进行长度限制和特殊字符处理，防止注入攻击")
      ]}),
      new Paragraph({ numbering: { reference: "bullets", level: 0 }, children: [
        new TextRun("本地数据安全：对话历史保存在本地，不上传至第三方服务器（除 API 请求本身）")
      ]}),
      new Paragraph({ numbering: { reference: "bullets", level: 0 }, children: [
        new TextRun("XSS 防护：前端渲染 AI 回复时进行 HTML 转义，防止跨站脚本攻击")
      ]}),

      new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("3.3  可用性需求")] }),
      new Paragraph({ numbering: { reference: "bullets", level: 0 }, children: [
        new TextRun("界面简洁直观，用户无需培训即可使用")
      ]}),
      new Paragraph({ numbering: { reference: "bullets", level: 0 }, children: [
        new TextRun("支持快捷键操作（Enter 发送、Ctrl+N 新建会话等）")
      ]}),
      new Paragraph({ numbering: { reference: "bullets", level: 0 }, children: [
        new TextRun("加载状态有明确提示，用户知道系统正在处理")
      ]}),
      new Paragraph({ numbering: { reference: "bullets", level: 0 }, children: [
        new TextRun("错误友好提示，API 调用失败时给出清晰的错误信息")
      ]}),

      new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("3.4  兼容性需求")] }),
      new Table({
        width: { size: 9026, type: WidthType.DXA },
        columnWidths: [2000, 7026],
        rows: [
          new TableRow({ cantSplit: true, children: [
            headerCell("项目", 2000), headerCell("要求", 7026)
          ]}),
          new TableRow({ cantSplit: true, children: [
            dataCell("Java 版本", 2000), dataCell("Java 8 及以上", 7026)
          ]}),
          new TableRow({ cantSplit: true, children: [
            dataCell("操作系统", 2000), dataCell("Windows / macOS / Linux 跨平台兼容", 7026)
          ]}),
          new TableRow({ cantSplit: true, children: [
            dataCell("浏览器支持", 2000), dataCell("Chrome 90+、Firefox 88+、Edge 90+、Safari 14+", 7026)
          ]}),
          new TableRow({ cantSplit: true, children: [
            dataCell("屏幕分辨率", 2000), dataCell("最低 1280×720，推荐 1920×1080", 7026)
          ]}),
          new TableRow({ cantSplit: true, children: [
            dataCell("API 兼容", 2000), dataCell("兼容 OpenAI 格式的 Chat Completions API", 7026)
          ]}),
        ]
      }),

      new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("3.5  可维护性需求")] }),
      new Paragraph({ numbering: { reference: "bullets", level: 0 }, children: [
        new TextRun("代码结构清晰，采用 MVC 分层架构")
      ]}),
      new Paragraph({ numbering: { reference: "bullets", level: 0 }, children: [
        new TextRun("关键代码有注释说明")
      ]}),
      new Paragraph({ numbering: { reference: "bullets", level: 0 }, children: [
        new TextRun("配置与代码分离，API 地址、模型参数等可通过配置文件修改")
      ]}),
      new Paragraph({ numbering: { reference: "bullets", level: 0 }, children: [
        new TextRun("模块化设计，AI 服务层可替换为其他大模型 API")
      ]}),

      // 4. 用户角色
      new Paragraph({ heading: HeadingLevel.HEADING_1, children: [new TextRun("4  用户角色分析")] }),
      new Table({
        width: { size: 9026, type: WidthType.DXA },
        columnWidths: [1500, 2500, 5026],
        rows: [
          new TableRow({ cantSplit: true, children: [
            headerCell("角色", 1500), headerCell("描述", 2500), headerCell("主要操作", 5026)
          ]}),
          new TableRow({ cantSplit: true, children: [
            dataCell("普通用户", 1500),
            dataCell("使用问答助手的终端用户", 2500),
            dataCell("发送消息、切换角色、查看历史、管理会话、配置 API", 5026)
          ]}),
          new TableRow({ cantSplit: true, children: [
            dataCell("开发者", 1500),
            dataCell("维护和扩展系统的开发人员", 2500),
            dataCell("添加新角色、修改参数、扩展 API 对接、优化界面", 5026)
          ]}),
        ]
      }),

      // 5. 开发约束
      new Paragraph({ heading: HeadingLevel.HEADING_1, children: [new TextRun("5  开发约束与假设")] }),

      new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("5.1  技术约束")] }),
      new Paragraph({ numbering: { reference: "bullets", level: 0 }, children: [
        new TextRun("后端语言：Java 8")
      ]}),
      new Paragraph({ numbering: { reference: "bullets", level: 0 }, children: [
        new TextRun("Web 框架：Spring Boot 2.7.x（最后一个支持 Java 8 的版本）")
      ]}),
      new Paragraph({ numbering: { reference: "bullets", level: 0 }, children: [
        new TextRun("前端模板：Thymeleaf + 原生 HTML/CSS/JavaScript")
      ]}),
      new Paragraph({ numbering: { reference: "bullets", level: 0 }, children: [
        new TextRun("数据存储：本地 JSON 文件（轻量级，无需数据库）")
      ]}),
      new Paragraph({ numbering: { reference: "bullets", level: 0 }, children: [
        new TextRun("构建工具：Maven")
      ]}),

      new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("5.2  业务假设")] }),
      new Paragraph({ numbering: { reference: "bullets", level: 0 }, children: [
        new TextRun("用户已拥有 DeepSeek API Key 或可使用 Mock 模式")
      ]}),
      new Paragraph({ numbering: { reference: "bullets", level: 0 }, children: [
        new TextRun("用户的网络环境可访问 DeepSeek API（或配置代理）")
      ]}),
      new Paragraph({ numbering: { reference: "bullets", level: 0 }, children: [
        new TextRun("系统为单用户本地使用，不涉及多用户权限管理")
      ]}),
      new Paragraph({ numbering: { reference: "bullets", level: 0 }, children: [
        new TextRun("对话数据量在合理范围内（单用户历史会话 ≤ 100 条）")
      ]}),
    ]
  }]
});

Packer.toBuffer(doc).then(buffer => {
  fs.writeFileSync("docs/01-需求分析文档.docx", buffer);
  console.log("需求分析文档生成成功: docs/01-需求分析文档.docx");
});
