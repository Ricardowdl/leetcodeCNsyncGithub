# LeetSync (LeetCode CN Version)

LeetSync 是一个 Chrome 扩展程序，可以将你在 [LeetCode CN](https://leetcode.cn/) (力扣) 上的提交自动同步到你选择的 GitHub 仓库中。
本项目基于原版 LeetSync 修改，增加了对 LeetCode 国内版的支持。

## 功能特性

- 自动同步 LeetCode CN 的提交代码到 GitHub。
- 支持自动创建新文件或更新现有文件。
- 方便追踪刷题进度和分享解题代码。

## 安装与配置指南

### 1. 获取项目代码并安装依赖

首先克隆本项目到本地，并安装相关依赖：

```bash
npm install
```

### 2. 创建 GitHub OAuth App

你需要创建一个 GitHub OAuth 应用来获取 API 访问权限：

1.  登录 GitHub，进入 **Settings** -> **Developer settings** -> **OAuth Apps** (或者直接访问 [这里](https://github.com/settings/developers))。
2.  点击 **New OAuth App** 按钮。
3.  填写以下信息：
    -   **Application name**: `LeetSync` (或者你喜欢的名字)
    -   **Homepage URL**: `https://github.com` (可以填任意 URL)
    -   **Authorization callback URL**: `https://github.com/` (注意：**必须**填这个，因为扩展代码中使用了 `https://github.com/?referrer=leetsync` 作为回调)
4.  点击 **Register application**。

### 3. 获取 Client ID 和 Secret

创建成功后，在应用的详情页面：

1.  复制 **Client ID**。
2.  点击 **Generate a new client secret** 按钮，生成并复制 **Client Secret**。

### 4. 更新配置文件

1.  在项目 `src` 目录下，找到 `config.example.js` 文件。
2.  将其复制并重命名为 `config.production.js`。
3.  编辑 `src/config.production.js`，填入刚才获取的 Client ID 和 Secret：

```javascript
module.exports = {
  GITHUB_CLIENT_ID: '你的_Client_ID', 
  GITHUB_CLIENT_SECRET: '你的_Client_Secret', 
  GITHUB_REDIRECT_URI: 'https://github.com/?referrer=leetsync',
};
```

### 5. 构建项目

执行以下命令打包项目：

```bash
npm run build
```

打包完成后，会在项目根目录下生成一个 `build` 文件夹。

### 6. 安装扩展到 Chrome

1.  打开 Chrome 浏览器，在地址栏输入 `chrome://extensions/` 并回车。
2.  在右上角启用 **"开发者模式" (Developer mode)**。
3.  点击左上角的 **"加载已解压的扩展程序" (Load unpacked extension)**。
4.  选择项目目录下的 `build` 文件夹。

## 使用说明

1.  **连接 GitHub**：点击 Chrome 浏览器工具栏中的 LeetSync 图标，点击 "Authenticate" 按钮进行 GitHub 授权。
2.  **配置仓库**：授权成功后，选择你想要同步代码的 GitHub 仓库（如果没有，建议先在 GitHub 上创建一个新的空仓库）。
3.  **开始刷题**：
    -   前往 [LeetCode CN](https://leetcode.cn/) 解决一个问题。
    -   提交代码并通过后，LeetSync 会自动将代码推送到你配置的 GitHub 仓库中。
    -   你可以去 GitHub 仓库查看同步结果。

## 常见问题

- **为什么没有同步？**
  请检查是否已经成功连接 GitHub 并且选择了正确的仓库。同时确保你的 LeetCode 提交是 "Accepted" (通过) 状态。

## 贡献

欢迎提交 Issue 和 Pull Request 来改进本项目。

## License

[MIT License](LICENSE)
