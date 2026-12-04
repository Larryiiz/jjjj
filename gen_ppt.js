const PptxGenJS = require("pptxgenjs");

const pres = new PptxGenJS();

// ============================================================
// SLIDE DIMENSIONS
// ============================================================
pres.layout = 'LAYOUT_16x9';
const SLIDE_W = 10;
const SLIDE_H = 5.625;
const MARGIN = 0.5;
const CONTENT_X = MARGIN;
const CONTENT_Y = MARGIN;
const CONTENT_W = SLIDE_W - (2 * MARGIN);
const CONTENT_H = SLIDE_H - (2 * MARGIN);
const CENTER_X = SLIDE_W / 2;
const CENTER_Y = SLIDE_H / 2;

// ============================================================
// COLOR PALETTE - Deep Ocean Tech
// ============================================================
const COLORS = {
  primary: "0B3D91",      // 深海蓝
  secondary: "1E88E5",    // 科技蓝
  accent: "00ACC1",       // 青色强调
  dark: "0A1929",         // 深海军蓝
  light: "E3F2FD",        // 浅蓝背景
  white: "FFFFFF",
  text: "1A237E",
  textLight: "5C6BC0",
  gray: "78909C",
  cardBg: "F5F9FF",
  success: "00897B",
};

// ============================================================
// CONTAINER SYSTEM
// ============================================================
function parseImageDimensions(path) {
  const match = path.match(/_(\d+)x(\d+)\.(png|jpg|jpeg|gif|webp)$/i);
  if (match) return { width: parseInt(match[1]), height: parseInt(match[2]) };
  return null;
}
function calculateScaledImageOpts(opts) {
  const { path, w: targetW, h: targetH, x = 0, y = 0, ...rest } = opts;
  if (!path || !targetW || !targetH) return opts;
  const dims = parseImageDimensions(path);
  if (!dims) return opts;
  const imgAspect = dims.width / dims.height;
  const targetAspect = targetW / targetH;
  let scaledW, scaledH, offsetX = 0, offsetY = 0;
  if (imgAspect > targetAspect) {
    scaledW = targetW; scaledH = targetW / imgAspect;
    offsetY = (targetH - scaledH) / 2;
  } else {
    scaledH = targetH; scaledW = targetH * imgAspect;
    offsetX = (targetW - scaledW) / 2;
  }
  return { path, x: x + offsetX, y: y + offsetY, w: scaledW, h: scaledH, ...rest };
}
function createVirtualNode(type, data, parentX = 0, parentY = 0) {
  const opts = data.opts || {};
  const node = {
    type, data, absX: parentX + (opts.x || 0), absY: parentY + (opts.y || 0),
    w: opts.w || 0, h: opts.h || 0, children: []
  };
  node.addShape = function(shapeType, opts = {}) {
    const child = createVirtualNode('shape', { shapeType, opts }, node.absX, node.absY);
    node.children.push(child); return child;
  };
  node.addText = function(text, opts = {}) {
    const safeOpts = { fit: "shrink", ...opts };
    const child = createVirtualNode('text', { text, opts: safeOpts }, node.absX, node.absY);
    node.children.push(child); return child;
  };
  node.addImage = function(opts = {}) {
    const scaledOpts = calculateScaledImageOpts(opts);
    const child = createVirtualNode('image', { opts: scaledOpts }, node.absX, node.absY);
    node.children.push(child); return child;
  };
  node.addTable = function(tableData, opts = {}) {
    const child = createVirtualNode('table', { tableData, opts }, node.absX, node.absY);
    node.children.push(child); return child;
  };
  return node;
}
function flattenNode(node, realSlide, pres) {
  const absOpts = { ...node.data.opts, x: node.absX, y: node.absY };
  if (node.type === 'shape') realSlide.addShape(node.data.shapeType, absOpts);
  else if (node.type === 'text') realSlide.addText(node.data.text, absOpts);
  else if (node.type === 'image') realSlide.addImage(absOpts);
  else if (node.type === 'table') realSlide.addTable(node.data.tableData, absOpts);
  node.children.forEach(child => flattenNode(child, realSlide, pres));
}
const originalAddSlide = pres.addSlide.bind(pres);
pres.addSlide = function(options) {
  const realSlide = originalAddSlide(options);
  const virtualSlide = {
    children: [], _realSlide: realSlide,
    set background(val) { realSlide.background = val; },
    get background() { return realSlide.background; },
    addShape: function(shapeType, opts = {}) {
      const node = createVirtualNode('shape', { shapeType, opts }, 0, 0);
      this.children.push(node); return node;
    },
    addText: function(text, opts = {}) {
      const safeOpts = { fit: "shrink", ...opts };
      const node = createVirtualNode('text', { text, opts: safeOpts }, 0, 0);
      this.children.push(node); return node;
    },
    addImage: function(opts = {}) {
      const scaledOpts = calculateScaledImageOpts(opts);
      const node = createVirtualNode('image', { opts: scaledOpts }, 0, 0);
      this.children.push(node); return node;
    },
    addTable: function(tableData, opts = {}) {
      const node = createVirtualNode('table', { tableData, opts }, 0, 0);
      this.children.push(node); return node;
    },
    addChart: function(chartType, data, opts = {}) {
      realSlide.addChart(chartType, data, opts);
    },
    render: function() {
      this.children.forEach(child => flattenNode(child, realSlide, pres));
    }
  };
  return virtualSlide;
};

