# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

```js
export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...

      // Remove tseslint.configs.recommended and replace with this
      tseslint.configs.recommendedTypeChecked,
      // Alternatively, use this for stricter rules
      tseslint.configs.strictTypeChecked,
      // Optionally, add this for stylistic rules
      tseslint.configs.stylisticTypeChecked,

      // Other configs...
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```

## Docker 部署

本项目支持 Docker 部署，提供了生产环境和开发环境两种配置。

### 生产环境部署

使用 Docker Compose 构建并运行生产版本：

```bash
# 构建并启动容器
docker-compose up -d

# 查看日志
docker-compose logs -f

# 停止容器
docker-compose down
```

应用将在 `http://localhost:8080` 上运行。

### 开发环境部署

使用开发模式 Docker Compose 配置：

```bash
# 启动开发服务器
docker-compose -f docker-compose.dev.yml up

# 后台运行
docker-compose -f docker-compose.dev.yml up -d

# 停止容器
docker-compose -f docker-compose.dev.yml down
```

开发服务器将在 `http://localhost:5173` 上运行，支持热模块替换（HMR）。

### 直接使用 Dockerfile

#### 生产构建

```bash
# 构建镜像
docker build -t fly-friends-app .

# 运行容器
docker run -d -p 8080:80 --name fly-friends-app fly-friends-app
```

#### 开发模式

```bash
# 构建开发镜像
docker build -f Dockerfile.dev -t fly-friends-app-dev .

# 运行开发容器
docker run -d -p 5173:5173 -v $(pwd):/app -v /app/node_modules --name fly-friends-app-dev fly-friends-app-dev
```

### 说明

- **生产环境**: 使用多阶段构建，先构建应用，然后用 Nginx 服务静态文件
- **开发环境**: 使用 Node.js 运行 Vite 开发服务器，支持热重载
- **端口映射**: 
  - 生产环境: 8080 (主机) -> 80 (容器)
  - 开发环境: 5173 (主机) -> 5173 (容器)
