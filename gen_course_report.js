const fs = require('fs');
const {
  Document, Packer, Paragraph, TextRun, Table, TableRow, TableCell, ImageRun,
  Header, Footer, AlignmentType, PageOrientation, LevelFormat,
  HeadingLevel, BorderStyle, WidthType, ShadingType,
  VerticalAlign, PageNumber, PageBreak, TabStopPosition, TabStopType
} = require('docx');

// 截图路径
const SHOT_DIR = 'c:/Users/Larry/Desktop/java2/screenshots';

// 辅助函数：创建带图的段落
function imageParagraph(filename, width, height, caption) {
  const children = [];
  if (fs.existsSync(`${SHOT_DIR}/${filename}`)) {
    children.push(new ImageRun({
      type: 'png',
      data: fs.readFileSync(`${SHOT_DIR}/${filename}`),
      transformation: { width, height },
      altText: { title: caption, description: caption, name: caption }
    }));
  }
  return [
    new Paragraph({
      alignment: AlignmentType.CENTER,
      spacing: { before: 200, after: 100 },
      children
    }),
    new Paragraph({
      alignment: AlignmentType.CENTER,
      spacing: { after: 200 },
      children: [new TextRun({ text: caption, italics: true, size: 20, color: '666666', font: { ascii: 'Arial', eastAsia: 'Microsoft YaHei' } })]
    })
  ];
}

// 辅助函数：创建标题段落
function heading1(text) {
  return new Paragraph({
    heading: HeadingLevel.HEADING_1,
    spacing: { before: 360, after: 200 },
    children: [new TextRun({ text, bold: true, size: 32, font: { ascii: 'Arial', eastAsia: 'Microsoft YaHei' } })]
  });
}

function heading2(text) {
  return new Paragraph({
    heading: HeadingLevel.HEADING_2,
    spacing: { before: 280, after: 160 },
    children: [new TextRun({ text, bold: true, size: 28, font: { ascii: 'Arial', eastAsia: 'Microsoft YaHei' } })]
  });
}

function heading3(text) {
  return new Paragraph({
    heading: HeadingLevel.HEADING_3,
    spacing: { before: 200, after: 120 },
    children: [new TextRun({ text, bold: true, size: 24, font: { ascii: 'Arial', eastAsia: 'Microsoft YaHei' } })]
  });
}

function bodyPara(text, options = {}) {
  return new Paragraph({
    spacing: { after: 120, line: 360 },
    indent: { firstLine: 480 },
    ...options,
    children: [new TextRun({ text, size: 24, font: { ascii: 'Arial', eastAsia: 'Microsoft YaHei' }, ...options.run })]
  });
}

function bulletPara(text, level = 0) {
  return new Paragraph({
    numbering: { reference: 'bullets', level },
    spacing: { after: 80, line: 320 },
    children: [new TextRun({ text, size: 24, font: { ascii: 'Arial', eastAsia: 'Microsoft YaHei' } })]
  });
}

// 创建简单表格
function createTable(headers, rows, colWidths) {
  const border = { style: BorderStyle.SINGLE, size: 1, color: 'CCCCCC' };
  const borders = { top: border, bottom: border, left: border, right: border };
  
  const headerRow = new TableRow({
    cantSplit: true,
    children: headers.map((h, i) => new TableCell({
      borders,
      width: { size: colWidths[i], type: WidthType.DXA },
      shading: { fill: '4472C4', type: ShadingType.CLEAR },
      margins: { top: 80, bottom: 80, left: 120, right: 120 },
      verticalAlign: VerticalAlign.CENTER,
      children: [new Paragraph({
        alignment: AlignmentType.CENTER,
        children: [new TextRun({ text: h, bold: true, color: 'FFFFFF', size: 22, font: { ascii: 'Arial', eastAsia: 'Microsoft YaHei' } })]
      })]
    }))
  });

  const dataRows = rows.map(row => new TableRow({
    cantSplit: true,
    children: row.map((cell, i) => new TableCell({
      borders,
      width: { size: colWidths[i], type: WidthType.DXA },
      margins: { top: 80, bottom: 80, left: 120, right: 120 },
      verticalAlign: VerticalAlign.CENTER,
      children: [new Paragraph({
        children: [new TextRun({ text: cell, size: 22, font: { ascii: 'Arial', eastAsia: 'Microsoft YaHei' } })]
      })]
    }))
  }));

  return new Table({
    width: { size: 100, type: WidthType.PERCENTAGE },
    columnWidths: colWidths,
    rows: [headerRow, ...dataRows]
  });
}

// 构建文档
const children = [];