// ============================================================
// HELPER FUNCTIONS
// ============================================================
function addSlideHeader(slide, title, subtitle = "") {
  // 左侧装饰条
  slide.addShape(pres.shapes.RECTANGLE, {
    x: CONTENT_X, y: CONTENT_Y, w: 0.08, h: 0.5,
    fill: { color: COLORS.secondary }
  });
  slide.addText(title, {
    x: CONTENT_X + 0.2, y: CONTENT_Y - 0.05, w: CONTENT_W - 0.2, h: 0.45,
    fontSize: 26, bold: true, color: COLORS.primary,
    fontFace: "Georgia", charSpacing: 1.5
  });
  if (subtitle) {
    slide.addText(subtitle, {
      x: CONTENT_X + 0.2, y: CONTENT_Y + 0.38, w: CONTENT_W - 0.2, h: 0.22,
      fontSize: 12, color: COLORS.textLight, fontFace: "Calibri"
    });
  }
  // 底部分割线
  slide.addShape(pres.shapes.RECTANGLE, {
    x: CONTENT_X, y: CONTENT_Y + 0.7, w: CONTENT_W, h: 0.02,
    fill: { color: COLORS.light }
  });
}

function addFeatureCard(slide, x, y, w, h, icon, title, desc) {
  const card = slide.addShape(pres.shapes.ROUNDED_RECTANGLE, {
    x, y, w, h,
    fill: { color: COLORS.cardBg },
    line: { color: COLORS.light, width: 1 },
    rectRadius: 0.1
  });
  // 图标圆
  const iconCircle = card.addShape(pres.shapes.OVAL, {
    x: 0.3, y: 0.25, w: 0.6, h: 0.6,
    fill: { color: COLORS.secondary }
  });
  iconCircle.addText(icon, {
    x: 0, y: 0.05, w: 0.6, h: 0.5,
    fontSize: 20, color: COLORS.white, align: "center",
    fontFace: "Calibri"
  });
  card.addText(title, {
    x: 0.3, y: 1.0, w: w - 0.6, h: 0.4,
    fontSize: 16, bold: true, color: COLORS.text,
    fontFace: "Georgia"
  });
  card.addText(desc, {
    x: 0.3, y: 1.45, w: w - 0.6, h: h - 1.7,
    fontSize: 12, color: COLORS.gray,
    fontFace: "Calibri", valign: "top"
  });
  return card;
}

function addBulletItem(slide, x, y, w, text, color = COLORS.text) {
  slide.addShape(pres.shapes.OVAL, {
    x, y: y + 0.08, w: 0.12, h: 0.12,
    fill: { color: COLORS.accent }
  });
  slide.addText(text, {
    x: x + 0.22, y, w: w - 0.22, h: 0.35,
    fontSize: 14, color, fontFace: "Calibri", valign: "top"
  });
}

// ============================================================
// SLIDE 1: COVER
// ============================================================
{
  const slide = pres.addSlide();
  slide.background = { color: COLORS.dark };

  // 装饰图形 - 右侧圆形渐变
  slide.addShape(pres.shapes.OVAL, {
    x: 6.5, y: 0, w: 3.5, h: 3.5,
    fill: { color: COLORS.primary }
  });
  slide.addShape(pres.shapes.OVAL, {
    x: 7.8, y: 3.3, w: 2.2, h: 2.2,
    fill: { color: COLORS.accent }
  });

  // 装饰线条
  slide.addShape(pres.shapes.RECTANGLE, {
    x: CONTENT_X, y: 2.0, w: 0.8, h: 0.06,
    fill: { color: COLORS.accent }
  });

  // 主标题
  slide.addText("AI 智能问答助手", {
    x: CONTENT_X, y: 2.2, w: CONTENT_W, h: 1.2,
    fontSize: 44, bold: true, color: COLORS.white,
    fontFace: "Georgia", charSpacing: 2.5
  });

  // 副标题
  slide.addText("基于 DeepSeek API 的 Java Web 应用", {
    x: CONTENT_X, y: 3.3, w: CONTENT_W, h: 0.6,
    fontSize: 20, color: COLORS.light,
    fontFace: "Georgia", charSpacing: 1
  });

  // 底部信息
  slide.addShape(pres.shapes.RECTANGLE, {
    x: CONTENT_X, y: 4.6, w: 2, h: 0.02,
    fill: { color: COLORS.secondary }
  });
  slide.addText("Java 课程结课作业汇报", {
    x: CONTENT_X, y: 4.75, w: CONTENT_W, h: 0.4,
    fontSize: 14, color: COLORS.textLight,
    fontFace: "Calibri"
  });
  slide.addText("2026 年 11 月", {
    x: CONTENT_X, y: 5.05, w: CONTENT_W, h: 0.35,
    fontSize: 12, color: COLORS.gray,
    fontFace: "Calibri"
  });

  slide.render();
}

