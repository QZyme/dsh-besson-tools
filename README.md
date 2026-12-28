# dsh-besson-tools

北山Besson（BeiShan_Besson）Minecraft 模组开发教程的 **DSH 插件**：**11 个独立组件**（每个工具一个组件），覆盖「检索 → 路线规划 → 版本迁移对比 → 环境搭建 → 正文抓取 → 工程体检 → 骨架生成 → 中文映射」全流程；内置 **Web 左栏面板**（v2.8.0 四页签：总览 / 速查 / 工具 / 指南；宿主路由 `/api/dsh-besson-tools/index` 下发全量章节索引，支持离线章节速查）。

- 教程站：https://beishanair.github.io/
- 主仓库（Skill + MCP + 插件三件套）：https://github.com/QZyme/Besson-Tools
- 数据：站点 217 篇（2026-12-13 复核），212 章节 + 4 独立文章 + 1 教程总汇页；站点 2026-12 起把文章标题改成「标题 + 版本 + 加载器」，插件同时保留原名（title）与站点原文（siteTitle）

## 安装（两种方式任选）

**方式 1 · DSH 插件栏（推荐）**：打开 DSH → 插件栏 → 「添加插件」→ 输入 GitHub 仓库地址

```
https://github.com/QZyme/dsh-besson-tools
```

或本仓库源码目录（下载解压后选择该目录即可）。

安装后插件页会显示 **11 个组件**（`besson-tutorial-lookup` … `besson-tutorial-env` + `besson-mod-project` / `besson-mod-migrate` / `besson-mod-scaffold` / `besson-mod-mapping`，每工具一行），所有会话可用 11 个 `besson_*` 工具；左上栏出现「北山 Besson 模组助手」入口面板（含实时数据）。

**支持的 DSH 版本**：0.4.0-rc.1（`engines.dsh: ^0.4.0-rc.1`；已在 0.4.0-rc.1 桌面版实测：11 组件加载、11 个工具可调用、左栏面板可用）。内置预设「Besson 教程助手」已按 0.4 标准预设重建：新增 `progress-updates`、`tool-cordis`、`skill-filesystem.customSkillDirs`，移除已下线的 `workflow-ptc` / `tool-workflow` 与 delegation 分组；子代理三行按标准预设平铺，`applyPatch:false` 等 Besson 预设原有取舍保留。**0.3.x 用户请继续用 v2.7.0**（v2.8.0 的 `engines.dsh` 不再接受 0.3）。

**方式 2 · 预设内挂载（只在 Besson 预设里用，v2.5.0 起已内置，通常不需要）**：把仓库放进 `.dsh` 下任意目录，在预设插件列表加 7 行（与 `cordis.patch.yml` 相同）：

```yaml
- id: besson-tutorial-lookup
  name: dsh-besson-tools/lookup
- id: besson-tutorial-index
  name: dsh-besson-tools/index
- id: besson-tutorial-series
  name: dsh-besson-tools/series
- id: besson-tutorial-fetch
  name: dsh-besson-tools/fetch
- id: besson-tutorial-plan
  name: dsh-besson-tools/plan
- id: besson-tutorial-compare
  name: dsh-besson-tools/compare
- id: besson-tutorial-env
  name: dsh-besson-tools/env
```

## 组件与工具

bundle 补丁共 **12 行**（1 行客户端载体 + 11 个组件行，每个工具单独一个组件，互不依赖）：

| 组件 id | 模块 | 工具 | 作用 |
|---|---|---|---|
| `besson-tutorial-lookup` | `dsh-besson-tools/lookup` | `besson_tutorial_lookup` | 关键词检索章节（系列/版本/章节号/主题词，limit 1-25） |
| `besson-tutorial-index` | `dsh-besson-tools/index` | `besson_tutorial_index` | 六大系列总览：MC 版本、Java、章节数、缺号、数据健康 |
| `besson-tutorial-series` | `dsh-besson-tools/series` | `besson_tutorial_series` | 列某系列全部章节，或取单章详情（`chapter` 参数） |
| `besson-tutorial-fetch` | `dsh-besson-tools/fetch` | `besson_tutorial_fetch` | 抓取一篇教程正文（url 或 query 自动解析；仅站内 https） |
| `besson-tutorial-plan` | `dsh-besson-tools/plan` | `besson_tutorial_plan` | 按目标生成学习路线（新手/进阶/neoforge/forge/迁移/26.1） |
| `besson-tutorial-compare` | `dsh-besson-tools/compare` | `besson_tutorial_compare` | 两系列/版本工程与 API 差异对比（11 项） |
| `besson-tutorial-env` | `dsh-besson-tools/env` | `besson_tutorial_env` | 环境搭建清单与命令 |
| `besson-mod-project` | `dsh-besson-tools/mod-project` | `besson_mod_project` | 本地模组工程体检（loader/MC/清单/主类/问题清单） |
| `besson-mod-migrate` | `dsh-besson-tools/mod-migrate` | `besson_mod_migrate` | 跨系列迁移清单（构建/清单/注册/事件/数据生成） |
| `besson-mod-scaffold` | `dsh-besson-tools/mod-scaffold` | `besson_mod_scaffold` | 生成工程骨架（E 系列已对齐 26.1.2 / Loom 1.15 / 无 mappings 的新结构） |
| `besson-mod-mapping` | `dsh-besson-tools/mod-mapping` | `besson_mod_mapping` | 中文 ↔ 官方映射名对照 |