// ==================== 封面 ====================
children.push(
  new Paragraph({ spacing: { before: 2400 } }),
  new Paragraph({
    alignment: AlignmentType.CENTER,
    spacing: { after: 200 },
    children: [new TextRun({ text: '中国矿业大学计算机学院', size: 36, bold: true, font: { ascii: 'Arial', eastAsia: 'Microsoft YaHei' } })]
  }),
  new Paragraph({
    alignment: AlignmentType.CENTER,
    spacing: { after: 600 },
    children: [new TextRun({ text: '2023 级本科生课程报告', size: 32, font: { ascii: 'Arial', eastAsia: 'Microsoft YaHei' } })]
  }),
  new Paragraph({ spacing: { before: 800 } }),
  new Paragraph({
    alignment: AlignmentType.CENTER,
    spacing: { after: 300 },
    children: [new TextRun({ text: 'AI 智能问答助手', size: 44, bold: true, font: { ascii: 'Arial', eastAsia: 'Microsoft YaHei' }, color: '2E75B6' })]
  }),
  new Paragraph({
    alignment: AlignmentType.CENTER,
    spacing: { after: 200 },
    children: [new TextRun({ text: '—— 基于 DeepSeek API 的 Java Web 应用', size: 26, font: { ascii: 'Arial', eastAsia: 'Microsoft YaHei' }, color: '666666' })]
  }),
  new Paragraph({ spacing: { before: 600 } }),
);

// 封面信息表
const coverInfo = [
  ['课程名称', 'Java 语言及网络编程'],
  ['学生姓名', '____________'],
  ['学    号', '____________'],
  ['专    业', '____________'],
  ['任课教师', '____________'],
];

const coverBorder = { style: BorderStyle.NONE, size: 0, color: 'FFFFFF' };
const coverBorders = { top: coverBorder, bottom: coverBorder, left: coverBorder, right: coverBorder };
children.push(new Table({
  width: { size: 60, type: WidthType.PERCENTAGE },
  columnWidths: [2000, 3000],
  rows: coverInfo.map(([label, value]) => new TableRow({
    children: [
      new TableCell({
        borders: coverBorders,
        width: { size: 2000, type: WidthType.DXA },
        margins: { top: 120, bottom: 120, left: 200, right: 200 },
        children: [new Paragraph({
          alignment: AlignmentType.RIGHT,
          children: [new TextRun({ text: label, size: 26, font: { ascii: 'Arial', eastAsia: 'Microsoft YaHei' } })]
        })]
      }),
      new TableCell({
        borders: coverBorders,
        width: { size: 3000, type: WidthType.DXA },
        margins: { top: 120, bottom: 120, left: 200, right: 200 },
        children: [new Paragraph({
          alignment: AlignmentType.LEFT,
          children: [new TextRun({ text: value, size: 26, underline: {}, font: { ascii: 'Arial', eastAsia: 'Microsoft YaHei' } })]
        })]
      })
    ]
  }))
}));

children.push(
  new Paragraph({ spacing: { before: 1200 } }),
  new Paragraph({
    alignment: AlignmentType.CENTER,
    children: [new TextRun({ text: '2026 年 12 月', size: 24, font: { ascii: 'Arial', eastAsia: 'Microsoft YaHei' } })]
  }),
  new Paragraph({ children: [new PageBreak()] })
);

// ==================== 目录 ====================
children.push(
  new Paragraph({
    alignment: AlignmentType.CENTER,
    spacing: { after: 400 },
    children: [new TextRun({ text: '目  录', size: 32, bold: true, font: { ascii: 'Arial', eastAsia: 'Microsoft YaHei' } })]
  }),
);

const tocItems = [
  ['一、开发环境介绍', '3'],
  ['  1.1 硬件与软件环境', '3'],
  ['  1.2 开发工具与框架', '3'],
  ['  1.3 AI 大模型与 API', '4'],
  ['  1.4 AI Agent 开发平台', '4'],
  ['二、软件开发流程（AI 工程化实践）', '5'],
  ['  2.1 需求分析与意图表达', '5'],
  ['  2.2 SDD 规约制定', '5'],
  ['  2.3 AI Agent 辅助编码', '7'],
  ['  2.4 高风险动作人工审批', '7'],
  ['  2.5 系统验证与测试', '8'],
  ['三、系统实现与功能展示', '9'],
  ['  3.1 系统架构设计', '9'],
  ['  3.2 核心功能模块', '10'],
  ['  3.3 界面效果展示', '11'],
  ['四、技术亮点与创新', '13'],
  ['五、总结与心得体会', '14'],
  ['  5.1 知识收获', '14'],
  ['  5.2 遇到的困难与解决方案', '14'],
  ['  5.3 项目总结', '15'],
];

tocItems.forEach(([title, page]) => {
  const isMain = !title.startsWith(' ');
  const indent = isMain ? 0 : 480;
  children.push(new Paragraph({
    spacing: { after: 100, line: 360 },
    indent: { left: indent },
    tabStops: [{ position: 8500, type: TabStopType.RIGHT, leader: 'dot' }],
    children: [
      new TextRun({
        text: title.trim(),
        size: isMain ? 26 : 24,
        bold: isMain,
        font: { ascii: 'Arial', eastAsia: 'Microsoft YaHei' }
      }),
      new TextRun({ text: '\t' + page, size: 24, font: { ascii: 'Arial', eastAsia: 'Microsoft YaHei' } })
    ]
  }));
});

children.push(new Paragraph({ children: [new PageBreak()] }));

// ==================== 正文 ====================

// ---- 一、开发环境介绍 ----
children.push(heading1('一、开发环境介绍'));