// ============================================================
// SLIDE 2: TABLE OF CONTENTS
// ============================================================
{
  const slide = pres.addSlide();
  slide.background = { color: COLORS.white };

  addSlideHeader(slide, "汇报目录", "Agenda");

  const items = [
    { num: "01", title: "项目概述", desc: "背景与目标" },
    { num: "02", title: "需求分析", desc: "功能与非功能需求" },
    { num: "03", title: "系统设计", desc: "架构与技术选型" },
    { num: "04", title: "核心功能", desc: "五大功能模块" },
    { num: "05", title: "AI 工程化实践", desc: "SDD 规约驱动开发" },
    { num: "06", title: "技术亮点", desc: "创新点与特色" },
    { num: "07", title: "测试验证", desc: "测试结果与达成" },
    { num: "08", title: "总结展望", desc: "心得与未来方向" },
  ];

  const startY = 1.2;
  const itemH = 0.5;
  const colW = (CONTENT_W - 0.5) / 2;

  items.forEach((item, i) => {
    const col = i % 2;
    const row = Math.floor(i / 2);
    const x = CONTENT_X + col * (colW + 0.5);
    const y = startY + row * (itemH + 0.15);

    // 编号
    slide.addText(item.num, {
      x, y, w: 0.6, h: itemH,
      fontSize: 22, bold: true, color: COLORS.secondary,
      fontFace: "Georgia", charSpacing: 1, valign: "middle"
    });

    // 标题
    slide.addText(item.title, {
      x: x + 0.65, y, w: colW - 0.65, h: 0.28,
      fontSize: 16, bold: true, color: COLORS.text,
      fontFace: "Calibri"
    });

    // 描述
    slide.addText(item.desc, {
      x: x + 0.65, y: y + 0.28, w: colW - 0.65, h: 0.22,
      fontSize: 11, color: COLORS.gray,
      fontFace: "Calibri"
    });

    // 连接线
    if (col === 0) {
      slide.addShape(pres.shapes.RECTANGLE, {
        x: x + 0.55, y: y + itemH / 2, w: 0.05, h: 0.02,
        fill: { color: COLORS.accent }
      });
    }
  });

  slide.render();
}

// ============================================================
// SLIDE 3: 项目概述
// ============================================================
{
  const slide = pres.addSlide();
  slide.background = { color: COLORS.white };

  addSlideHeader(slide, "项目概述", "Project Overview");

  // 左侧：项目背景
  const leftW = 4.2;
  const cardLeft = slide.addShape(pres.shapes.ROUNDED_RECTANGLE, {
    x: CONTENT_X, y: 1.3, w: leftW, h: 3.8,
    fill: { color: COLORS.cardBg },
    line: { color: COLORS.light, width: 1 },
    rectRadius: 0.1
  });

  cardLeft.addText("项目背景", {
    x: 0.3, y: 0.25, w: leftW - 0.6, h: 0.4,
    fontSize: 18, bold: true, color: COLORS.primary,
    fontFace: "Georgia"
  });

  cardLeft.addShape(pres.shapes.RECTANGLE, {
    x: 0.3, y: 0.7, w: 0.5, h: 0.04,
    fill: { color: COLORS.accent }
  });

  cardLeft.addText("随着大语言模型（LLM）技术的快速发展，AI 对话助手已成为人们获取信息、提升效率的重要工具。", {
    x: 0.3, y: 0.95, w: leftW - 0.6, h: 1.0,
    fontSize: 13, color: COLORS.text, fontFace: "Calibri",
    valign: "top"
  });

  cardLeft.addText("本项目采用「传统 Java Web 技术 + AI 前沿技术」相结合的方式，开发了一款基于 DeepSeek 大模型 API 的 Web 版 AI 智能问答助手。", {
    x: 0.3, y: 2.0, w: leftW - 0.6, h: 1.2,
    fontSize: 13, color: COLORS.text, fontFace: "Calibri",
    valign: "top"
  });

  // 右侧：项目目标
  const rightX = CONTENT_X + leftW + 0.3;
  const rightW = CONTENT_W - leftW - 0.3;

  const cardRight = slide.addShape(pres.shapes.ROUNDED_RECTANGLE, {
    x: rightX, y: 1.3, w: rightW, h: 3.8,
    fill: { color: COLORS.dark },
    rectRadius: 0.1
  });

  cardRight.addText("项目目标", {
    x: 0.3, y: 0.25, w: rightW - 0.6, h: 0.4,
    fontSize: 18, bold: true, color: COLORS.white,
    fontFace: "Georgia"
  });

  cardRight.addShape(pres.shapes.RECTANGLE, {
    x: 0.3, y: 0.7, w: 0.5, h: 0.04,
    fill: { color: COLORS.accent }
  });

  const goals = [
    "掌握 Java Web 开发技术，巩固 Spring Boot、MVC 架构等核心知识",
    "学习 AI 大模型工程化编程方法，实践 SDD 规约驱动开发",
    "开发功能完整、界面美观的 AI 问答助手 Web 应用",
    "培养工程化思维和独立解决问题的能力"
  ];

  goals.forEach((goal, i) => {
    const gy = 1.0 + i * 0.7;
    // 编号圆
    cardRight.addShape(pres.shapes.OVAL, {
      x: 0.3, y: gy, w: 0.35, h: 0.35,
      fill: { color: COLORS.secondary }
    });
    cardRight.addText(String(i + 1), {
      x: 0.3, y: gy + 0.02, w: 0.35, h: 0.32,
      fontSize: 14, bold: true, color: COLORS.white,
      fontFace: "Georgia", align: "center"
    });
    cardRight.addText(goal, {
      x: 0.8, y: gy - 0.02, w: rightW - 1.1, h: 0.6,
      fontSize: 12, color: COLORS.light,
      fontFace: "Calibri", valign: "top"
    });
  });

  slide.render();
}

