# PvZ2 Gardendless (PvZGE) 关卡音乐包 Mod

基于 **GP-Next**（`apiVersion: 2`，适配 PvZ2 Gardendless `0.16.x` / GP-Next `>=1.5.5 <1.6.0`）开发的关卡背景音乐替换模组。

本仓库发布为 **Release `v1.0.0`**（包内清单版本 `2.2.5`），共收录 **33 首/段** 统一响度对齐（约 `-14.5 dB ~ -15.3 dB`，防削波限幅）的音乐。

> **开源与自由使用声明**
> - 本模组的代码与配置文件（`mod_src/pack.json`、`mod_src/scripts/main.js`）采用 **MIT License** 开源，**欢迎任何人随意修改、二次创作、打包与分享**。
> - **音频版权归属原音乐创作者及相关权利人所有**，本模组仅供学习与同人交流使用。再次向每一位出色的音乐作者、音源作者与转载 UP 主致以诚挚感谢！

---

## 功能特性

- **13 个世界 Zombotany（时空钥匙巨人关单曲循环）**
  - 自动读取 `worldMap` 中的 `appearance === 'gargantuar'` 节点，并内置各世界时空钥匙巨人关 ID：
    - 第 8 关：海盗港湾（`pirate8`）、狂野西部（`cowboy8`/`west8`）、遥远未来（`future8`）
    - 第 10 关：黑暗时代（`dark10`）
    - 第 16 关：神秘埃及（`egypt16`）、巨浪沙滩（`beach16`）、极寒冰窟（`iceage16`）、遗落古城（`lostcity16`）、霓虹魔音（`eighties16`）、侏罗沼泽（`dino16`）、摩登世界（`modern16`）
    - 功夫世界（P4 旧版）、天空之城：优先按 `worldMap` 判定，兜底 `kongfu8` / `sky8`
- **13 个世界 Loonboon（世界独特小游戏单曲循环）**
  - 默认严格匹配世界独特小游戏模块（木乃伊记忆/配对、加农炮之战、不是好牧场、阳光炸弹、黑暗炼金、保龄球、宝石迷阵），不会误覆盖支线/传送带/普通特殊关。
- **路灯花支线第 4 天专属 BGM**
  - 选卡阶段播放**现代世界**选卡音乐，开战后全程单曲循环**二代风格浓雾音乐**（不分波次）。
- **现代世界夜晚 / 白天泳池分波次组装 BGM**
  - **现代夜晚**：夜晚选卡/Intro（传送带关卡仅播一遍后衔接第一波）+ 夜晚第一波 + 夜晚大波 A + **原版现代大波 B** + 夜晚最后一波
  - **现代白天泳池**（已预留识别逻辑）：**原版现代选卡** + 泳池第一波 + 泳池大波 A + **原版现代大波 B** + **原版现代最后一波**
  - 四路波次监听：同时拦截 `switchMusic`、`switchMusicSort`、`playBGM` 与 GP-Next `game.sessions.watch` 波次事件。
- **播放优先级**
  1. 僵王 / Boss 战 → 保留原版专属 BGM
  2. 路灯花支线第 4 天 → 选卡现代世界 + 开战浓雾音乐
  3. 时空钥匙巨人关 → `Zombotany`
  4. 世界独特小游戏 → `Loonboon`
  5. 现代夜晚 / 现代白天泳池 → 分波次组合 BGM
- **内置控制面板（GP-Next 侧栏）**
  - 支持独立开关各曲包、切换触发范围、调节音量倍率、以及**在线试听全部 33 首/段曲目**。
  - 自动同步原生音乐音量、`1× / 1.5×` 倍速、暂停/恢复，退关或胜负后平滑淡出。

---

## 安装方法

1. 前往本仓库 [Releases](../../releases) 下载 **`v1.0.0`** 的 `.zip` 安装包。
2. 在游戏内打开 **设置 → 实验性功能 → JS Modding** 并启用。
3. 按 `F9` 打开 GP-Next 侧栏 → **模组 → 导入 ZIP**，选择下载的压缩包。
4. 勾选启用并应用即可（可与 `local.reflourished-nmt-music` 等其他音乐 Mod 共存）。

---

## 致谢与音乐来源

衷心感谢以下所有音乐作者、编曲者与 B 站 UP 主的创作与分享！