> 说明：`lib/index.js`（包主入口）注册宿主数据路由 `/api/dsh-besson-tools/usage` 与 `/api/dsh-besson-tools/index`（面板离线速查索引），左栏面板由精确包名行触发；11 个工具由 cordis.patch.yml 的 11 个组件行分别注册。

## 系列总览

| 系列 | MC | Loader | Java | 章节 |
|---|---|---|---|---|
| A | 1.20.1 | Fabric | 17 | 55 |
| B | 1.21.X | Fabric | 21 | 57 |
| C | 1.20.1 | Forge | 17 | 38 |
| D | 1.21.1 | NeoForge | 21 | 32 |
| E | 26.1 | Fabric | 25 | 30 |
| F | 26.1 | NeoForge | 25 | 待开更 |

## 版本与许可

- v2.8.0：适配 DSH 0.4.0-rc.1——内置预设按 0.4 标准预设重建（`progress-updates`、`tool-cordis`、`skill-filesystem.customSkillDirs`；移除已下线的 `workflow-ptc` / `tool-workflow` 及旧 delegation 分组）；`engines.dsh` 升为 `^0.4.0-rc.1`；`client.js` 与宿主路由接口核对无需改动，版本号统一 2.8.0
- v2.7.0：Web 面板重做（四页签：总览 / 速查 / 工具 / 指南；新增宿主路由 `/api/dsh-besson-tools/index` → 面板离线搜章节；26.1 环境速查、常见坑点、预设提示词一键复制）；`besson_mod_scaffold` 与 `besson_mod_project` 对齐 26.1 新工程（26.1.2 / Loader 0.19.3 / Loom 1.15-SNAPSHOT / Fabric API 0.151.0+26.1.2，无 mappings/Yarn）；站点 2026-12-14 复核无新增
- v2.6.0：适配 DSH 0.3.0-rc.1（`tool-document`、主题变量、`engines.dsh`）；站点标题同步 `siteTitle`；修正 E 系列缺号；MCP HTTP 单 transport 修复
- v2.5.0：bundle **内置「Besson 教程助手」agent 预设**（persona 工作流 + 11 工具集），安装插件即自动出现；`cordis.patch.yml` 含预设行
- v2.4.6：plan/lookup 工程优先（path/series/loader/mcVersion 参数）；lookup 计数区分标题/元数据命中
- v2.4.5：工具缺陷修复（工程体检模板清单/主入口识别、映射输出合法 JSON、检索评分标题优先、代码块行号清理）
- v2.4.4：面板「工具调用统计」（usage.json 持久化 + 宿主 /api/dsh-besson-tools/usage 路由）
- v2.4.3：左栏面板新增数据统计图表（系列分布柱状图/上下文开销表/数据新鲜度）与实时刷新；预设增加模组开发工作流提示词
- v2.4.2：面板实时数据（stats.json 自动刷新）、11 工具 / 11 组件（新增骨架生成 + 中文映射）、面板加载修复（精确包名载体行）、DSH 0.2.2-rc.1 实测
- v2.4.1：11 工具对齐（mod_project / mod_migrate）
- v2.4.0：版本号统一、9 组件、数据 207 篇（2026-10-29）
- v2.3.0：模组开发辅助（工程体检 + 迁移清单）、Web 左栏面板
- v2.2.0：7 工具、数据 217 篇、DSH 0.2.2-rc.1
- v2.1.0：数据同步、7 工具
- v2.0.0：组件拆分（7 个工具各自独立组件）
- v1.1.1：数据同步 2026-10-03
- v1.0.0：首个发布