// ============================================================
// SLIDE 4: 需求分析
// ============================================================
{
  const slide = pres.addSlide();
  slide.background = { color: COLORS.white };

  addSlideHeader(slide, "需求分析", "Requirements Analysis");

  // 上方：功能需求统计
  const statY = 1.1;
  const statH = 1.2;
  const statW = (CONTENT_W - 0.6) / 3;

  const stats = [
    { num: "13", label: "功能需求", sub: "三个优先级", color: COLORS.secondary },
    { num: "10", label: "用户故事", sub: "覆盖全部场景", color: COLORS.accent },
    { num: "100%", label: "需求达成", sub: "全部功能实现", color: COLORS.success },
  ];

  stats.forEach((s, i) => {
    const x = CONTENT_X + i * (statW + 0.3);
    const card = slide.addShape(pres.shapes.ROUNDED_RECTANGLE, {
      x, y: statY, w: statW, h: statH,
      fill: { color: s.color },
      rectRadius: 0.1
    });
    card.addText(s.num, {
      x: 0, y: 0.15, w: statW, h: 0.55,
      fontSize: 36, bold: true, color: COLORS.white,
      fontFace: "Georgia", align: "center", charSpacing: 1
    });
    card.addText(s.label, {
      x: 0, y: 0.7, w: statW, h: 0.25,
      fontSize: 14, color: COLORS.white,
      fontFace: "Calibri", align: "center", bold: true
    });
    card.addText(s.sub, {
      x: 0, y: 0.93, w: statW, h: 0.2,
      fontSize: 10, color: "E0F7FA",
      fontFace: "Calibri", align: "center"
    });
  });

  // 下方：功能优先级表格
  const tableY = 2.8;
  const tableData = [
    [
      { text: "优先级", options: { bold: true, color: COLORS.white, fill: { color: COLORS.primary }, fontSize: 13, fontFace: "Calibri", align: "center", valign: "middle" } },
      { text: "核心功能", options: { bold: true, color: COLORS.white, fill: { color: COLORS.primary }, fontSize: 13, fontFace: "Calibri", align: "center", valign: "middle" } },
      { text: "功能数", options: { bold: true, color: COLORS.white, fill: { color: COLORS.primary }, fontSize: 13, fontFace: "Calibri", align: "center", valign: "middle" } },
    ],
    [
      { text: "P0 必须", options: { color: COLORS.text, fill: { color: COLORS.cardBg }, fontSize: 12, fontFace: "Calibri", align: "center", valign: "middle", bold: true } },
      { text: "消息发送、多轮对话、API 配置、会话列表", options: { color: COLORS.text, fill: { color: COLORS.cardBg }, fontSize: 12, fontFace: "Calibri", valign: "middle" } },
      { text: "4 项", options: { color: COLORS.text, fill: { color: COLORS.cardBg }, fontSize: 12, fontFace: "Calibri", align: "center", valign: "middle" } },
    ],
    [
      { text: "P1 重要", options: { color: COLORS.text, fill: { color: "FFFFFF" }, fontSize: 12, fontFace: "Calibri", align: "center", valign: "middle", bold: true } },
      { text: "新建会话、预设角色、历史记录、Mock 模式、会话切换", options: { color: COLORS.text, fill: { color: "FFFFFF" }, fontSize: 12, fontFace: "Calibri", valign: "middle" } },
      { text: "5 项", options: { color: COLORS.text, fill: { color: "FFFFFF" }, fontSize: 12, fontFace: "Calibri", align: "center", valign: "middle" } },
    ],
    [
      { text: "P2 一般", options: { color: COLORS.text, fill: { color: COLORS.cardBg }, fontSize: 12, fontFace: "Calibri", align: "center", valign: "middle", bold: true } },
      { text: "自定义角色、删除会话、参数配置、清空历史", options: { color: COLORS.text, fill: { color: COLORS.cardBg }, fontSize: 12, fontFace: "Calibri", valign: "middle" } },
      { text: "4 项", options: { color: COLORS.text, fill: { color: COLORS.cardBg }, fontSize: 12, fontFace: "Calibri", align: "center", valign: "middle" } },
    ],
  ];

  slide.addTable(tableData, {
    x: CONTENT_X, y: tableY, w: CONTENT_W, h: 2.2,
    colW: [1.2, 6.5, 1.3],
    rowH: [0.45, 0.45, 0.45, 0.45],
    border: { type: "none" },
    autoPage: false
  });

  slide.render();
}

