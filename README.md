# 坦克大战 · 手机版

一个纯前端、无依赖、可直接在手机浏览器玩的经典坦克大战复刻版。支持触屏摇杆与键盘操作，适合部署到 GitHub Pages。

## 功能

- 手机触屏：左侧虚拟摇杆移动，右侧按钮开火，长按连射
- 电脑键盘：方向键 / WASD 移动，空格 / J 开火，P 暂停
- 35 个 FC 原版风格关卡，敌军包含普通、快速、装甲与红色装甲车四种类型
- 砖墙可被击穿、钢墙不可破坏、水阻挡坦克、草丛可隐藏坦克
- 保护基地、生命值、得分、关卡进度、暂停、重新开始
- 使用 Web Audio 合成音效，无外部素材
- 响应式布局，适配刘海屏与不同手机尺寸

## 本地运行

直接双击 `index.html` 即可运行。也可以启动一个本地服务器：

```bash
python -m http.server 8000
```

然后访问 <http://localhost:8000>。

## 部署到 GitHub Pages

1. 在 GitHub 新建一个仓库，例如 `tank-battle-mobile`
2. 在本目录执行：

```bash
git init
git add .
git commit -m "Init mobile tank battle"
git branch -M main
git remote add origin https://github.com/你的用户名/tank-battle-mobile.git
git push -u origin main
```

3. 进入仓库页面：`Settings` → `Pages` → `Build and deployment`
4. Source 选择 `Deploy from a branch`，Branch 选择 `main`，目录选择 `/root`，保存
5. 等待部署完成后，访问 `https://你的用户名.github.io/tank-battle-mobile/`

## 项目结构

```text
坦克大战/
├── index.html        # 页面结构
├── css/style.css     # 响应式样式
├── js/game.js        # 游戏逻辑与渲染
├── LICENSE           # MIT 许可证
└── README.md         # 项目说明
```

## 玩法说明

- 每关 20 辆敌军、场上同时最多 4 辆，消灭全部敌军即可过关
- 每关最后一辆是红色装甲车，击毁得分 500
- 自己的坦克有 3 条生命，重生后有短暂无敌护盾
- 敌军子弹击中基地会直接失败
- 砖墙被击中后会逐块破损，钢墙无法破坏
- 驶入草丛时坦克会被草丛遮盖

## 许可证

MIT License