children.push(heading2('1.1 硬件与软件环境'));
children.push(bodyPara('本项目在个人计算机上进行开发与运行，具体环境配置如下：'));
children.push(createTable(
  ['项目', '配置', '说明'],
  [
    ['操作系统', 'Windows 11', '64 位操作系统'],
    ['CPU', 'Intel/AMD 多核处理器', '4 核及以上'],
    ['内存', '8 GB 及以上', '推荐 16 GB'],
    ['JDK 版本', 'OpenJDK 17.0.19', '兼容 Java 8 语法'],
    ['构建工具', 'Maven 3.9.6', '使用 Maven Wrapper'],
    ['浏览器', 'Chrome / Edge / Firefox', '最新版本'],
  ],
  [2000, 3000, 4360]
));

children.push(heading2('1.2 开发工具与框架'));
children.push(bodyPara('项目采用主流的 Java Web 技术栈，后端基于 Spring Boot 框架，前端使用 Thymeleaf 模板引擎。具体技术选型如下：'));
children.push(createTable(
  ['技术类别', '选型', '版本', '说明'],
  [
    ['开发语言', 'Java', '8+', '课程要求，兼容 JDK 1.8'],
    ['Web 框架', 'Spring Boot', '2.7.18', '最后一个支持 Java 8 的 LTS 版本'],
    ['模板引擎', 'Thymeleaf', '3.0.x', 'Spring Boot 默认推荐，原生 HTML 模板'],
    ['HTTP 客户端', 'OkHttp', '4.12.0', '高性能 API 调用，支持同步/异步'],
    ['JSON 处理', 'Jackson', '2.13.x', 'Spring Boot 默认集成'],
    ['构建工具', 'Maven', '3.9.6', '依赖管理与项目构建'],
    ['日志框架', 'SLF4J + Logback', '—', 'Spring Boot 默认日志实现'],
    ['数据存储', '本地 JSON 文件', '—', '轻量级，无需数据库'],
  ],
  [1500, 1800, 1500, 4560]
));

children.push(heading2('1.3 AI 大模型与 API'));
children.push(bodyPara('本项目对接 DeepSeek 大语言模型 API，同时内置 Mock 模式作为降级方案。'));
children.push(heading3('1.3.1 DeepSeek API'));
children.push(bulletPara('模型版本：deepseek-chat（深度求索 Chat 模型）'));
children.push(bulletPara('API 格式：兼容 OpenAI Chat Completions API 格式'));
children.push(bulletPara('接入方式：HTTP POST 请求，JSON 格式交互'));
children.push(bulletPara('功能特性：支持多轮对话、系统提示词、参数调节（temperature、max_tokens 等）'));

children.push(heading3('1.3.2 Mock 模式'));
children.push(bulletPara('适用场景：未配置 API Key 或网络不可用时自动降级'));
children.push(bulletPara('实现方式：本地模拟 AI 回复，支持角色感知，多模板随机返回'));
children.push(bulletPara('设计目的：确保系统可演示、可测试，降低开发门槛'));

children.push(heading2('1.4 AI Agent 开发平台'));
children.push(bodyPara('本项目采用 AI 大模型工程化编程方法，使用 TRAE 平台的 AI Agent 辅助开发。主要使用的能力包括：'));
children.push(createTable(
  ['能力类别', '工具/技能', '用途说明'],
  [
    ['代码生成', 'AI Agent 编码助手', '根据 SDD 规约生成项目骨架和业务代码'],
    ['文档生成', '文档生成 Skill', '自动生成需求分析、设计文档、测试报告'],
    ['调试辅助', '代码分析与调试', '快速定位和修复 Bug，分析错误日志'],
    ['代码审查', '代码质量检查', '检查代码规范、安全漏洞、性能问题'],
    ['浏览器自动化', '前端测试工具', '自动化测试前端界面，截取运行截图'],
    ['版本控制', 'Git 集成', '代码提交、版本管理、分支操作'],
  ],
  [2000, 2500, 4860]
));

children.push(bodyPara('项目采用 SDD（Software Design Description）规约驱动开发模式，将需求转化为可验收的规格文档，作为 AI Agent 开发的 Skill 规约，确保开发过程可量化、可验证。'));

children.push(new Paragraph({ children: [new PageBreak()] }));

// ---- 二、软件开发流程（AI 工程化实践） ----
children.push(heading1('二、软件开发流程（AI 工程化实践）'));

children.push(bodyPara('本项目实践 AI 大模型工程化编程方法，以 SDD 规约为核心，AI Agent 为主要开发力量，人工负责需求定义、高风险动作审批和最终验收。整体开发流程如下：'));

children.push(heading2('2.1 需求分析与意图表达'));
children.push(bodyPara('AI 工程化编程的第一步是明确表达开发意图，将模糊的需求转化为清晰的目标。这一步考察的核心能力是「把话说清楚」。'));

children.push(heading3('2.1.1 核心意图定义'));
children.push(bodyPara('项目的核心意图是：开发一个基于 Java 8 + Spring Boot 的 Web 版 AI 智能问答助手，通过调用 DeepSeek 大模型 API，实现多轮对话、角色设定、历史记录管理等功能。系统需同时支持 Mock 模式，确保无 API Key 时仍可演示。'));