// ============================================================
// SLIDE 5: 系统架构设计
// ============================================================
{
  const slide = pres.addSlide();
  slide.background = { color: COLORS.white };

  addSlideHeader(slide, "系统架构设计", "System Architecture");

  // MVC 五层架构图（从上到下）
  const layers = [
    { name: "表示层", sub: "Thymeleaf + HTML/CSS/JS", color: COLORS.secondary, y: 1.3 },
    { name: "控制层", sub: "Spring MVC Controller", color: "1976D2", y: 2.1 },
    { name: "业务层", sub: "Service - 核心业务逻辑", color: COLORS.primary, y: 2.9 },
    { name: "AI 服务层", sub: "策略模式 - DeepSeek/Mock", color: COLORS.accent, y: 3.7 },
    { name: "数据访问层", sub: "Repository - JSON 持久化", color: COLORS.dark, y: 4.5 },
  ];

  const layerW = 5.2;
  const layerH = 0.65;
  const layerX = CONTENT_X + 0.2;

  layers.forEach((layer, i) => {
    // 层卡片
    const card = slide.addShape(pres.shapes.ROUNDED_RECTANGLE, {
      x: layerX, y: layer.y, w: layerW, h: layerH,
      fill: { color: layer.color },
      rectRadius: 0.08
    });

    card.addText(layer.name, {
      x: 0.3, y: 0.1, w: 1.5, h: 0.5,
      fontSize: 16, bold: true, color: COLORS.white,
      fontFace: "Georgia", valign: "middle"
    });

    card.addText(layer.sub, {
      x: 2.0, y: 0.1, w: layerW - 2.3, h: 0.5,
      fontSize: 12, color: "E3F2FD",
      fontFace: "Calibri", valign: "middle", align: "right"
    });

    // 箭头（除了最后一层）
    if (i < layers.length - 1) {
      slide.addShape(pres.shapes.DOWN_ARROW, {
        x: layerX + layerW / 2 - 0.15, y: layer.y + layerH + 0.03, w: 0.3, h: 0.15,
        fill: { color: COLORS.textLight }
      });
    }
  });

  // 右侧技术栈
  const techX = layerX + layerW + 0.5;
  const techW = CONTENT_W - (techX - CONTENT_X) - 0.2;

  slide.addText("技术栈", {
    x: techX, y: 1.3, w: techW, h: 0.35,
    fontSize: 15, bold: true, color: COLORS.primary,
    fontFace: "Georgia"
  });

  slide.addShape(pres.shapes.RECTANGLE, {
    x: techX, y: 1.68, w: 0.4, h: 0.03,
    fill: { color: COLORS.accent }
  });

  const techs = [
    "Spring Boot 2.7.x",
    "Thymeleaf 模板引擎",
    "OkHttp3 HTTP 客户端",
    "Lombok 简化代码",
    "AES 对称加密",
    "JSON 文件持久化",
    "Maven Wrapper"
  ];

  techs.forEach((tech, i) => {
    const ty = 1.9 + i * 0.34;
    slide.addShape(pres.shapes.OVAL, {
      x: techX, y: ty + 0.07, w: 0.08, h: 0.08,
      fill: { color: COLORS.secondary }
    });
    slide.addText(tech, {
      x: techX + 0.18, y: ty, w: techW - 0.18, h: 0.26,
      fontSize: 11, color: COLORS.text,
      fontFace: "Calibri"
    });
  });

  slide.render();
}

// ============================================================
// SLIDE 6: 核心功能
// ============================================================
{
  const slide = pres.addSlide();
  slide.background = { color: COLORS.white };

  addSlideHeader(slide, "核心功能", "Core Features");

  const features = [
    { icon: "💬", title: "智能对话", desc: "多轮上下文对话，支持流式体验，自动维护对话历史" },
    { icon: "🎭", title: "角色系统", desc: "5 个预设角色 + 自定义角色，系统提示词定义风格" },
    { icon: "📁", title: "会话管理", desc: "多会话独立保存，新建/切换/删除/导出，JSON 持久化" },
    { icon: "🧪", title: "Mock 模式", desc: "未配置 API 时自动降级，模拟回复支持角色感知" },
    { icon: "🔒", title: "安全机制", desc: "AES 加密存储 API Key，输入校验，XSS 防护" },
  ];

  const cardW = (CONTENT_W - 0.6) / 3;
  const cardH = 1.65;
  const startY = 1.35;

  // 第一行 3 个
  features.slice(0, 3).forEach((f, i) => {
    addFeatureCard(slide,
      CONTENT_X + i * (cardW + 0.3),
      startY,
      cardW, cardH,
      f.icon, f.title, f.desc
    );
  });

  // 第二行 2 个（居中）
  const row2Y = startY + cardH + 0.3;
  const row2StartX = CENTER_X - cardW - 0.15;
  features.slice(3).forEach((f, i) => {
    addFeatureCard(slide,
      row2StartX + i * (cardW + 0.3),
      row2Y,
      cardW, cardH,
      f.icon, f.title, f.desc
    );
  });

  slide.render();
}

