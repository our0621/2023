# 2023

使用 Vue 3 和 Vite 构建的静态网页项目。

## 环境要求

- Node.js（建议与项目依赖兼容的 Node.js 18）
- npm

## 本地开发

安装依赖：

```bash
npm install
```

启动本地开发服务器：

```bash
npm run dev
```

Vite 会在终端中输出本地访问地址。

## 构建

执行生产构建：

```bash
npm run build
```

构建产物默认输出到项目根目录下的 `dist`。其中包含：

- 由 Vite 打包生成的页面、脚本和样式
- `public` 目录中的静态资源（例如 `sakura-less.js`、音频和图片）

可以在本地预览构建结果：

```bash
npm run preview
```

## GitHub Pages 部署

项目通过 GitHub Actions 自动构建并部署到 GitHub Pages。

工作流位于 `.github/workflows/deploy.yml`，其主要流程为：

1. 检出 `master` 分支代码。
2. 安装依赖并执行 `npm run build`。
3. 将 `dist` 目录上传为 Pages 部署产物。
4. 部署到 GitHub Pages。

向 `master` 分支推送代码，或者在仓库的 **Actions** 页面手动重新运行对应工作流，即可触发部署。

GitHub 仓库需要在 **Settings → Pages → Build and deployment** 中将 Source 设置为 **GitHub Actions**。不要选择从分支直接部署源码目录，否则可能发布到的是仓库根目录的源码 `index.html`，而不是 Vite 的构建产物。

本项目部署在项目路径下（例如 `https://our0621.github.io/2023/`）。因此 Vite 的 `base` 使用相对路径，以便打包后的资源可以在该项目子路径下加载。

部署完成后，页面地址通常为：

```text
https://our0621.github.io/2023/
```

## 部署常见问题

### 页面报错 `Failed to resolve module specifier "vue"`

这通常表示 Pages 发布了源码目录中的 `index.html`，浏览器直接加载了 `src/main.js`，而不是发布 Vite 构建后的 `dist`。

请确认 Pages 的 Source 已设置为 **GitHub Actions**，并检查最近一次部署工作流是否成功执行。

### `sakura-less.js` 返回 404

确认最新部署产物中包含根目录的 `sakura-less.js`。该文件位于 `public`，执行 `npm run build` 后应复制到 `dist/sakura-less.js`。

如果浏览器仍访问旧版本，可清除缓存或强制刷新。部署工作流成功后也可以直接访问：

```text
https://our0621.github.io/2023/sakura-less.js
```