### 1. Zombotany 合集（13 个世界）
- 合集链接：[BV1Ch411P7nC](https://www.bilibili.com/video/BV1Ch411P7nC)（《植物大战僵尸2 玩家自制音乐 Zombotany （合集）》）
- 投稿 UP 主：**墨玄离**
- 原简介注明音源作者：**@Voup**（国际版音源）、**@麻酥糖4309**（站内转载）、**@明小博君**（中文版世界）、**@Dr.高萌酸钾.Studio**（封面）
- 选用分 P：
  - P1 神秘埃及、P2 海盗港湾、P3 狂野西部、P4 功夫世界（旧版）、P5 遥远未来、P6 黑暗时代、P8 极寒冰窟、P9 天空之城、P10 遗落古城、P11 霓虹魔音、P12 侏罗沼泽、P19 现代年华、P30 巨浪海滩（新版）

### 2. Loonboon（13 个世界）
| 世界 | 投稿 / 转载 UP 主 | 原始链接 |
| :--- | :--- | :--- |
| 神秘埃及 | 麻酥糖4309 | [BV1Hq4y1o7BH](https://www.bilibili.com/video/BV1Hq4y1o7BH) |
| 海盗港湾 | 麻酥糖4309 | [BV1mP4y1h7s9](https://www.bilibili.com/video/BV1mP4y1h7s9) |
| 狂野西部 | 麻酥糖4309 | [BV1d44y147M9](https://www.bilibili.com/video/BV1d44y147M9) |
| 遥远未来 | 麻酥糖4309 | [BV1y34y1U7TZ](https://www.bilibili.com/video/BV1y34y1U7TZ) |
| 黑暗时代 | 麻酥糖4309 | [BV1tb4y1Y7jp](https://www.bilibili.com/video/BV1tb4y1Y7jp) |
| 巨浪沙滩 | 麻酥糖4309 | [BV17q4y1G7q6](https://www.bilibili.com/video/BV17q4y1G7q6) |
| 极寒冰窟 | 麻酥糖4309 | [BV15v411u7Ex](https://www.bilibili.com/video/BV15v411u7Ex) |
| 遗落古城 | 麻酥糖4309 | [BV1VL41137cv](https://www.bilibili.com/video/BV1VL41137cv) |
| 霓虹魔音 | 麻酥糖4309 | [BV1bv411M7qV](https://www.bilibili.com/video/BV1bv411M7qV) |
| 侏罗沼泽 | 麻酥糖4309 | [BV1u44y1v7WG](https://www.bilibili.com/video/BV1u44y1v7WG) |
| 摩登世界（现代时光） | 麻酥糖4309 | [BV15g411N7Vr](https://www.bilibili.com/video/BV15g411N7Vr) |
| 天空之城（转载） | mondongo_random | [BV1qp4y137gt](https://www.bilibili.com/video/BV1qp4y137gt) |
| 功夫世界（P1 旧版） | 明小博君 | [BV1er421M7Rs](https://www.bilibili.com/video/BV1er421M7Rs) |

### 3. 路灯花支线第 4 天 · 黑夜迷雾
- 曲名：「转载」【植物大战僵尸2】二代风格浓雾音乐
- 投稿 / 转载 UP 主：**Dr・糕萌酸钾-Studio**
- 原始链接：[BV1UQ4y1B7NQ](https://www.bilibili.com/video/BV1UQ4y1B7NQ)

### 4. 现代世界夜晚 / 泳池分波次音乐
- 曲名：【Ericksatto】植物大战僵尸2返茂版原声带: 现代年华新汇编（黑夜/泳池）
- 原作者：**Ericksatto**（*Plants vs. Zombies 2: Reflourished OST*）
- 投稿 / 转载 UP 主：**信息小姐PVZ2返茂B站号**
- 原始链接：[BV1t7sW6LE7y](https://www.bilibili.com/video/BV1t7sW6LE7y)

---

## 目录结构

```text
.
├── mod_src/
│   ├── pack.json                 # GP-Next 模组清单
│   ├── scripts/
│   │   └── main.js               # 模组入口与音频路由逻辑
│   └── audio/
│       ├── *.m4a                 # 13 首 Zombotany 音轨
│       ├── loonboon/*.m4a        # 13 首 Loonboon 音轨
│       ├── special/*.m4a         # 路灯花第 4 天浓雾音轨
│       └── modern_variants/*.m4a # 现代夜晚 / 泳池 6 段音频
├── LICENSE
└── README.md
```

如发现版权标注遗漏或需调整署名，欢迎提交 Issue 或 PR。