// ============================================================
// SLIDE 7: AI 工程化实践
// ============================================================
{
  const slide = pres.addSlide();
  slide.background = { color: COLORS.white };

  addSlideHeader(slide, "AI 大模型工程化实践", "AI Engineering Practice");

  // 左侧：SDD 规约驱动
  const leftW = 4.3;
  const card = slide.addShape(pres.shapes.ROUNDED_RECTANGLE, {
    x: CONTENT_X, y: 1.3, w: leftW, h: 3.85,
    fill: { color: COLORS.dark },
    rectRadius: 0.1
  });

  card.addText("SDD 规约驱动开发", {
    x: 0.3, y: 0.25, w: leftW - 0.6, h: 0.4,
    fontSize: 18, bold: true, color: COLORS.white,
    fontFace: "Georgia"
  });

  card.addShape(pres.shapes.RECTANGLE, {
    x: 0.3, y: 0.7, w: 0.5, h: 0.04,
    fill: { color: COLORS.accent }
  });

  const sddItems = [
    { title: "意图表达", desc: "明确项目目标和设计理念" },
    { title: "需求分解", desc: "拆解为 10 个用户故事，分层管理" },
    { title: "规格约束", desc: "技术/架构/质量/安全约束定义" },
    { title: "测试评测集", desc: "19 项功能 + 7 项非功能测试" },
  ];

  sddItems.forEach((item, i) => {
    const iy = 1.0 + i * 0.75;
    card.addShape(pres.shapes.OVAL, {
      x: 0.3, y: iy + 0.05, w: 0.3, h: 0.3,
      fill: { color: COLORS.secondary }
    });
    card.addText(String(i + 1), {
      x: 0.3, y: iy + 0.07, w: 0.3, h: 0.26,
      fontSize: 12, bold: true, color: COLORS.white,
      fontFace: "Georgia", align: "center"
    });
    card.addText(item.title, {
      x: 0.7, y: iy, w: leftW - 1.0, h: 0.3,
      fontSize: 14, bold: true, color: COLORS.white,
      fontFace: "Calibri"
    });
    card.addText(item.desc, {
      x: 0.7, y: iy + 0.3, w: leftW - 1.0, h: 0.3,
      fontSize: 11, color: COLORS.textLight,
      fontFace: "Calibri"
    });
  });

  // 右侧：AI Agent 辅助 + 人工审批
  const rightX = CONTENT_X + leftW + 0.3;
  const rightW = CONTENT_W - leftW - 0.3;

  // AI Agent 辅助
  const agentCard = slide.addShape(pres.shapes.ROUNDED_RECTANGLE, {
    x: rightX, y: 1.3, w: rightW, h: 1.7,
    fill: { color: COLORS.cardBg },
    line: { color: COLORS.light, width: 1 },
    rectRadius: 0.1
  });

  agentCard.addText("AI Agent 辅助开发", {
    x: 0.3, y: 0.2, w: rightW - 0.6, h: 0.35,
    fontSize: 15, bold: true, color: COLORS.primary,
    fontFace: "Georgia"
  });

  const agentItems = [
    "代码生成：根据 SDD 规约生成骨架代码",
    "文档生成：自动生成各类项目文档",
    "调试辅助：快速定位和修复 Bug"
  ];

  agentItems.forEach((item, i) => {
    const iy = 0.6 + i * 0.38;
    agentCard.addShape(pres.shapes.OVAL, {
      x: 0.3, y: iy + 0.08, w: 0.1, h: 0.1,
      fill: { color: COLORS.accent }
    });
    agentCard.addText(item, {
      x: 0.5, y: iy, w: rightW - 0.8, h: 0.3,
      fontSize: 12, color: COLORS.text,
      fontFace: "Calibri"
    });
  });

  // 人工审批
  const reviewCard = slide.addShape(pres.shapes.ROUNDED_RECTANGLE, {
    x: rightX, y: 3.2, w: rightW, h: 1.95,
    fill: { color: COLORS.cardBg },
    line: { color: COLORS.light, width: 1 },
    rectRadius: 0.1
  });

  reviewCard.addText("高风险动作人工审批", {
    x: 0.3, y: 0.2, w: rightW - 0.6, h: 0.35,
    fontSize: 15, bold: true, color: COLORS.primary,
    fontFace: "Georgia"
  });

  const reviewItems = [
    "API 调用模块：验证异常处理和超时",
    "加密算法实现：验证加解密正确性",
    "数据结构变更：验证兼容性方案"
  ];

  reviewItems.forEach((item, i) => {
    const iy = 0.6 + i * 0.38;
    reviewCard.addShape(pres.shapes.OVAL, {
      x: 0.3, y: iy + 0.08, w: 0.1, h: 0.1,
      fill: { color: COLORS.success }
    });
    reviewCard.addText(item, {
      x: 0.5, y: iy, w: rightW - 0.8, h: 0.3,
      fontSize: 12, color: COLORS.text,
      fontFace: "Calibri"
    });
  });

  slide.render();
}

// ============================================================
// SLIDE 8: 技术亮点
// ============================================================
{
  const slide = pres.addSlide();
  slide.background = { color: COLORS.white };

  addSlideHeader(slide, "技术亮点与创新", "Technical Highlights");

  const highlights = [
    {
      num: "01",
      title: "策略模式 AI 服务层",
      desc: "DeepSeek API 和 Mock 模式无缝切换，新增 AI 服务只需实现接口，符合开闭原则",
      color: COLORS.secondary
    },
    {
      num: "02",
      title: "SDD 规约驱动开发",
      desc: "实践 AI 大模型工程化编程，将「想说什么」转化为「可验收的规格」，提升开发效率和质量",
      color: COLORS.accent
    },
    {
      num: "03",
      title: "传统 + 前沿结合",
      desc: "既巩固 Java Web 传统技术，又探索 AI 大模型 API 调用和工程化实践",
      color: COLORS.primary
    },
    {
      num: "04",
      title: "轻量级持久化",
      desc: "JSON 文件存储无需数据库，封装 Repository 层，未来可平滑迁移到数据库",
      color: "00897B"
    },
  ];

  const cardW = (CONTENT_W - 0.3) / 2;
  const cardH = 1.85;

  highlights.forEach((h, i) => {
    const col = i % 2;
    const row = Math.floor(i / 2);
    const x = CONTENT_X + col * (cardW + 0.3);
    const y = 1.15 + row * (cardH + 0.2);

    const card = slide.addShape(pres.shapes.ROUNDED_RECTANGLE, {
      x, y, w: cardW, h: cardH,
      fill: { color: COLORS.cardBg },
      line: { color: COLORS.light, width: 1 },
      rectRadius: 0.1
    });

    // 左侧色条
    card.addShape(pres.shapes.RECTANGLE, {
      x: 0, y: 0.25, w: 0.06, h: cardH - 0.5,
      fill: { color: h.color }
    });

    // 编号
    card.addText(h.num, {
      x: 0.3, y: 0.2, w: 0.8, h: 0.5,
      fontSize: 28, bold: true, color: h.color,
      fontFace: "Georgia", charSpacing: 1
    });

    // 标题
    card.addText(h.title, {
      x: 1.1, y: 0.3, w: cardW - 1.4, h: 0.4,
      fontSize: 16, bold: true, color: COLORS.text,
      fontFace: "Georgia"
    });

    // 描述
    card.addText(h.desc, {
      x: 0.3, y: 0.85, w: cardW - 0.6, h: cardH - 1.0,
      fontSize: 12, color: COLORS.gray,
      fontFace: "Calibri", valign: "top"
    });
  });

  slide.render();
}