children.push(heading3('2.1.2 设计理念'));
children.push(bulletPara('传统 + 前沿结合：以 Java Web 传统技术为基础，融合 AI 大模型 API 调用'));
children.push(bulletPara('工程化开发：遵循 SDD 规约驱动开发，所有功能可验证、可测试'));
children.push(bulletPara('模块化设计：AI 服务层可插拔，方便切换不同大模型供应商'));
children.push(bulletPara('用户友好：界面简洁直观，错误提示友好，支持离线演示'));

children.push(heading2('2.2 SDD 规约制定'));
children.push(bodyPara('SDD（Software Design Description）规约是 AI 工程化编程的核心产物，它将需求分解为可验收的规格，作为 AI Agent 开发的「施工图」。SDD 规约主要包含以下内容：'));

children.push(heading3('2.2.1 需求分解'));
children.push(bodyPara('将复杂的 AI 问答助手系统分解为 6 个一级模块、若干二级模块，形成清晰的需求分层结构：'));
children.push(bulletPara('L1：对话核心模块 — 消息发送与接收、多轮上下文管理、新建/切换会话'));
children.push(bulletPara('L1：角色设定模块 — 预设角色、自定义角色'));
children.push(bulletPara('L1：历史记录模块 — 会话列表展示、会话管理（删除/导出/清空）'));
children.push(bulletPara('L1：系统配置模块 — API 配置（Key / Base URL）、模型参数配置'));
children.push(bulletPara('L1：Mock 模式模块 — 模拟对话响应'));
children.push(bulletPara('L1：基础设施 — 数据持久化、API 调用封装、前端 Web 界面'));

children.push(heading3('2.2.2 用户故事与验收标准'));
children.push(bodyPara('将需求转化为 10 个用户故事，每个用户故事都有明确的验收标准和优先级，作为功能验收的依据。'));

children.push(createTable(
  ['编号', '用户故事', '优先级', '验收要点'],
  [
    ['US-001', '发送消息获得 AI 回答', 'P0', '输入框、发送按钮、消息气泡区分'],
    ['US-002', '多轮对话上下文理解', 'P0', 'AI 记住历史对话，回答连贯'],
    ['US-003', '创建新会话', 'P1', '新建会话无历史，旧会话保留'],
    ['US-004', '选择不同 AI 角色', 'P1', '至少 3 个预设角色，风格可区分'],
    ['US-005', '自定义 AI 角色', 'P2', '可设置名称和提示词，保存复用'],
    ['US-006', '查看历史会话列表', 'P1', '左侧边栏展示，点击切换'],
    ['US-007', '管理历史会话', 'P2', '删除、清空、导出'],
    ['US-008', '配置 API Key', 'P0', '密码输入框，加密存储'],
    ['US-009', '调节模型参数', 'P2', 'temperature、max_tokens 可调'],
    ['US-010', 'Mock 模式体验系统', 'P1', '自动降级，界面有提示'],
  ],
  [1000, 2500, 800, 5060]
));

children.push(heading3('2.2.3 规格约束'));
children.push(bodyPara('SDD 规约明确定义了四类约束，确保 AI Agent 生成的代码符合项目要求：'));
children.push(bulletPara('技术约束：Java 8、Spring Boot 2.7.x、Maven、Thymeleaf、JSON 文件存储'));
children.push(bulletPara('架构约束：MVC 分层架构、策略模式 AI 服务层、前后端不分离'));
children.push(bulletPara('代码质量约束：Java 命名规范、Javadoc 注释、单元测试覆盖率 ≥ 60%'));
children.push(bulletPara('安全约束：API Key 加密存储、输入长度限制、XSS 防护'));

children.push(heading3('2.2.4 测试与评测集'));
children.push(bodyPara('SDD 规约包含完整的测试评测集，共 19 项功能测试用例和 7 项非功能测试用例，每项测试都有明确的前置条件、操作步骤和预期结果。测试用例按优先级分为 P0（必须）、P1（重要）、P2（一般）三级，确保核心功能优先验证。'));

children.push(heading2('2.3 AI Agent 辅助编码'));
children.push(bodyPara('SDD 规约制定完成后，将其作为 Skill 输入给 AI Agent，由 AI Agent 按照规约进行代码开发。AI Agent 的开发过程由以下几个阶段组成：'));

children.push(heading3('2.3.1 阶段一：基础搭建'));
children.push(bulletPara('任务：项目初始化、Maven 配置、Spring Boot 启动类'));
children.push(bulletPara('交付物：pom.xml、Application.java、Hello World 页面'));
children.push(bulletPara('验收标准：项目能正常启动，访问首页显示正常'));

children.push(heading3('2.3.2 阶段二：核心对话'));
children.push(bulletPara('任务：AI 服务接口定义、Mock 实现、对话接口、对话页面'));
children.push(bulletPara('交付物：AIService 接口、MockAIService、ChatController、对话页面模板'));
children.push(bulletPara('验收标准：能发送消息并获得回复（Mock 模式）'));

children.push(heading3('2.3.3 阶段三：多轮会话'));
children.push(bulletPara('任务：上下文管理、会话列表、历史存储'));
children.push(bulletPara('交付物：SessionService、SessionRepository、会话管理页面'));
children.push(bulletPara('验收标准：支持多轮对话、多个会话切换，数据持久化'));

