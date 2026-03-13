# 中医管理系统控制台 (TCM Manager Console)

基于React和Ant Design构建的中医药材和药方管理系统，将原有的HTML页面转换为现代化的React应用。

## 功能特点

- 🏠 **主页**：系统概览、中医简介和统计信息
- 🌿 **药材库**：中药材的查看、搜索、添加、编辑和删除
- 📜 **药方库**：经典方剂的管理，支持药材组成和分页浏览
- 🤖 **中医智能体**：AI辅助的中医问答和症状分析
- 🔔 **消息通知**：系统通知和消息管理
- ⚙️ **系统设置**：用户设置和系统配置

## 技术栈

- **React 18** - 前端框架
- **Ant Design 5** - UI组件库
- **React Testing Library** - 测试框架
- **ES6+** - 现代JavaScript语法

## 项目结构

```
tcm-manager-console/
├── public/                 # 静态资源
│   ├── index.html         # 主HTML文件
│   └── favicon.ico        # 网站图标
├── src/                   # 源代码
│   ├── components/        # 可复用组件
│   │   ├── Header.js      # 顶部导航栏
│   │   └── Sidebar.js     # 侧边栏导航
│   ├── pages/            # 页面组件
│   │   ├── LoginPage.js   # 登录页面
│   │   ├── HomePage.js    # 主页
│   │   ├── HerbsPage.js   # 药材库页面
│   │   ├── PrescriptionsPage.js  # 药方库页面
│   │   ├── AgentPage.js   # 中医智能体页面
│   │   ├── NotificationsPage.js  # 消息通知页面
│   │   └── SettingsPage.js # 系统设置页面
│   ├── utils/            # 工具函数
│   │   └── mockData.js   # 模拟数据
│   ├── App.js            # 主应用组件
│   ├── App.test.js       # 应用测试
│   ├── index.js          # 应用入口
│   ├── setupTests.js     # 测试配置
│   └── styles.css        # 全局样式
├── tests/                # 测试文件
├── package.json          # 依赖配置
└── README.md            # 项目说明
```

## 快速开始

### 安装依赖

```bash
cd tcm-manager-console
npm install
```

### 启动开发服务器

```bash
npm start
```

应用将在 [http://localhost:3000](http://localhost:3000) 启动。

### 运行测试

```bash
npm test
```

### 构建生产版本

```bash
npm run build
```

## 开发指南

### 代码规范

1. **组件命名**：使用PascalCase命名组件文件
2. **函数组件**：优先使用函数组件和React Hooks
3. **代码注释**：为复杂逻辑添加详细注释
4. **错误处理**：使用try-catch处理异步错误
5. **响应式设计**：使用Ant Design的Grid系统确保移动端兼容

### 数据管理

- 使用React状态管理局部数据
- 模拟数据位于 `src/utils/mockData.js`
- 实际项目中应替换为API调用

### 样式规范

- 使用Ant Design的主题系统
- 自定义样式写在 `src/styles.css`
- 组件内联样式使用style属性
- 优先使用Ant Design组件样式

## 测试说明

项目包含完整的测试用例：

1. **单元测试**：测试组件的基本功能
2. **集成测试**：测试组件之间的交互
3. **模拟测试**：使用Jest模拟函数和API调用

运行测试：
```bash
npm test -- --watchAll  # 监听模式
npm test -- --coverage  # 生成覆盖率报告
```

## 部署说明

### 构建优化

1. 运行 `npm run build` 生成优化后的生产版本
2. 构建文件位于 `build/` 目录
3. 使用Nginx或Apache部署静态文件

### 环境变量

创建 `.env` 文件配置环境变量：
```env
REACT_APP_API_URL=https://api.yourdomain.com
REACT_APP_VERSION=1.0.0
```

## 故障排除

### 常见问题

1. **依赖安装失败**：清除npm缓存并重新安装
   ```bash
   npm cache clean --force
   npm install
   ```

2. **Ant Design样式丢失**：检查是否正确导入Ant Design样式
   ```javascript
   import 'antd/dist/reset.css';
   ```

3. **测试失败**：确保所有依赖已安装
   ```bash
   npm install --save-dev @testing-library/react @testing-library/jest-dom
   ```

### 开发工具

- **React Developer Tools**：React调试工具
- **Redux DevTools**：状态管理调试
- **ESLint**：代码质量检查

## 贡献指南

1. Fork项目仓库
2. 创建功能分支 (`git checkout -b feature/amazing-feature`)
3. 提交更改 (`git commit -m 'Add amazing feature'`)
4. 推送到分支 (`git push origin feature/amazing-feature`)
5. 开启Pull Request

## 许可证

MIT License - 详见LICENSE文件

## 联系信息

如有问题或建议，请通过以下方式联系：
- 邮箱：support@tcm.com
- 项目地址：[https://github.com/yourusername/tcm-manager-console](https://github.com/yourusername/tcm-manager-console)

---

**中医管理系统控制台** - 传承中医智慧，科技助力健康