// ============================================================
// SLIDE 9: 测试验证
// ============================================================
{
  const slide = pres.addSlide();
  slide.background = { color: COLORS.white };

  addSlideHeader(slide, "系统测试与验证", "Testing & Verification");

  // 测试结果统计 - 大数字
  const resultY = 1.3;
  const resultW = (CONTENT_W - 0.9) / 4;

  const results = [
    { num: "19", label: "功能测试用例", sub: "全部通过", color: COLORS.secondary },
    { num: "6", label: "非功能测试", sub: "全部达标", color: COLORS.accent },
    { num: "100%", label: "需求达成率", sub: "用户故事全满足", color: COLORS.success },
    { num: "89", label: "代码质量评分", sub: "优秀", color: COLORS.primary },
  ];

  results.forEach((r, i) => {
    const x = CONTENT_X + i * (resultW + 0.3);
    const card = slide.addShape(pres.shapes.ROUNDED_RECTANGLE, {
      x, y: resultY, w: resultW, h: 1.5,
      fill: { color: COLORS.cardBg },
      line: { color: COLORS.light, width: 1 },
      rectRadius: 0.1
    });

    card.addText(r.num, {
      x: 0, y: 0.2, w: resultW, h: 0.65,
      fontSize: 32, bold: true, color: r.color,
      fontFace: "Georgia", align: "center", charSpacing: 1
    });
    card.addText(r.label, {
      x: 0, y: 0.85, w: resultW, h: 0.3,
      fontSize: 12, color: COLORS.text,
      fontFace: "Calibri", align: "center", bold: true
    });
    card.addText(r.sub, {
      x: 0, y: 1.1, w: resultW, h: 0.25,
      fontSize: 10, color: COLORS.gray,
      fontFace: "Calibri", align: "center"
    });
  });

  // 下方：遇到的困难与解决
  const issueY = 3.1;
  slide.addText("遇到的困难与解决方案", {
    x: CONTENT_X, y: issueY, w: CONTENT_W, h: 0.4,
    fontSize: 16, bold: true, color: COLORS.primary,
    fontFace: "Georgia"
  });

  const issues = [
    { problem: "Thymeleaf 模板 500 错误", solution: "发现 session 是保留字，修改变量名解决" },
    { problem: "Java 8 时间格式化", solution: "实体类添加格式化 getter 方法" },
    { problem: "沙箱权限限制", solution: "数据目录改到项目目录内" },
    { problem: "Maven 环境缺失", solution: "使用 Maven Wrapper 解决" },
  ];

  const issueW = (CONTENT_W - 0.6) / 2;
  const issueH = 0.55;

  issues.forEach((issue, i) => {
    const col = i % 2;
    const row = Math.floor(i / 2);
    const x = CONTENT_X + col * (issueW + 0.6);
    const y = issueY + 0.5 + row * (issueH + 0.15);

    // 问题（左侧红色小标）
    slide.addShape(pres.shapes.ROUNDED_RECTANGLE, {
      x, y, w: issueW, h: issueH,
      fill: { color: COLORS.cardBg },
      line: { color: COLORS.light, width: 1 },
      rectRadius: 0.08
    });

    slide.addText("问题", {
      x: x + 0.15, y: y + 0.1, w: 0.4, h: 0.2,
      fontSize: 9, color: "E53935",
      fontFace: "Calibri", bold: true, align: "center"
    });
    slide.addText(issue.problem, {
      x: x + 0.6, y: y + 0.08, w: issueW - 0.7, h: 0.25,
      fontSize: 11, color: COLORS.text,
      fontFace: "Calibri", bold: true
    });
    slide.addText(issue.solution, {
      x: x + 0.6, y: y + 0.3, w: issueW - 0.7, h: 0.22,
      fontSize: 10, color: COLORS.success,
      fontFace: "Calibri"
    });
  });

  slide.render();
}