children.push(heading3('2.3.4 阶段四：角色系统'));
children.push(bulletPara('任务：预设角色、自定义角色、角色切换'));
children.push(bulletPara('交付物：RoleService、角色管理页面、角色数据'));
children.push(bulletPara('验收标准：能切换角色，AI 回答风格变化'));

children.push(heading3('2.3.5 阶段五：配置与优化'));
children.push(bulletPara('任务：API 配置、参数配置、加密存储、前端优化'));
children.push(bulletPara('交付物：ConfigService、设置页面、加密工具类'));
children.push(bulletPara('验收标准：API Key 可配置，参数可调，界面优化'));

children.push(heading3('2.3.6 阶段六：测试与完善'));
children.push(bulletPara('任务：单元测试、集成测试、Bug 修复'));
children.push(bulletPara('交付物：测试用例、测试报告'));
children.push(bulletPara('验收标准：P0/P1 测试用例全部通过'));

children.push(heading2('2.4 高风险动作人工审批'));
children.push(bodyPara('AI 工程化编程中，并非所有代码都由 AI 自动生成。涉及安全、数据结构、核心算法等高风险动作需要人工审批，确保正确性和安全性。本项目定义了以下高风险审批点：'));

children.push(createTable(
  ['编号', '高风险动作', '审批标准', '回退方案'],
  [
    ['HR-001', 'API 调用模块实现', '正确处理 HTTP 状态码；异常不崩溃；超时合理', '回退到 Mock 模式'],
    ['HR-002', '数据存储结构变更', '新旧数据格式兼容；有迁移方案', '保留旧格式，提供导入'],
    ['HR-003', '加密算法实现', '加解密正确；密钥管理安全；不影响数据', '提供明文配置降级'],
    ['HR-004', '前端界面重大改版', '功能完整可用；兼容性测试通过', '保留旧版页面备用'],
  ],
  [1000, 2200, 3500, 2660]
));

children.push(bodyPara('以 API 调用模块为例，人工审批时重点验证以下内容：HTTP 错误码处理是否完善（401、403、429、500 等）、超时设置是否合理、异常情况下系统是否稳定、错误信息是否友好不暴露敏感信息。'));

children.push(heading2('2.5 系统验证与测试'));
children.push(bodyPara('开发完成后，按照 SDD 规约中的测试评测集进行全面验证。测试分为功能测试和非功能测试两大类。'));

children.push(heading3('2.5.1 功能测试结果'));
children.push(createTable(
  ['测试类别', '用例数', '通过数', '通过率', '说明'],
  [
    ['对话功能', '5', '5', '100%', '发送、多轮、空消息校验、新建/切换会话'],
    ['角色功能', '3', '3', '100%', '预设角色列表、切换角色、自定义角色'],
    ['历史记录', '4', '4', '100%', '列表显示、删除、持久化、导出'],
    ['配置功能', '4', '4', '100%', '设置页面、API Key、参数调节、持久化'],
    ['Mock 模式', '3', '3', '100%', '自动启用、回复质量、角色感知'],
    ['合计', '19', '19', '100%', '全部功能测试通过'],
  ],
  [1800, 1200, 1200, 1200, 3960]
));

children.push(heading3('2.5.2 非功能测试结果'));
children.push(createTable(
  ['编号', '测试类型', '测试内容', '结果', '备注'],
  [
    ['NFT-001', '性能', '应用启动时间', '✅ 通过', '约 1.5 秒'],
    ['NFT-002', '性能', '首页加载速度', '✅ 通过', '< 1 秒'],
    ['NFT-003', '性能', 'Mock 响应速度', '✅ 通过', '约 0.5-1.5 秒'],
    ['NFT-004', '兼容性', 'Chrome 浏览器', '✅ 通过', '功能样式正常'],
    ['NFT-005', '可用性', '界面美观度', '✅ 通过', '渐变配色，布局合理'],
    ['NFT-006', '安全性', 'API Key 加密', '✅ 通过', 'AES 对称加密'],
  ],
  [1200, 1200, 2400, 1200, 3360]
));

children.push(heading3('2.5.3 需求达成情况'));
children.push(createTable(
  ['优先级', '需求总数', '已实现', '完成率', '说明'],
  [
    ['P0（必须）', '4 项', '4 项', '100%', '核心对话、API 配置、多轮上下文、会话列表'],
    ['P1（重要）', '5 项', '5 项', '100%', '新建会话、预设角色、历史列表、Mock 模式、导出'],
    ['P2（一般）', '4 项', '4 项', '100%', '自定义角色、删除会话、参数配置、清空历史'],
    ['总计', '13 项', '13 项', '100%', '所有规划功能全部实现'],
  ],
  [1800, 1800, 1800, 1800, 2160]
));

children.push(new Paragraph({ children: [new PageBreak()] }));

// ---- 三、系统实现与功能展示 ----
children.push(heading1('三、系统实现与功能展示'));

children.push(heading2('3.1 系统架构设计'));
children.push(bodyPara('系统采用经典的 MVC 分层架构，从上到下分为表示层、控制层、业务层、AI 服务层和数据访问层。AI 服务层采用策略模式设计，支持 DeepSeek API 和 Mock 模式的无缝切换。'));

