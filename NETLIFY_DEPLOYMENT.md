# Netlify 上线指南

本项目是纯静态 HTML、CSS、JavaScript 网站，不需要安装依赖或执行构建命令。Netlify 会直接发布项目根目录。

## 一、推送到 GitHub

### 1. 在 GitHub 创建仓库

1. 登录 [GitHub](https://github.com/)。
2. 点击右上角 `+`，选择 `New repository`。
3. 输入仓库名称，例如 `luxe-silk-store`。
4. 选择公开或私有仓库。
5. 不要勾选自动创建 `README`、`.gitignore` 或许可证，避免与本地文件冲突。
6. 点击 `Create repository`。

### 2. 初始化本地仓库并提交

在项目目录执行：

```bash
cd /Users/max/vibe-projects/todo-app
git init
git add .
git commit -m "初始化跨境女装独立站"
git branch -M main
```

### 3. 关联并推送 GitHub

将下面地址中的 `你的用户名` 和仓库名替换为实际值：

```bash
git remote add origin https://github.com/你的用户名/luxe-silk-store.git
git push -u origin main
```

如果使用 SSH：

```bash
git remote add origin git@github.com:你的用户名/luxe-silk-store.git
git push -u origin main
```

## 二、在 Netlify 一键发布

1. 登录 [Netlify](https://app.netlify.com/)。
2. 进入项目列表，选择添加新项目或从 Git 仓库导入现有项目。
3. 选择 `GitHub` 并完成授权。
4. 选择刚创建的 `luxe-silk-store` 仓库。
5. 生产分支选择 `main`。
6. 构建命令保持为空。
7. 发布目录填写 `.`。仓库中的 `netlify.toml` 也会自动提供相同配置。
8. 点击部署按钮，等待状态显示为已发布。

以后执行以下命令即可自动触发新部署：

```bash
git add .
git commit -m "更新网站内容"
git push
```

## 三、自定义域名与 SSL

### 1. 添加域名

1. 打开 Netlify 项目。
2. 进入域名管理页面。
3. 选择添加已有域名，输入已购买的域名，例如 `luxesilk.com`。
4. 按 Netlify 页面提示配置 DNS。

可以选择以下方式之一：

- 使用 Netlify DNS：在域名注册商处把域名服务器修改为 Netlify 提供的地址。
- 保留现有 DNS：按照 Netlify 提示添加根域名和 `www` 所需的 DNS 记录。

建议将 `www.luxesilk.com` 和 `luxesilk.com` 都加入项目，并选择其中一个作为主域名。Netlify 会将另一个域名重定向到主域名。

### 2. 启用 HTTPS

域名 DNS 正确指向 Netlify 后，Netlify 会自动申请并续期 Let’s Encrypt SSL 证书。

在域名管理的 HTTPS 页面确认：

- 证书状态正常。
- 强制 HTTPS 已启用。
- `https://luxesilk.com` 和 `https://www.luxesilk.com` 均可访问。

DNS 和证书生效可能需要一段时间。不要在所有子域名都准备好之前启用不可逆的 HSTS 预加载。

## 四、部署后的功能说明

- `index.html`、`style.css` 和 `script.js` 会从项目根目录直接发布。
- `netlify.toml` 的重写规则会让不存在的站内路径回到 `index.html`。
- 购物车、语言偏好和筛选功能全部在浏览器端运行，不需要服务器或数据库。
- 购物车与语言偏好使用 `localStorage`，刷新页面后仍会保留。
- 本地地址、Netlify 默认域名和自定义域名的数据彼此独立，不会自动共享购物车内容。
- 外部字体、Tailwind CDN 和 Unsplash 图片需要访客网络可以访问对应服务。

## 五、访问线上网站

首次部署完成后，Netlify 会生成类似下面的默认地址：

```text
https://项目名称.netlify.app
```

可以在项目概览页面点击该地址访问网站，也可以在域名管理中修改 Netlify 子域名。

自定义域名配置完成后，使用：

```text
https://你的域名.com
```

## 六、回滚部署

如果新版本出现问题：

1. 打开 Netlify 项目的部署记录。
2. 找到上一个正常部署。
3. 选择将该部署恢复为当前生产版本。

也可以在 Git 中恢复代码后重新推送：

```bash
git revert 提交编号
git push
```