// ============================================================
// SLIDE 10: 总结与展望
// ============================================================
{
  const slide = pres.addSlide();
  slide.background = { color: COLORS.white };

  addSlideHeader(slide, "总结与未来展望", "Summary & Outlook");

  // 左侧：心得体会
  const leftW = 4.3;
  const card = slide.addShape(pres.shapes.ROUNDED_RECTANGLE, {
    x: CONTENT_X, y: 1.3, w: leftW, h: 3.85,
    fill: { color: COLORS.cardBg },
    line: { color: COLORS.light, width: 1 },
    rectRadius: 0.1
  });

  card.addText("知识收获", {
    x: 0.3, y: 0.25, w: leftW - 0.6, h: 0.4,
    fontSize: 18, bold: true, color: COLORS.primary,
    fontFace: "Georgia"
  });

  card.addShape(pres.shapes.RECTANGLE, {
    x: 0.3, y: 0.7, w: 0.5, h: 0.04,
    fill: { color: COLORS.accent }
  });

  const gains = [
    "深入理解 Spring Boot MVC 架构和分层设计",
    "掌握设计模式在实际项目中的应用",
    "学习 AI 大模型 API 调用与工程化实践",
    "提升前端开发能力和用户体验设计意识",
    "掌握 SDD 规约驱动开发的方法论",
  ];

  gains.forEach((g, i) => {
    const gy = 0.95 + i * 0.6;
    card.addShape(pres.shapes.OVAL, {
      x: 0.3, y: gy + 0.08, w: 0.12, h: 0.12,
      fill: { color: COLORS.secondary }
    });
    card.addText(g, {
      x: 0.55, y: gy, w: leftW - 0.85, h: 0.5,
      fontSize: 12, color: COLORS.text,
      fontFace: "Calibri", valign: "top"
    });
  });

  // 右侧：未来展望
  const rightX = CONTENT_X + leftW + 0.3;
  const rightW = CONTENT_W - leftW - 0.3;

  const futureCard = slide.addShape(pres.shapes.ROUNDED_RECTANGLE, {
    x: rightX, y: 1.15, w: rightW, h: 4.0,
    fill: { color: COLORS.dark },
    rectRadius: 0.1
  });

  futureCard.addText("未来展望", {
    x: 0.3, y: 0.25, w: rightW - 0.6, h: 0.4,
    fontSize: 18, bold: true, color: COLORS.white,
    fontFace: "Georgia"
  });

  futureCard.addShape(pres.shapes.RECTANGLE, {
    x: 0.3, y: 0.7, w: 0.5, h: 0.04,
    fill: { color: COLORS.accent }
  });

  const futures = [
    { title: "流式输出", desc: "支持 SSE 流式输出，提升用户体验" },
    { title: "Markdown 渲染", desc: "代码高亮、公式渲染等富文本展示" },
    { title: "多模型支持", desc: "接入更多大模型 API（GPT、通义等）" },
    { title: "文件分析", desc: "支持上传文档进行智能问答" },
    { title: "多用户支持", desc: "增加用户系统，支持多人使用" },
  ];

  futures.forEach((f, i) => {
    const fy = 1.0 + i * 0.6;
    // 编号圆形背景
    const iconCircle = futureCard.addShape(pres.shapes.OVAL, {
      x: 0.3, y: fy, w: 0.35, h: 0.35,
      fill: { color: COLORS.secondary }
    });
    iconCircle.addText(String(i + 1), {
      x: 0, y: 0.03, w: 0.35, h: 0.3,
      fontSize: 13, bold: true, color: COLORS.white,
      fontFace: "Georgia", align: "center"
    });
    futureCard.addText(f.title, {
      x: 0.8, y: fy, w: rightW - 1.1, h: 0.25,
      fontSize: 13, bold: true, color: COLORS.white,
      fontFace: "Calibri"
    });
    futureCard.addText(f.desc, {
      x: 0.8, y: fy + 0.28, w: rightW - 1.1, h: 0.25,
      fontSize: 11, color: COLORS.textLight,
      fontFace: "Calibri"
    });
  });

  slide.render();
}

// ============================================================
// SLIDE 11: THANK YOU
// ============================================================
{
  const slide = pres.addSlide();
  slide.background = { color: COLORS.dark };

  // 装饰图形
  slide.addShape(pres.shapes.OVAL, {
    x: 0, y: 0, w: 3, h: 3,
    fill: { color: COLORS.primary }
  });
  slide.addShape(pres.shapes.OVAL, {
    x: 7.2, y: 2.8, w: 2.8, h: 2.8,
    fill: { color: COLORS.accent }
  });

  // 感谢语
  slide.addText("感谢聆听", {
    x: 0, y: 2.0, w: SLIDE_W, h: 1.2,
    fontSize: 52, bold: true, color: COLORS.white,
    fontFace: "Georgia", align: "center", charSpacing: 3
  });

  slide.addText("Thank You", {
    x: 0, y: 3.1, w: SLIDE_W, h: 0.6,
    fontSize: 24, color: COLORS.textLight,
    fontFace: "Georgia", align: "center", charSpacing: 2
  });

  slide.addShape(pres.shapes.RECTANGLE, {
    x: CENTER_X - 0.6, y: 3.8, w: 1.2, h: 0.03,
    fill: { color: COLORS.accent }
  });

  slide.addText("AI 智能问答助手 - Java 课程结课作业", {
    x: 0, y: 4.0, w: SLIDE_W, h: 0.4,
    fontSize: 14, color: COLORS.gray,
    fontFace: "Calibri", align: "center"
  });

  slide.render();
}

// ============================================================
// SAVE
// ============================================================
pres.writeFile({ fileName: "docs/AI智能问答助手-汇报PPT.pptx" })
  .then(() => console.log("汇报PPT生成成功: docs/AI智能问答助手-汇报PPT.pptx"))
  .catch(err => console.error("生成失败:", err));