children.push(heading3('3.1.1 分层架构'));
children.push(bulletPara('表示层（Presentation Layer）：Thymeleaf 模板 + HTML/CSS/JavaScript，负责用户界面展示与交互'));
children.push(bulletPara('控制层（Controller Layer）：Spring MVC Controller，处理 HTTP 请求，调用业务逻辑'));
children.push(bulletPara('业务层（Service Layer）：封装核心业务逻辑，包括对话、会话、角色、配置等业务'));
children.push(bulletPara('AI 服务层（AI Service Layer）：策略模式封装不同 AI 服务实现，可插拔扩展'));
children.push(bulletPara('数据访问层（DAO / Repository Layer）：负责数据持久化，使用 JSON 文件存储'));

children.push(heading3('3.1.2 包结构'));
children.push(bulletPara('com.aiassistant — 根包，包含启动类 AiAssistantApplication'));
children.push(bulletPara('com.aiassistant.controller — 控制层：ChatController、SessionController、RoleController、ConfigController、PageController'));
children.push(bulletPara('com.aiassistant.service — 业务层：ChatService、SessionService、RoleService、ConfigService'));
children.push(bulletPara('com.aiassistant.ai — AI 服务层：AIService 接口、DeepSeekAIService、MockAIService'));
children.push(bulletPara('com.aiassistant.repository — 数据访问层：SessionRepository、ConfigRepository'));
children.push(bulletPara('com.aiassistant.model — 数据模型：ChatSession、ChatMessage、ChatRole、AppConfig 及 DTO'));
children.push(bulletPara('com.aiassistant.util — 工具类：EncryptUtil（加密工具）、JsonUtil（JSON 工具）'));

children.push(heading3('3.1.3 核心设计模式：策略模式'));
children.push(bodyPara('AI 服务层采用策略模式设计，这是本项目的核心架构亮点。定义 AIService 接口，包含 chat()、isAvailable()、getName() 三个方法。DeepSeekAIService 和 MockAIService 分别实现该接口，提供不同的 AI 服务。'));
children.push(bodyPara('业务代码依赖 AIService 接口而非具体实现，通过配置动态选择使用哪种 AI 服务。这种设计的优势在于：新增 AI 服务只需实现接口，无需修改业务代码；Mock 模式可随时切换，便于开发测试；完全符合开闭原则。'));

children.push(heading2('3.2 核心功能模块'));

children.push(heading3('3.2.1 智能对话模块'));
children.push(bulletPara('多轮上下文对话：系统自动维护对话历史上下文，每次请求将系统提示词 + 历史消息 + 当前消息组装后发送给 AI'));
children.push(bulletPara('上下文轮数可配置：默认保留最近 10 轮对话，可在设置中调整'));
children.push(bulletPara('消息气泡区分：用户消息在右侧，AI 回复在左侧，视觉清晰'));
children.push(bulletPara('快捷操作：Enter 发送，Shift+Enter 换行，支持快捷提问按钮'));

children.push(heading3('3.2.2 角色系统模块'));
children.push(bulletPara('5 个内置预设角色：通用助手、代码专家、翻译官、写作助手、面试官'));
children.push(bulletPara('每个角色有专属 System Prompt，定义 AI 的行为风格和回答方式'));
children.push(bulletPara('支持自定义角色：用户可创建角色名称和系统提示词，保存后可复用'));
children.push(bulletPara('角色切换即时生效：从下一条消息开始使用新角色，之前的对话不受影响'));

children.push(heading3('3.2.3 会话管理模块'));
children.push(bulletPara('多会话支持：每个会话独立保存对话记录，支持同时进行多个话题'));
children.push(bulletPara('历史会话列表：左侧边栏展示所有历史会话，按时间倒序排列'));
children.push(bulletPara('会话管理操作：支持新建、切换、删除、清空、导出为文本文件'));
children.push(bulletPara('数据持久化：JSON 文件存储，重启应用后数据不丢失'));

children.push(heading3('3.2.4 系统配置模块'));
children.push(bulletPara('API 配置：支持配置 DeepSeek API Key 和 Base URL，兼容其他 OpenAI 格式 API'));
children.push(bulletPara('加密存储：API Key 使用 AES 对称加密存储，防止明文泄露'));
children.push(bulletPara('模型参数：可调节 temperature（温度）、max_tokens（最大输出长度）、上下文轮数等参数'));
children.push(bulletPara('可视化配置：滑块交互，实时显示参数值，修改后立即生效'));

children.push(heading3('3.2.5 Mock 模式模块'));
children.push(bulletPara('自动降级：未配置 API Key 或 API 不可用时自动进入 Mock 模式'));
children.push(bulletPara('角色感知：不同角色返回不同风格的模拟回复，保持角色一致性'));
children.push(bulletPara('多模板随机：内置多套回复模板，随机选择避免重复感'));
children.push(bulletPara('模拟延迟：回复有随机延迟（0.5-1.5 秒），模拟真实 API 响应体验'));

children.push(heading2('3.3 界面效果展示'));

children.push(heading3('3.3.1 对话主界面'));
children.push(bodyPara('系统主界面采用三栏布局：左侧为会话列表面板，中间为对话区域，底部为输入框。整体风格采用蓝紫色渐变配色，简洁现代。'));
// 截图 1：首页
children.push(...imageParagraph('01_home.png', 520, 320, '图 3-1  AI 智能问答助手主界面'));

