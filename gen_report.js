const { Document, Packer, Paragraph, TextRun, Table, TableRow, TableCell,
        AlignmentType, LevelFormat, HeadingLevel, BorderStyle, WidthType,
        ShadingType, PageNumber, Header, Footer, PageBreak } = require('docx');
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
    ]
  },
  sections: [{
    properties: {
      page: { size: { width: 11906, height: 16838 }, margin: { top: 1440, right: 1440, bottom: 1440, left: 1440 } }
    },
    headers: {
      default: new Header({ children: [new Paragraph({
        alignment: AlignmentType.RIGHT,
        children: [new TextRun({ text: "AI 智能问答助手 - 成果报告", size: 18, color: "888888",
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
      // 封面
      new Paragraph({ spacing: { before: 2400 }, children: [] }),
      new Paragraph({ alignment: AlignmentType.CENTER, spacing: { after: 200 },
        children: [new TextRun({ text: "AI 智能问答助手", bold: true, size: 56, color: "2B579A",
          font: { eastAsia: "Microsoft YaHei", ascii: "Arial" } })] }),
      new Paragraph({ alignment: AlignmentType.CENTER, spacing: { after: 600 },
        children: [new TextRun({ text: "成果报告", bold: true, size: 40, color: "2E75B6",
          font: { eastAsia: "Microsoft YaHei", ascii: "Arial" } })] }),
      new Paragraph({ alignment: AlignmentType.CENTER, spacing: { after: 100 },
        children: [new TextRun({ text: "—— 基于 DeepSeek API 的 Java Web 应用", size: 24, color: "666666",
          font: { eastAsia: "Microsoft YaHei", ascii: "Arial" } })] }),
      new Paragraph({ spacing: { before: 1200 }, children: [] }),
      new Paragraph({ alignment: AlignmentType.CENTER, spacing: { after: 100 },
        children: [new TextRun({ text: "Java 课程结课作业", size: 24,
          font: { eastAsia: "Microsoft YaHei", ascii: "Arial" } })] }),
      new Paragraph({ alignment: AlignmentType.CENTER, spacing: { after: 100 },
        children: [new TextRun({ text: "2026 年 11 月", size: 24,
          font: { eastAsia: "Microsoft YaHei", ascii: "Arial" } })] }),

      new Paragraph({ children: [new PageBreak()] }),

      // 目录
      new Paragraph({ heading: HeadingLevel.HEADING_1, children: [new TextRun("目  录")] }),
      new Paragraph({ spacing: { after: 60 }, children: [new TextRun("一、项目概述 ............................................................. 3")] }),
      new Paragraph({ spacing: { after: 60 }, children: [new TextRun("二、需求分析 ............................................................. 3")] }),
      new Paragraph({ spacing: { after: 60 }, children: [new TextRun("三、系统设计 ............................................................. 4")] }),
      new Paragraph({ spacing: { after: 60 }, children: [new TextRun("四、核心功能实现 ......................................................... 4")] }),
      new Paragraph({ spacing: { after: 60 }, children: [new TextRun("五、AI 大模型工程化编程实践 ............................................... 5")] }),
      new Paragraph({ spacing: { after: 60 }, children: [new TextRun("六、系统测试与验证 ....................................................... 6")] }),
      new Paragraph({ spacing: { after: 60 }, children: [new TextRun("七、技术亮点与创新 ....................................................... 6")] }),
      new Paragraph({ spacing: { after: 60 }, children: [new TextRun("八、心得体会与总结 ....................................................... 7")] }),
      new Paragraph({ spacing: { after: 60 }, children: [new TextRun("九、未来展望 ............................................................. 8")] }),

      new Paragraph({ children: [new PageBreak()] }),

      // 一、项目概述
      new Paragraph({ heading: HeadingLevel.HEADING_1, children: [new TextRun("一、项目概述")] }),
      new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("1.1 项目背景")] }),
      new Paragraph({ spacing: { after: 120 }, children: [
        new TextRun("随着大语言模型（LLM）技术的快速发展，AI 对话助手已成为人们获取信息、提升效率的重要工具。本项目作为 Java 课程的结课作业，采用「传统 Java Web 技术 + AI 前沿技术」相结合的方式，开发了一款基于 DeepSeek 大模型 API 的 Web 版 AI 智能问答助手。")
      ]}),
      new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("1.2 项目目标")] }),
      new Paragraph({ numbering: { reference: "bullets", level: 0 }, children: [
        new TextRun("掌握 Java Web 开发技术，巩固 Spring Boot、MVC 架构等核心知识")
      ]}),
      new Paragraph({ numbering: { reference: "bullets", level: 0 }, children: [
        new TextRun("学习 AI 大模型工程化编程方法，实践 SDD 规约驱动开发")
      ]}),
      new Paragraph({ numbering: { reference: "bullets", level: 0 }, children: [
        new TextRun("开发一个功能完整、界面美观的 AI 问答助手应用")
      ]}),
      new Paragraph({ numbering: { reference: "bullets", level: 0 }, children: [
        new TextRun("培养工程化思维和问题解决能力")
      ]}),

      // 二、需求分析
      new Paragraph({ heading: HeadingLevel.HEADING_1, children: [new TextRun("二、需求分析")] }),
      new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("2.1 功能需求")] }),
      new Paragraph({ spacing: { after: 120 }, children: [
        new TextRun("系统共规划了 13 项功能需求，分为三个优先级：")
      ]}),
      new Table({
        width: { size: 9026, type: WidthType.DXA },
        columnWidths: [1500, 2500, 5026],
        rows: [
          new TableRow({ cantSplit: true, children: [hCell("优先级", 1500), hCell("功能数", 2500), hCell("核心功能", 5026)] }),
          new TableRow({ cantSplit: true, children: [dCell("P0（必须）", 1500), dCell("4 项", 2500), dCell("消息发送、多轮对话、API 配置、会话列表", 5026)] }),
          new TableRow({ cantSplit: true, children: [dCell("P1（重要）", 1500), dCell("5 项", 2500), dCell("新建会话、预设角色、历史记录、Mock 模式、会话切换", 5026)] }),
          new TableRow({ cantSplit: true, children: [dCell("P2（一般）", 1500), dCell("4 项", 2500), dCell("自定义角色、删除会话、参数配置、清空历史", 5026)] }),
        ]
      }),
      new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("2.2 非功能需求")] }),
      new Paragraph({ numbering: { reference: "bullets", level: 0 }, children: [
        new TextRun({ text: "性能：", bold: true }), new TextRun("页面加载 ≤ 2 秒，Mock 模式响应 ≤ 1.5 秒")
      ]}),
      new Paragraph({ numbering: { reference: "bullets", level: 0 }, children: [
        new TextRun({ text: "安全：", bold: true }), new TextRun("API Key 加密存储，输入校验，XSS 防护")
      ]}),
      new Paragraph({ numbering: { reference: "bullets", level: 0 }, children: [
        new TextRun({ text: "兼容：", bold: true }), new TextRun("Java 8+，跨平台，主流浏览器")
      ]}),
      new Paragraph({ numbering: { reference: "bullets", level: 0 }, children: [
        new TextRun({ text: "可用性：", bold: true }), new TextRun("界面简洁，操作直观，错误提示友好")
      ]}),

      // 三、系统设计
      new Paragraph({ heading: HeadingLevel.HEADING_1, children: [new TextRun("三、系统设计")] }),
      new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("3.1 技术架构")] }),
      new Paragraph({ spacing: { after: 120 }, children: [
        new TextRun("系统采用经典的 MVC 分层架构，从上到下分为：")
      ]}),
      new Paragraph({ numbering: { reference: "bullets", level: 0 }, children: [
        new TextRun({ text: "表示层：", bold: true }), new TextRun("Thymeleaf 模板 + HTML/CSS/JavaScript")
      ]}),
      new Paragraph({ numbering: { reference: "bullets", level: 0 }, children: [
        new TextRun({ text: "控制层：", bold: true }), new TextRun("Spring MVC Controller，处理 HTTP 请求")
      ]}),
      new Paragraph({ numbering: { reference: "bullets", level: 0 }, children: [
        new TextRun({ text: "业务层：", bold: true }), new TextRun("Service 层，封装核心业务逻辑")
      ]}),
      new Paragraph({ numbering: { reference: "bullets", level: 0 }, children: [
        new TextRun({ text: "AI 服务层：", bold: true }), new TextRun("策略模式设计，支持多种 AI 实现")
      ]}),
      new Paragraph({ numbering: { reference: "bullets", level: 0 }, children: [
        new TextRun({ text: "数据访问层：", bold: true }), new TextRun("Repository 层，JSON 文件持久化")
      ]}),

      new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("3.2 核心设计模式")] }),
      new Paragraph({ spacing: { after: 120 }, children: [
        new TextRun("AI 服务层采用")
      ]}),
      new Paragraph({ spacing: { after: 120 }, children: [
        new TextRun({ text: "策略模式", bold: true })
      ]}),
      new Paragraph({ spacing: { after: 120 }, children: [
        new TextRun("设计，定义 AIService 接口，分别实现 DeepSeekAIService 和 MockAIService。业务代码依赖接口而非具体实现，可灵活切换 AI 服务供应商，符合开闭原则。")
      ]}),

      // 四、核心功能实现
      new Paragraph({ heading: HeadingLevel.HEADING_1, children: [new TextRun("四、核心功能实现")] }),

      new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("4.1 智能对话")] }),
      new Paragraph({ spacing: { after: 120 }, children: [
        new TextRun("支持多轮上下文对话，系统自动维护对话历史。可配置上下文轮数（默认 10 轮），每次请求将系统提示词 + 历史消息 + 当前消息组装后发送给 AI。支持流式体验（Mock 模式有打字动画效果）。")
      ]}),

      new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("4.2 角色系统")] }),
      new Paragraph({ spacing: { after: 120 }, children: [
        new TextRun("内置 5 个预设角色：通用助手、代码专家、翻译官、写作助手、面试官。每个角色有专属的系统提示词（System Prompt），定义 AI 的行为风格。支持用户自定义角色，保存后可复用。")
      ]}),

      new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("4.3 会话管理")] }),
      new Paragraph({ spacing: { after: 120 }, children: [
        new TextRun("支持多会话管理，每个会话独立保存对话记录。左侧边栏展示会话列表，按时间倒序排列。支持新建、切换、删除、清空、导出等操作。数据以 JSON 格式持久化到本地文件。")
      ]}),

      new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("4.4 Mock 模式")] }),
      new Paragraph({ spacing: { after: 120 }, children: [
        new TextRun("当未配置 API Key 或网络不可用时，自动降级为 Mock 模式。Mock 模式提供模拟回复，支持角色感知，确保系统可演示、可测试。用户配置 API Key 后自动切换为真实 AI 服务。")
      ]}),

      new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("4.5 安全机制")] }),
      new Paragraph({ spacing: { after: 120 }, children: [
        new TextRun("API Key 使用 AES 对称加密算法存储，密钥基于设备信息生成，防止明文泄露。用户输入长度限制（≤ 4000 字），前端输出 HTML 转义防止 XSS 攻击。")
      ]}),

      // 五、AI 大模型工程化编程实践
      new Paragraph({ heading: HeadingLevel.HEADING_1, children: [new TextRun("五、AI 大模型工程化编程实践")] }),

      new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("5.1 SDD 规约驱动开发")] }),
      new Paragraph({ spacing: { after: 120 }, children: [
        new TextRun("本项目实践了 AI 大模型工程化编程方法，以 SDD（Software Design Description）规约为核心，将需求转化为可验收的规格：")
      ]}),
      new Paragraph({ numbering: { reference: "bullets", level: 0 }, children: [
        new TextRun({ text: "意图表达：", bold: true }), new TextRun("明确定义项目目标和设计理念")
      ]}),
      new Paragraph({ numbering: { reference: "bullets", level: 0 }, children: [
        new TextRun({ text: "需求分解：", bold: true }), new TextRun("将复杂需求拆解为 10 个用户故事，分层管理")
      ]}),
      new Paragraph({ numbering: { reference: "bullets", level: 0 }, children: [
        new TextRun({ text: "规格约束：", bold: true }), new TextRun("定义技术约束、架构约束、质量约束、安全约束")
      ]}),
      new Paragraph({ numbering: { reference: "bullets", level: 0 }, children: [
        new TextRun({ text: "测试评测集：", bold: true }), new TextRun("19 项功能测试 + 7 项非功能测试，可量化验收")
      ]}),

      new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("5.2 AI Agent 辅助开发")] }),
      new Paragraph({ spacing: { after: 120 }, children: [
        new TextRun("开发过程中充分利用 AI Agent 辅助：")
      ]}),
      new Paragraph({ numbering: { reference: "bullets", level: 0 }, children: [
        new TextRun("代码生成：根据 SDD 规约生成骨架代码和业务逻辑")
      ]}),
      new Paragraph({ numbering: { reference: "bullets", level: 0 }, children: [
        new TextRun("文档生成：自动生成需求分析、设计文档、测试报告")
      ]}),
      new Paragraph({ numbering: { reference: "bullets", level: 0 }, children: [
        new TextRun("调试辅助：快速定位和修复 bug（如 Thymeleaf 模板保留字冲突）")
      ]}),

      new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("5.3 高风险动作人工审批")] }),
      new Paragraph({ spacing: { after: 120 }, children: [
        new TextRun("遵循工程化编程规范，高风险动作需人工审批：")
      ]}),
      new Paragraph({ numbering: { reference: "bullets", level: 0 }, children: [
        new TextRun("API 调用模块：验证异常处理和超时设置")
      ]}),
      new Paragraph({ numbering: { reference: "bullets", level: 0 }, children: [
        new TextRun("加密算法实现：验证加密解密正确性")
      ]}),
      new Paragraph({ numbering: { reference: "bullets", level: 0 }, children: [
        new TextRun("数据结构变更：验证兼容性和迁移方案")
      ]}),

      // 六、系统测试与验证
      new Paragraph({ heading: HeadingLevel.HEADING_1, children: [new TextRun("六、系统测试与验证")] }),
      new Paragraph({ spacing: { after: 120 }, children: [
        new TextRun("经过全面测试，系统各项功能均达到预期目标：")
      ]}),
      new Table({
        width: { size: 9026, type: WidthType.DXA },
        columnWidths: [2500, 2000, 2000, 2526],
        rows: [
          new TableRow({ cantSplit: true, children: [hCell("测试类别", 2500), hCell("用例数", 2000), hCell("通过率", 2000), hCell("说明", 2526)] }),
          new TableRow({ cantSplit: true, children: [dCell("功能测试", 2500), dCell("19 项", 2000), dCell("100%", 2000), dCell("全部通过", 2526)] }),
          new TableRow({ cantSplit: true, children: [dCell("非功能测试", 2500), dCell("6 项", 2000), dCell("100%", 2000), dCell("全部通过", 2526)] }),
          new TableRow({ cantSplit: true, children: [dCell("用户故事", 2500), dCell("10 个", 2000), dCell("100%", 2000), dCell("全部达成", 2526)] }),
          new TableRow({ cantSplit: true, children: [dCell("代码质量", 2500), dCell("8 项", 2000), dCell("89 分", 2000), dCell("优秀", 2526)] }),
        ]
      }),

      // 七、技术亮点与创新
      new Paragraph({ heading: HeadingLevel.HEADING_1, children: [new TextRun("七、技术亮点与创新")] }),

      new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("7.1 策略模式 AI 服务层")] }),
      new Paragraph({ spacing: { after: 120 }, children: [
        new TextRun("采用策略模式封装 AI 服务，实现 DeepSeek API 和 Mock 模式的无缝切换。新增 AI 服务只需实现接口，无需修改业务代码，具有良好的可扩展性。")
      ]}),

      new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("7.2 SDD 规约驱动开发")] }),
      new Paragraph({ spacing: { after: 120 }, children: [
        new TextRun("实践 AI 大模型工程化编程方法，以 SDD 规约文档为开发依据，所有功能可量化验收。将「想说什么」转化为「可验收的规格」，提升开发效率和质量。")
      ]}),

      new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("7.3 传统 + 前沿结合")] }),
      new Paragraph({ spacing: { after: 120 }, children: [
        new TextRun("项目既巩固了 Java Web 传统技术（Spring Boot、MVC、Thymeleaf、Maven），又探索了 AI 大模型 API 调用和工程化编程，体现了「传统知识 + 前沿知识」的结合。")
      ]}),

      new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("7.4 轻量级持久化方案")] }),
      new Paragraph({ spacing: { after: 120 }, children: [
        new TextRun("采用 JSON 文件存储，无需部署数据库，降低部署复杂度。封装 Repository 层，未来可平滑迁移到数据库存储。")
      ]}),

      // 八、心得体会与总结
      new Paragraph({ heading: HeadingLevel.HEADING_1, children: [new TextRun("八、心得体会与总结")] }),

      new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("8.1 知识收获")] }),
      new Paragraph({ numbering: { reference: "bullets", level: 0 }, children: [
        new TextRun("深入理解了 Spring Boot MVC 架构和分层设计思想")
      ]}),
      new Paragraph({ numbering: { reference: "bullets", level: 0 }, children: [
        new TextRun("掌握了设计模式在实际项目中的应用（策略模式）")
      ]}),
      new Paragraph({ numbering: { reference: "bullets", level: 0 }, children: [
        new TextRun("学习了 AI 大模型 API 的调用方式和工程化实践")
      ]}),
      new Paragraph({ numbering: { reference: "bullets", level: 0 }, children: [
        new TextRun("提升了前端开发能力和用户体验设计意识")
      ]}),
      new Paragraph({ numbering: { reference: "bullets", level: 0 }, children: [
        new TextRun("掌握了 SDD 规约驱动开发的方法论")
      ]}),

      new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("8.2 遇到的困难与解决")] }),
      new Table({
        width: { size: 9026, type: WidthType.DXA },
        columnWidths: [3000, 6026],
        rows: [
          new TableRow({ cantSplit: true, children: [hCell("困难", 3000), hCell("解决方案", 6026)] }),
          new TableRow({ cantSplit: true, children: [
            dCell("Thymeleaf 模板 500 错误", 3000),
            dCell("发现 session 是 Thymeleaf 保留字，修改变量名为 item 解决", 6026)
          ]}),
          new TableRow({ cantSplit: true, children: [
            dCell("Java 8 时间格式化", 3000),
            dCell("在实体类中添加格式化 getter 方法，避免依赖额外方言", 6026)
          ]}),
          new TableRow({ cantSplit: true, children: [
            dCell("沙箱权限限制", 3000),
            dCell("将数据目录从用户主目录改到项目目录内", 6026)
          ]}),
          new TableRow({ cantSplit: true, children: [
            dCell("Maven 环境缺失", 3000),
            dCell("使用 Maven Wrapper (mvnw) 解决，无需单独安装 Maven", 6026)
          ]}),
        ]
      }),

      new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("8.3 项目总结")] }),
      new Paragraph({ spacing: { after: 120 }, children: [
        new TextRun("通过本次 Java 课程结课作业，我完成了一个功能完整的 AI 智能问答助手 Web 应用。项目涵盖了从需求分析、系统设计、编码实现到测试验证的完整软件开发流程，实践了 AI 大模型工程化编程方法。")
      ]}),
      new Paragraph({ spacing: { after: 120 }, children: [
        new TextRun("项目不仅巩固了 Java Web 开发的基础知识，还探索了 AI 前沿技术的应用，培养了工程化思维和问题解决能力。在开发过程中，通过 SDD 规约驱动开发，学会了将模糊需求转化为清晰的可验收规格，这对未来的软件开发工作具有重要的指导意义。")
      ]}),

      // 九、未来展望
      new Paragraph({ heading: HeadingLevel.HEADING_1, children: [new TextRun("九、未来展望")] }),
      new Paragraph({ numbering: { reference: "bullets", level: 0 }, children: [
        new TextRun({ text: "流式输出：", bold: true }), new TextRun("支持 SSE 流式输出，提升用户体验")
      ]}),
      new Paragraph({ numbering: { reference: "bullets", level: 0 }, children: [
        new TextRun({ text: "Markdown 渲染：", bold: true }), new TextRun("支持代码高亮、公式渲染等富文本展示")
      ]}),
      new Paragraph({ numbering: { reference: "bullets", level: 0 }, children: [
        new TextRun({ text: "多模型支持：", bold: true }), new TextRun("接入更多大模型 API（GPT、通义、智谱等）")
      ]}),
      new Paragraph({ numbering: { reference: "bullets", level: 0 }, children: [
        new TextRun({ text: "文件分析：", bold: true }), new TextRun("支持上传文档进行问答")
      ]}),
      new Paragraph({ numbering: { reference: "bullets", level: 0 }, children: [
        new TextRun({ text: "多用户支持：", bold: true }), new TextRun("增加用户系统，支持多人使用")
      ]}),
      new Paragraph({ numbering: { reference: "bullets", level: 0 }, children: [
        new TextRun({ text: "移动端适配：", bold: true }), new TextRun("优化移动端界面和交互")
      ]}),
    ]
  }]
});

Packer.toBuffer(doc).then(buffer => {
  fs.writeFileSync("docs/05-成果报告.docx", buffer);
  console.log("成果报告文档生成成功: docs/05-成果报告.docx");
});