children.push(heading3('3.3.2 对话效果'));
children.push(bodyPara('用户在输入框输入问题后点击发送（或按 Enter 键），AI 回复会显示在对话区域。Mock 模式下系统会在界面顶部显示「Mock 模拟模式」标识，提示用户当前为演示模式。'));
// 截图 2：对话
children.push(...imageParagraph('02_chat.png', 520, 320, '图 3-2  对话效果展示（Mock 模式）'));

children.push(heading3('3.3.3 角色系统'));
children.push(bodyPara('点击左上角角色下拉框，可选择 5 个内置预设角色：通用助手、代码专家、翻译官、写作助手、面试官。每个角色有不同的系统提示词，AI 会以对应风格回答问题。'));
// 截图 4：角色下拉
children.push(...imageParagraph('04_roles.png', 520, 320, '图 3-3  角色选择下拉框（5 个预设角色）'));

children.push(heading3('3.3.4 设置页面'));
children.push(bodyPara('点击左下角「⚙️ 设置」按钮进入设置页面，包含三大功能区域：API 配置（Key、Base URL、服务模式）、模型参数（Temperature、Max Tokens、上下文轮数滑块）、角色管理（内置角色列表 + 自定义角色表单）。'));
// 截图 3：设置页面
children.push(...imageParagraph('03_settings.png', 520, 320, '图 3-4  系统设置页面（API 配置 / 模型参数 / 角色管理）'));

children.push(new Paragraph({ children: [new PageBreak()] }));

// ---- 四、技术亮点与创新 ----
children.push(heading1('四、技术亮点与创新'));

children.push(heading2('4.1 策略模式 AI 服务层'));
children.push(bodyPara('采用策略模式封装 AI 服务，实现 DeepSeek API 和 Mock 模式的无缝切换。业务代码依赖 AIService 接口而非具体实现，新增 AI 服务供应商只需实现接口即可，无需修改业务代码，具有良好的可扩展性和可维护性。这一设计完全符合开闭原则，是设计模式在实际项目中的典型应用。'));

children.push(heading2('4.2 SDD 规约驱动开发'));
children.push(bodyPara('项目实践 AI 大模型工程化编程方法，以 SDD 规约文档为开发核心依据。SDD 规约将需求分解为用户故事，定义明确的验收标准和测试评测集，使所有功能都能量化验收。通过「把话说清楚」的方式，将模糊需求转化为可执行的规格，大幅提升了开发效率和代码质量。这一方法论对于未来的 AI 辅助软件开发具有重要的指导意义。'));

children.push(heading2('4.3 传统 + 前沿技术结合'));
children.push(bodyPara('项目既巩固了 Java Web 传统技术（Spring Boot MVC 架构、Thymeleaf 模板引擎、Maven 构建、分层设计），又探索了 AI 大模型 API 调用和工程化编程的前沿实践。将课程所学的 Java 网络编程知识与最新的 AI 技术相结合，既满足了课程要求，又拓展了技术视野，体现了「传统知识 + 前沿知识」的项目理念。'));

children.push(heading2('4.4 轻量级持久化方案'));
children.push(bodyPara('针对单用户本地使用场景，采用 JSON 文件存储方案，无需部署数据库，大幅降低了部署复杂度。封装 Repository 数据访问层，将存储细节与业务逻辑隔离，未来如需迁移到数据库存储，只需修改 Repository 层实现，业务代码无需改动。这种设计既保证了轻量性，又保留了扩展性。'));

children.push(heading2('4.5 API Key 安全存储'));
children.push(bodyPara('用户的 API Key 采用 AES 对称加密算法存储，密钥基于设备信息生成，确保同一设备可正常解密使用，而配置文件泄露后无法直接获取明文 Key。虽然这只是轻量级保护方案（非高强度安全），但对于本地使用场景已经足够，体现了对用户敏感信息安全的重视。'));

children.push(new Paragraph({ children: [new PageBreak()] }));

// ---- 五、总结与心得体会 ----
children.push(heading1('五、总结与心得体会'));

children.push(heading2('5.1 知识收获'));
children.push(bodyPara('通过本次 Java 语言及网络编程课程的结课项目，我在以下几个方面获得了显著的知识收获：'));
children.push(bulletPara('深入理解了 Spring Boot MVC 架构和分层设计思想，掌握了 Controller、Service、Repository 各层的职责划分和协作方式'));
children.push(bulletPara('掌握了设计模式在实际项目中的应用，特别是策略模式在 AI 服务层的灵活运用，体会了开闭原则的实践价值'));
children.push(bulletPara('学习了 AI 大模型 API 的调用方式和工程化实践，了解了 Chat Completions API 的消息格式、参数配置和错误处理'));
children.push(bulletPara('掌握了 SDD 规约驱动开发的方法论，学会了将模糊需求转化为清晰可验收的规格文档'));
children.push(bulletPara('提升了前端开发能力和用户体验设计意识，学会了使用原生 JavaScript 与后端 API 进行异步交互'));
children.push(bulletPara('熟悉了 Maven 项目管理、依赖配置、打包部署等工程化实践'));

children.push(heading2('5.2 遇到的困难与解决方案'));
children.push(createTable(
  ['困难描述', '解决方案', '经验总结'],
  [
    ['Thymeleaf 模板 500 错误', '发现 "session" 是 Thymeleaf 保留字，修改变量名为 "item" 解决', '使用框架时注意保留字冲突'],
    ['Java 8 时间格式化问题', '在实体类中添加格式化 getter 方法，避免依赖额外方言包', '兼容性优先，少用特性依赖'],
    ['沙箱环境权限限制', '将数据目录从用户主目录改到项目目录内', '考虑部署环境的权限约束'],
    ['Maven 环境缺失', '使用 Maven Wrapper (mvnw) 解决，无需用户单独安装 Maven', '使用 Wrapper 提升项目可移植性'],
    ['API 调用异常处理', '完善 HTTP 状态码处理，添加超时设置，失败时自动降级到 Mock 模式', '做好容错降级，提升系统稳定性'],
  ],
  [2400, 3600, 3360]
));

children.push(heading2('5.3 项目总结'));
children.push(bodyPara('通过本次 Java 语言及网络编程课程的结课作业，我完成了一个功能完整的 AI 智能问答助手 Web 应用。项目涵盖了从需求分析、系统设计、编码实现到测试验证的完整软件开发流程，并实践了 AI 大模型工程化编程的新方法。'));
children.push(bodyPara('项目不仅巩固了 Java Web 开发的基础知识，还探索了 AI 前沿技术的应用，培养了工程化思维和问题解决能力。特别是 SDD 规约驱动开发的方法论，让我学会了如何将「想说什么」转化为「可验收的规格」，这对于未来的软件开发工作和 AI 辅助编程都具有重要的指导意义。'));
children.push(bodyPara('同时，项目中也发现了一些可以改进的地方，例如 Markdown 渲染支持、流式输出、多模型支持等。这些可以作为未来继续学习和完善的方向。'));

// ==================== 创建文档 ====================
const doc = new Document({
  styles: {
    default: {
      document: {
        run: {
          font: { ascii: 'Arial', hAnsi: 'Arial', eastAsia: 'Microsoft YaHei' },
          size: 24
        }
      }
    },
    paragraphStyles: [
      {
        id: 'Heading1', name: 'Heading 1', basedOn: 'Normal', next: 'Normal', quickFormat: true,
        run: { size: 32, bold: true, font: { ascii: 'Arial', hAnsi: 'Arial', eastAsia: 'Microsoft YaHei' } },
        paragraph: { spacing: { before: 360, after: 200 }, outlineLevel: 0, keepNext: false, keepLines: false }
      },
      {
        id: 'Heading2', name: 'Heading 2', basedOn: 'Normal', next: 'Normal', quickFormat: true,
        run: { size: 28, bold: true, font: { ascii: 'Arial', hAnsi: 'Arial', eastAsia: 'Microsoft YaHei' } },
        paragraph: { spacing: { before: 280, after: 160 }, outlineLevel: 1, keepNext: false, keepLines: false }
      },
      {
        id: 'Heading3', name: 'Heading 3', basedOn: 'Normal', next: 'Normal', quickFormat: true,
        run: { size: 24, bold: true, font: { ascii: 'Arial', hAnsi: 'Arial', eastAsia: 'Microsoft YaHei' } },
        paragraph: { spacing: { before: 200, after: 120 }, outlineLevel: 2, keepNext: false, keepLines: false }
      }
    ]
  },
  numbering: {
    config: [
      {
        reference: 'bullets',
        levels: [{
          level: 0,
          format: LevelFormat.BULLET,
          text: '•',
          alignment: AlignmentType.LEFT,
          style: { paragraph: { indent: { left: 720, hanging: 360 } } }
        }]
      }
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
          alignment: AlignmentType.CENTER,
          children: [new TextRun({
            text: 'Java 语言及网络编程课程报告 — AI 智能问答助手',
            size: 18,
            color: '999999',
            font: { ascii: 'Arial', eastAsia: 'Microsoft YaHei' }
          })]
        })]
      })
    },
    footers: {
      default: new Footer({
        children: [new Paragraph({
          alignment: AlignmentType.CENTER,
          children: [
            new TextRun({ text: '第 ', size: 20, font: { ascii: 'Arial', eastAsia: 'Microsoft YaHei' } }),
            new TextRun({ children: [PageNumber.CURRENT], size: 20, font: { ascii: 'Arial', eastAsia: 'Microsoft YaHei' } }),
            new TextRun({ text: ' 页', size: 20, font: { ascii: 'Arial', eastAsia: 'Microsoft YaHei' } })
          ]
        })]
      })
    },
    children
  }]
});

// 输出文件
const outputPath = 'c:/Users/Larry/Desktop/java2/Java课程报告_AI智能问答助手.docx';
Packer.toBuffer(doc).then(buffer => {
  fs.writeFileSync(outputPath, buffer);
  console.log('报告生成成功：' + outputPath);
  console.log('文件大小：' + (buffer.length / 1024).toFixed(2) + ' KB');
}).catch(err => {
  console.error('生成失败：', err);
});
