// @ts-check
// Zombotany & Loonboon 关卡音乐包 (PvZ2 Gardendless 0.16.x + GP-Next 1.5.5+)

const TRACKS = [
  { key: 'egypt',    label: '神秘埃及',      worldPatterns: ['egypt'],                  stagePatterns: ['egyptstage'] },
  { key: 'pirate',   label: '海盗港湾',      worldPatterns: ['pirate'],                 stagePatterns: ['piratestage'] },
  { key: 'cowboy',   label: '狂野西部',      worldPatterns: ['cowboy', 'west'],         stagePatterns: ['cowboystage', 'weststage'] },
  { key: 'future',   label: '遥远未来',      worldPatterns: ['future'],                 stagePatterns: ['futurestage'] },
  { key: 'dark',     label: '黑暗时代',      worldPatterns: ['dark'],                   stagePatterns: ['darkstage'] },
  { key: 'beach',    label: '巨浪沙滩',      worldPatterns: ['beach'],                  stagePatterns: ['beachstage'] },
  { key: 'iceage',   label: '极寒冰窟',      worldPatterns: ['iceage', 'frostbite'],    stagePatterns: ['iceagestage', 'frostbitestage'] },
  { key: 'lostcity', label: '遗落古城',      worldPatterns: ['lostcity'],               stagePatterns: ['lostcitystage'] },
  { key: 'eighties', label: '霓虹魔音',      worldPatterns: ['eighties', 'neon'],       stagePatterns: ['eightiesstage'] },
  { key: 'dino',     label: '侏罗沼泽',      worldPatterns: ['dino', 'jurassic'],       stagePatterns: ['dinostage', 'jurassicstage'] },
  { key: 'kongfu',   label: '功夫世界 (旧版)', worldPatterns: ['kongfu', 'kungfu'],     stagePatterns: ['kongfustage', 'kungfustage'] },
  { key: 'sky',      label: '天空之城',      worldPatterns: ['sky'],                    stagePatterns: ['skystage'] },
  { key: 'modern',   label: '摩登世界',      worldPatterns: ['modern'],                 stagePatterns: ['modernstage', 'moderndaystage'] },
];

// 各世界掌握时空钥匙的巨人关节点 ID
const CLASSIC_GARGANTUAR_IDS = new Set([
  'egypt16',     // 神秘埃及 第 16 关
  'pirate8',     // 海盗港湾 第 8 关
  'cowboy8',     // 狂野西部 第 8 关
  'west8',       // 狂野西部别名兼容
  'future8',     // 遥远未来 第 8 关
  'dark10',      // 黑暗时代 第 10 关
  'beach16',     // 巨浪沙滩 第 16 关
  'iceage16',    // 极寒冰窟 / 冰河世界 第 16 关
  'lostcity16',  // 遗落古城 / 失落之城 第 16 关
  'eighties16',  // 霓虹魔音 / 摇滚年代 第 16 关
  'dino16',      // 侏罗沼泽 / 恐龙危机 第 16 关
  'modern16',    // 摩登世界 第 16 关
  'kongfu8',     // 功夫世界（兜底，优先由 worldMap appearance='gargantuar' 判定）
  'sky8',        // 天空之城（兜底，优先由 worldMap appearance='gargantuar' 判定）
]);

// 各世界独特小游戏 / Brain Buster 模块关键字（严格匹配各世界专属小游戏 objclass / Modules）
const UNIQUE_MINIGAME_RULES = [
  { name: '木乃伊记忆/配对', pattern: /mummymemory|camelminigame|memoryminigame|matchingminigame|cardmatch/i },
  { name: '加农炮之战',     pattern: /cannonminigame|piratecannon|coconutcannonminigame|cannonsaway/i },
  { name: '不是好牧场',     pattern: /cowboyminigame|notokcorral/i },
  { name: '阳光炸弹',       pattern: /sunbombchallenge|sunbombproperties/i },
  { name: '黑暗炼金',       pattern: /evilpotion|darkalchemy|potionminigame/i },
  { name: '保龄球',         pattern: /bowlingminigame|wallnutbowling/i },
  { name: '宝石迷阵',       pattern: /beghouled/i },
];

// 特殊关卡专属曲目
const SPECIAL_TRACKS = [
  { key: 'plantern_fog', label: '路灯花支线第4天 · 黑夜迷雾 (BV1UQ4y1B7NQ)' },
];

// 现代夜晚 / 现代白天泳池分波次音频（提取自 BV1t7sW6LE7y）
// null 表示该波次交回原版现代世界 BGM
const MODERN_VARIANT_TRACKS = {
  night: {
    label: '现代夜晚',
    phases: {
      cys:    { key: 'night_intro',  label: '夜晚选卡 (Intro)' },
      stage1: { key: 'night_stage1', label: '夜晚第一波' },
      stage2: { key: 'night_stage2', label: '夜晚大波A' },
      stage3: null, // 交回原生现代大波B
      stage4: { key: 'night_stage4', label: '夜晚最后一波' },
    },
  },
  pool: {
    label: '现代泳池',
    phases: {
      cys:    null, // 交回原生现代选卡
      stage1: { key: 'pool_stage1', label: '泳池第一波' },
      stage2: { key: 'pool_stage2', label: '泳池大波A' },
      stage3: null, // 交回原生现代大波B
      stage4: null, // 交回原生现代最后一波
    },
  },
};

const MODERN_PREVIEW_TRACKS = [
  { key: 'night_intro',  label: '现代夜晚 · 选卡/Intro' },
  { key: 'night_stage1', label: '现代夜晚 · 第一波' },
  { key: 'night_stage2', label: '现代夜晚 · 大波A' },
  { key: 'night_stage4', label: '现代夜晚 · 最后一波' },
  { key: 'pool_stage1',  label: '现代泳池 · 第一波' },
  { key: 'pool_stage2',  label: '现代泳池 · 大波A' },
];

function collectWorldMapZombossIds(ctx) {
  const result = new Set(['modern44']);
  try {
    const worlds = ctx.worldMap?.getWorlds?.() || [];
    const scanNode = node => {
      if (!node || typeof node !== 'object') return;
      const appearance = normalizeText(node.appearance || node.nodeType || node.template?.appearance);
      const isBoss = appearance === 'zomboss' || appearance.includes('zomboss') || appearance.includes('boss');
      if (isBoss && Array.isArray(node.levels)) {
        for (const lvl of node.levels) {
          if (typeof lvl === 'string' && lvl.trim()) result.add(normalizeText(lvl));
        }
      }
      if (isBoss && typeof node.id === 'string' && node.id.trim()) {
        result.add(normalizeText(node.id));
      }
      if (Array.isArray(node.children)) {
        for (const child of node.children) {
          if (child && typeof child === 'object') scanNode(child);
        }
      }
    };
    for (const world of worlds) {
      const candidates = [
        ...(Array.isArray(world?.map?.mainline) ? world.map.mainline : []),
        ...(Array.isArray(world?.map?.branches) ? world.map.branches : []),
        ...(Array.isArray(world?.nodes) ? world.nodes : []),
        ...(Array.isArray(world?.Levels) ? world.Levels : []),
      ];
      for (const item of candidates) scanNode(item);
      if (world && typeof world === 'object' && Array.isArray(world.events)) {
        for (const ev of world.events) scanNode(ev);
      }
    }
  } catch {}
  return result;
}

function isZombossLevel(ctx, levelControllerInstance, levelId) {
  const idLower = normalizeText(levelId);
  if (idLower && collectWorldMapZombossIds(ctx).has(idLower)) return true;
  if (/zomboss|bossbattle/i.test(idLower)) return true;
  const levelObjects = levelControllerInstance?.currentLevelObjects;
  if (Array.isArray(levelObjects)) {
    for (const obj of levelObjects) {
      const cls = String(obj?.objclass || '');
      if (/zomboss|bossbattle/i.test(cls)) return true;
      if (cls === 'LevelDefinition') {
        const d = obj?.objdata || {};
        if (/zomboss|boss/i.test(String(d.MusicType || ''))) return true;
        if (/zomboss/i.test(String(d.Name || ''))) return true;
        if (/zomboss/i.test(String(d.StageModule || ''))) return true;
      }
    }
  }
  return false;
}

function detectModernVariant(levelControllerInstance, levelId, FrontYard) {
  const levelObjects = levelControllerInstance?.currentLevelObjects;
  const def = Array.isArray(levelObjects)
    ? levelObjects.find(o => o?.objclass === 'LevelDefinition')?.objdata
    : null;
  const stageModule = String(def?.StageModule || '');
  const lawnName = String(FrontYard?.CurrentLawn?.Name || FrontYard?.CurrentLawn?.name || FrontYard?.CurrentLawnProps?.Name || '');
  const nameText = String(def?.Name || '');
  const descText = String(def?.Description || '');
  const stageOrLawn = `${stageModule} ${lawnName}`;
  const blob = `${stageOrLawn} ${levelId || ''} ${nameText} ${descText}`;

  // 1) 夜晚泳池 & 现代夜晚（必须优先于白天泳池判定）
  // 匹配: Pool Night / Pool Night Watery / Pool Night Wide / PoolNight* / ModernNight*
  if (/pool\s*(_|-)?\s*night(\s*(_|-)?\s*(watery|wide))?|modern.{0,12}night|night.{0,12}modern|modernnight|现代.{0,4}(夜|黑夜)/i.test(blob)) {
    return 'night';
  }
  // 2) 白天泳池
  // 匹配: Pool / Pool Watery / Pool Wide / PoolStage / PoolWatery* / PoolWide* / ModernPool*
  if (/(^|[\s_\-\/(])pool(\s*(_|-)?\s*(watery|wide))?(stage)?($|[\s_\-\/)@])/i.test(stageOrLawn) ||
      /poolwatery|poolwide|poolstage|modern.{0,12}pool|pool.{0,12}modern|modernpool|现代.{0,4}泳池/i.test(blob)) {
    return 'pool';
  }
  return null;
}

function parseMusicPhase(sort) {
  const s = String(sort ?? '').toLowerCase();
  if (!s) return null;
  if (s.includes('cys') || s.includes('choose')) return 'cys';
  if (s.includes('stage1') || s.includes('stage_1') || s === 'firstwave' || s === 'first') return 'stage1';
  if (s.includes('stage2') || s.includes('stage_2') || s.includes('midwavea') || s.includes('mida')) return 'stage2';
  if (s.includes('stage3') || s.includes('stage_3') || s.includes('midwaveb') || s.includes('midb')) return 'stage3';
  if (s.includes('stage4') || s.includes('stage_4') || s.includes('final')) return 'stage4';
  return null;
}

function isPlanternDay4(levelControllerInstance, levelId) {
  const idLower = normalizeText(levelId);
  if (/^(epic[_\-]?)?plantern[_\-\s]*4$/.test(idLower)) return true;
  const levelObjects = levelControllerInstance?.currentLevelObjects;
  const def = Array.isArray(levelObjects)
    ? levelObjects.find(o => o?.objclass === 'LevelDefinition')?.objdata
    : null;
  const nameText = normalizeText(def?.Name || '');
  const descText = normalizeText(def?.Description || '');
  if (idLower.includes('plantern') && (def?.LevelNumber === 4 || /4$/.test(idLower))) return true;
  if ((nameText.includes('plantern') || nameText.includes('路灯花')) && def?.LevelNumber === 4) return true;
  if ((descText.includes('plantern') || descText.includes('路灯花')) && def?.LevelNumber === 4) return true;
  return false;
}

function normalizeText(value) {
  return typeof value === 'string' ? value.toLowerCase().trim() : '';
}

function clamp(value, min, max, fallback) {
  const n = Number(value);
  return Number.isFinite(n) ? Math.max(min, Math.min(max, n)) : fallback;
}

function matchTrackByText(text) {
  const s = normalizeText(text);
  if (!s) return null;
  for (const track of TRACKS) {
    if (track.worldPatterns.some(p => s === p || s.includes(p))) return track;
    if (track.stagePatterns.some(p => s.includes(p))) return track;
  }
  return null;
}

function hasGargantuarInLevelObjects(levelObjects) {
  if (!Array.isArray(levelObjects)) return false;
  try {
    return /gargantuar/i.test(JSON.stringify(levelObjects));
  } catch {
    return false;
  }
}

function detectUniqueMinigame(levelObjects, levelControllerInstance) {
  const def = Array.isArray(levelObjects)
    ? levelObjects.find(o => o?.objclass === 'LevelDefinition')?.objdata
    : null;

  // 1. 精确检查关卡对象里的 objclass 与 LevelDefinition.Modules
  const signatures = [];
  if (Array.isArray(levelObjects)) {
    for (const obj of levelObjects) {
      if (typeof obj?.objclass === 'string') signatures.push(obj.objclass);
      if (Array.isArray(obj?.aliases)) {
        for (const a of obj.aliases) if (typeof a === 'string') signatures.push(a);
      }
    }
  }
  if (Array.isArray(def?.Modules)) {
    for (const m of def.Modules) if (typeof m === 'string') signatures.push(m);
  }
  const joined = signatures.join(' ');
  for (const rule of UNIQUE_MINIGAME_RULES) {
    if (rule.pattern.test(joined)) {
      return { kind: 'unique', label: rule.name };
    }
  }

  // 2. 检查游戏原生 MiniGame / DemonstrateMinigame 标记
  const musicType = String(def?.MusicType ?? '');
  const startingMusic = String(levelControllerInstance?.startingMusic ?? '');
  if (
    /mini.?game|demonstrate/i.test(musicType) ||
    startingMusic === 'MG' ||
    startingMusic === 'DemonstrateMinigame' ||
    def?.IsDangerRoomMiniGame === true
  ) {
    return { kind: 'native-mg', label: '原生 MiniGame 关卡' };
  }

  return null;
}

// 从运行时 worldMap 自动收集所有 appearance === 'gargantuar' 的关卡 ID（掌握时空钥匙的巨人关）
function collectWorldMapGargantuarIds(ctx) {
  const result = new Set(CLASSIC_GARGANTUAR_IDS);
  try {
    const worlds = ctx.worldMap?.getWorlds?.() || [];
    const scanNode = node => {
      if (!node || typeof node !== 'object') return;
      const appearance = normalizeText(node.appearance || node.nodeType || node.template?.appearance);
      const isGargNode = appearance === 'gargantuar' || appearance.includes('gargantuar');
      if (isGargNode && Array.isArray(node.levels)) {
        for (const lvl of node.levels) {
          if (typeof lvl === 'string' && lvl.trim()) result.add(normalizeText(lvl));
        }
      }
      if (isGargNode && typeof node.id === 'string' && node.id.trim()) {
        result.add(normalizeText(node.id));
      }
      if (Array.isArray(node.children)) {
        for (const child of node.children) {
          if (child && typeof child === 'object') scanNode(child);
        }
      }
    };
    for (const world of worlds) {
      const candidates = [
        ...(Array.isArray(world?.map?.mainline) ? world.map.mainline : []),
        ...(Array.isArray(world?.map?.branches) ? world.map.branches : []),
        ...(Array.isArray(world?.nodes) ? world.nodes : []),
        ...(Array.isArray(world?.Levels) ? world.Levels : []),
      ];
      for (const item of candidates) scanNode(item);
      if (world && typeof world === 'object' && Array.isArray(world.events)) {
        for (const ev of world.events) scanNode(ev);
      }
    }
  } catch (e) {
    ctx.log?.warn?.('[MusicPack] 读取 worldMap 失败，回退到内置巨人关 ID 列表: ' + e);
  }
  return result;
}

export default {
  async setup(ctx) {
    const hooks = ctx.unsafe?.hooks;
    const engine = ctx.unsafe?.engine;
    const AudioCtx = globalThis.AudioContext || globalThis.webkitAudioContext;
    if (!hooks?.wrapMethod || !engine?.getModuleExport || !AudioCtx || !ctx.files?.own) {
      throw new Error('Zombotany & Loonboon 音乐包需要 GP-Next 1.5.5+ 引擎接口和 Web Audio 支持');
    }

    const get = (file, name) => engine.getModuleExport('chunks:///_virtual/' + file + '.ts', name);
    const Manager = get('SoundManager', 'SoundManager');
    const Controller = get('levelController', 'levelController');
    const LevelState = get('levelController', 'LevelPlay');
    const MusicController = get('SoundsController', 'MusicController');
    const FrontYard = get('FrontYard', 'FrontYard');

    if (!Manager?.prototype) {
      throw new Error('无法找到 SoundManager，可能与当前游戏版本不兼容');
    }

    // ---------------------------------------------------------
    // 设置与状态
    // ---------------------------------------------------------
    let enableZombotany = true;
    let enableLoonboon = true;
    let enableSpecial = true;
    let enableModernVariants = true;
    let matchMode = 'key-gargantuar';         // 'key-gargantuar' | 'gargantuar-waves' | 'all-world-levels'
    let loonboonMode = 'unique-only';         // 'unique-only' | 'unique-and-native-mg'
    let volumeScale = 1.0;
    let previewKind = 'zombotany';             // 'zombotany' | 'loonboon' | 'special' | 'modern-variant'
    let previewKey = 'egypt';
    let previewModernKey = 'night_stage1';

    if (ctx.settings?.defineSchema) {
      try {
        ctx.settings.defineSchema({
          fields: [
            { key: 'enableZombotany', type: 'toggle', label: '启用巨人关 Zombotany', defaultValue: true },
            { key: 'enableLoonboon', type: 'toggle', label: '启用小游戏 Loonboon', defaultValue: true },
            { key: 'enableSpecial', type: 'toggle', label: '启用特殊关专属曲（路灯花第4天）', defaultValue: true },
            { key: 'enableModernVariants', type: 'toggle', label: '启用现代夜晚 / 泳池分波次音乐', defaultValue: true },
            {
              key: 'matchMode',
              type: 'select',
              label: '巨人关触发范围',
              defaultValue: 'key-gargantuar',
              options: [
                { value: 'key-gargantuar', label: '仅掌握时空钥匙的巨人关 (默认)' },
                { value: 'gargantuar-waves', label: '包含巨人僵尸的任意关卡' },
                { value: 'all-world-levels', label: '上述 13 个世界全部关卡' },
              ],
            },
            {
              key: 'loonboonMode',
              type: 'select',
              label: '小游戏触发范围',
              defaultValue: 'unique-only',
              options: [
                { value: 'unique-only', label: '仅世界独特小游戏模块 (默认)' },
                { value: 'unique-and-native-mg', label: '独特小游戏 + 原生 MiniGame (含支线/传送带)' },
              ],
            },
            { key: 'volumeScale', type: 'slider', label: '音乐包音量倍率', min: 0, max: 1.5, step: 0.05, defaultValue: 1.0 },
          ],
        });
        const all = ctx.settings.getAll?.() || {};
        if (typeof all.enableZombotany === 'boolean') enableZombotany = all.enableZombotany;
        if (typeof all.enableLoonboon === 'boolean') enableLoonboon = all.enableLoonboon;
        if (typeof all.enableSpecial === 'boolean') enableSpecial = all.enableSpecial;
        if (typeof all.enableModernVariants === 'boolean') enableModernVariants = all.enableModernVariants;
        if (typeof all.matchMode === 'string') matchMode = all.matchMode;
        if (typeof all.loonboonMode === 'string') loonboonMode = all.loonboonMode;
        if (Number.isFinite(Number(all.volumeScale))) volumeScale = clamp(all.volumeScale, 0, 1.5, 1.0);
        ctx.settings.onChange?.(({ values }) => {
          if (typeof values.enableZombotany === 'boolean') enableZombotany = values.enableZombotany;
          if (typeof values.enableLoonboon === 'boolean') enableLoonboon = values.enableLoonboon;
          if (typeof values.enableSpecial === 'boolean') enableSpecial = values.enableSpecial;
          if (typeof values.enableModernVariants === 'boolean') enableModernVariants = values.enableModernVariants;
          if (typeof values.matchMode === 'string') matchMode = values.matchMode;
          if (typeof values.loonboonMode === 'string') loonboonMode = values.loonboonMode;
          if (Number.isFinite(Number(values.volumeScale))) volumeScale = clamp(values.volumeScale, 0, 1.5, 1.0);
          syncGain();
          if (!enableZombotany && !enableLoonboon && !enableSpecial && !enableModernVariants) stopAllPlayback(true);
        });
      } catch (e) {
        ctx.log.warn('设置项初始化失败，使用默认值：' + e);
      }
    }

    // ---------------------------------------------------------
    // Web Audio 单曲循环播放器
    // ---------------------------------------------------------
    const audioContext = new AudioCtx({ latencyHint: 'interactive' });
    const files = ctx.files.own();
    const bufferCache = new Map();
    const decodePending = new Map();
    const disposers = [];
    let active = true;

    let currentSession = null;
    let previewSession = null;
    let activeLevelEntry = null; // { kind: 'zombotany' | 'loonboon' | 'special' | 'modern-variant', track, cacheId }
    let activeLevelReason = '未在目标关卡';
    let lastLevelKey = '';
    let levelOverrideActive = false;
    let currentStartToken = '';
    let pendingSpecialAfterCYS = null; // 选卡阶段放现代世界，开战后再切到专属单曲循环
    let activeModernVariant = null;     // 'night' | 'pool' | null
    let activeModernPhase = null;       // 'cys' | 'stage1' | 'stage2' | 'stage3' | 'stage4' | null
    let activeWaveConfig = { waveCount: 0, flagInterval: 0 };
    let activeIsConveyor = false;
    let inModernVariantPassThrough = false;

    const audioPathFor = (kind, key) => {
      if (kind === 'loonboon') return `audio/loonboon/${key}.m4a`;
      if (kind === 'special') return `audio/special/${key}.m4a`;
      if (kind === 'modern-variant') return `audio/modern_variants/${key}.m4a`;
      return `audio/${key}.m4a`;
    };

    const unlock = () => {
      if (active && audioContext.state === 'suspended') {
        audioContext.resume().catch(() => {});
      }
    };
    globalThis.addEventListener?.('pointerdown', unlock, true);
    globalThis.addEventListener?.('keydown', unlock, true);

    function nativeMusicGain() {
      const vol = Number(MusicController?.MusicVolume ?? 1);
      const scale = Number(MusicController?._volumeScalePause ?? 1);
      return clamp(vol * scale * volumeScale, 0, 1.5, 1.0);
    }

    function nativeRate(manager) {
      const spd = Number(manager?.CurrentMusicSPD ?? 1);
      const rate = Number(LevelState?.LevelMusicPlaybackRate ?? 1);
      const result = spd * rate;
      return Number.isFinite(result) && result > 0 ? clamp(result, 0.25, 4, 1) : 1;
    }

    function syncGain() {
      if (currentSession && !currentSession.stopped) {
        try {
          currentSession.gain.gain.setTargetAtTime(nativeMusicGain(), audioContext.currentTime, 0.04);
        } catch {}
      }
      if (previewSession && !previewSession.stopped) {
        try {
          previewSession.gain.gain.setTargetAtTime(clamp(0.75 * volumeScale, 0, 1.2, 0.75), audioContext.currentTime, 0.04);
        } catch {}
      }
    }

    async function loadBuffer(kind, key) {
      const cacheId = `${kind}:${key}`;
      if (bufferCache.has(cacheId)) return bufferCache.get(cacheId);
      if (decodePending.has(cacheId)) return decodePending.get(cacheId);
      const task = (async () => {
        const path = audioPathFor(kind, key);
        const raw = await files.readBytes(path);
        if (!raw) throw new Error('找不到音频文件: ' + path);
        const bytes = raw instanceof Uint8Array ? raw : new Uint8Array(raw);
        const bufCopy = bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.byteLength);
        const decoded = await audioContext.decodeAudioData(bufCopy);
        if (active) bufferCache.set(cacheId, decoded);
        return decoded;
      })();
      decodePending.set(cacheId, task);
      try {
        return await task;
      } finally {
        decodePending.delete(cacheId);
      }
    }

    function getWaveConfig(levelControllerInstance) {
  const levelObjects = levelControllerInstance?.currentLevelObjects;
  if (!Array.isArray(levelObjects)) return { waveCount: 0, flagInterval: 0 };
  const wm = levelObjects.find(obj => /wavemanagerproperties/i.test(String(obj?.objclass || '')))?.objdata;
  const waveCount = Number(wm?.WaveCount ?? wm?.Waves?.length ?? 0) || 0;
  const flagInterval = Number(wm?.FlagWaveInterval ?? 0) || 0;
  return { waveCount, flagInterval };
}

function phaseForWaveNumber(wave, cfg) {
  const { waveCount, flagInterval } = cfg || {};
  if (!(waveCount > 0)) return null;
  if (wave >= waveCount) return 'stage4';
  if (flagInterval > 0) {
    const flagIndex = Math.floor(wave / flagInterval);
    if (flagIndex <= 0) return 'stage1';
    if (flagIndex === 1) return 'stage2';
    return 'stage3';
  }
  const ratio = wave / waveCount;
  if (ratio < 0.35) return 'stage1';
  if (ratio < 0.70) return 'stage2';
  return 'stage3';
}

function isConveyorLevel(levelControllerInstance) {
  const levelObjects = levelControllerInstance?.currentLevelObjects;
  if (!Array.isArray(levelObjects)) return false;
  return levelObjects.some(obj => /conveyor/i.test(String(obj?.objclass || '')));
}

function createLoopPlayer(cacheId, buffer, gainValue, rateValue, opts = {}) {
      const loop = opts.loop !== false;
      const fadeInMs = Number(opts.fadeInMs) > 0 ? Number(opts.fadeInMs) : 0;
      const gain = audioContext.createGain();
      const now0 = audioContext.currentTime;
      if (fadeInMs > 0) {
        gain.gain.setValueAtTime(0, now0);
        gain.gain.linearRampToValueAtTime(gainValue, now0 + fadeInMs / 1000);
      } else {
        gain.gain.setValueAtTime(gainValue, now0);
      }
      gain.connect(audioContext.destination);

      const source = audioContext.createBufferSource();
      source.buffer = buffer;
      source.loop = loop;
      if (loop) {
        source.loopStart = 0;
        source.loopEnd = buffer.duration;
      }
      source.playbackRate.setValueAtTime(rateValue, now0);
      source.connect(gain);

      const session = {
        cacheId,
        source,
        gain,
        buffer,
        loop,
        onEnded: typeof opts.onEnded === 'function' ? opts.onEnded : null,
        stopped: false,
        paused: false,
        offset: 0,
        startedAt: now0,
        rate: rateValue,
        finishCurrentThen(callback) {
          if (this.stopped) return false;
          this.onEnded = typeof callback === 'function' ? callback : null;
          this.loop = false;
          try {
            this.source.loop = false;
            this.source.onended = () => {
              if (!this.stopped && !this.paused && this.onEnded) {
                const fn = this.onEnded;
                this.onEnded = null;
                fn();
              }
            };
          } catch {
            return false;
          }
          return true;
        },
        pause() {
          if (this.stopped || this.paused) return;
          const elapsed = this.offset + (audioContext.currentTime - this.startedAt) * this.rate;
          this.offset = this.loop
            ? ((elapsed % this.buffer.duration) + this.buffer.duration) % this.buffer.duration
            : Math.min(this.buffer.duration, Math.max(0, elapsed));
          this.paused = true;
          try { this.source.onended = null; this.source.stop(); this.source.disconnect(); } catch {}
        },
        resume() {
          if (this.stopped || !this.paused) return;
          const next = audioContext.createBufferSource();
          next.buffer = this.buffer;
          next.loop = this.loop;
          if (this.loop) {
            next.loopStart = 0;
            next.loopEnd = this.buffer.duration;
          }
          next.playbackRate.setValueAtTime(this.rate, audioContext.currentTime);
          next.connect(this.gain);
          if (!this.loop && this.onEnded) {
            next.onended = () => {
              if (!this.stopped && !this.paused && this.onEnded) {
                const fn = this.onEnded;
                this.onEnded = null;
                fn();
              }
            };
          }
          this.source = next;
          this.startedAt = audioContext.currentTime;
          this.paused = false;
          next.start(0, this.offset);
        },
        setRate(r) {
          if (this.stopped) return;
          const nr = clamp(r, 0.25, 4, 1);
          if (Math.abs(nr - this.rate) < 1e-3) return;
          if (!this.paused) {
            this.offset = ((this.offset + (audioContext.currentTime - this.startedAt) * this.rate) % this.buffer.duration + this.buffer.duration) % this.buffer.duration;
            this.startedAt = audioContext.currentTime;
            try { this.source.playbackRate.setValueAtTime(nr, audioContext.currentTime); } catch {}
          }
          this.rate = nr;
        },
        stop(fadeMs = 0) {
          if (this.stopped) return;
          this.stopped = true;
          const now = audioContext.currentTime;
          if (fadeMs > 0) {
            const dur = fadeMs / 1000;
            try {
              this.gain.gain.cancelScheduledValues(now);
              this.gain.gain.setValueAtTime(this.gain.gain.value, now);
              this.gain.gain.linearRampToValueAtTime(0, now + dur);
            } catch {}
            setTimeout(() => {
              try { this.source.stop(); } catch {}
              try { this.source.disconnect(); } catch {}
              try { this.gain.disconnect(); } catch {}
            }, fadeMs + 40);
          } else {
            try { this.source.stop(); } catch {}
            try { this.source.disconnect(); } catch {}
            try { this.gain.disconnect(); } catch {}
          }
        },
      };

      if (!loop && session.onEnded) {
        source.onended = () => {
          if (!session.stopped && !session.paused && session.onEnded) {
            const fn = session.onEnded;
            session.onEnded = null;
            fn();
          }
        };
      }
      source.start(0, 0);
      return session;
    }

    function stopPreview() {
      if (previewSession) {
        previewSession.stop(120);
        previewSession = null;
      }
    }

    function stopLevelMusic(fade = true, fadeMs = 600) {
      levelOverrideActive = false;
      if (currentSession) {
        currentSession.stop(fade ? fadeMs : 0);
        currentSession = null;
      }
    }

    function stopAllPlayback(fade = true) {
      stopPreview();
      stopLevelMusic(fade);
    }

    async function startLevelEntry(entry, manager, transitionOpts = {}) {
      if (!active || !entry) return;
      const cacheId = `${entry.kind}:${entry.track.key}`;
      if (currentSession && !currentSession.stopped && currentSession.cacheId === cacheId) {
        levelOverrideActive = true;
        currentSession.resume();
        syncGain();
        return;
      }
      stopPreview();
      const fadeOutMs = Number.isFinite(transitionOpts.fadeOutMs) ? transitionOpts.fadeOutMs : 600;
      const fadeInMs = Number.isFinite(transitionOpts.fadeInMs) ? transitionOpts.fadeInMs : 350;
      stopLevelMusic(fadeOutMs > 0, fadeOutMs);
      levelOverrideActive = true;
      const targetToken = `${lastLevelKey}:${cacheId}:${Date.now()}`;
      currentStartToken = targetToken;
      unlock();
      try {
        const buffer = await loadBuffer(entry.kind, entry.track.key);
        if (!active || currentStartToken !== targetToken) return;
        try {
          if (manager?.currentTauriAudio?.fadeOut) await manager.currentTauriAudio.fadeOut(400);
          else if (manager?.currentTauriAudio?.stop) await manager.currentTauriAudio.stop();
        } catch {}
        if (!active || currentStartToken !== targetToken) return;
        currentSession = createLoopPlayer(cacheId, buffer, nativeMusicGain(), nativeRate(manager), {
          loop: entry.loop !== false,
          onEnded: entry.onEnded,
          fadeInMs,
        });
        const kindTag = entry.kind === 'loonboon' ? 'Loonboon' : entry.kind === 'special' ? 'Special' : entry.kind === 'modern-variant' ? '现代变体' : 'Zombotany';
        ctx.log.info(`[MusicPack] ${entry.loop === false ? '单遍播放' : '单曲循环'}开始: [${kindTag}] ${entry.track.label} (${activeLevelReason})`);
      } catch (err) {
        levelOverrideActive = false;
        ctx.log.error(`[MusicPack] 播放 ${cacheId} 失败: ` + err);
      }
    }

    async function previewTrack(kind, key) {
      unlock();
      stopPreview();
      try {
        const buffer = await loadBuffer(kind, key);
        if (!active) return;
        previewSession = createLoopPlayer(`${kind}:${key}`, buffer, clamp(0.75 * volumeScale, 0, 1.2, 0.75), 1);
      } catch (err) {
        ctx.log.error('[MusicPack] 试听失败: ' + err);
      }
    }

    // ---------------------------------------------------------
    // 关卡路由：优先巨人关 (Zombotany)，其次小游戏 (Loonboon)
    // ---------------------------------------------------------
    function resolveEntryForLevel(levelControllerInstance) {
      if (!enableZombotany && !enableLoonboon && !enableSpecial) {
        return { entry: null, reason: '模组已关闭' };
      }
      const levelObjects = levelControllerInstance?.currentLevelObjects;
      const def = Array.isArray(levelObjects)
        ? levelObjects.find(o => o?.objclass === 'LevelDefinition')?.objdata
        : null;
      const ids = Array.isArray(LevelState?.thisLevelsID) ? LevelState.thisLevelsID : [];
      const levelId = typeof ids[0] === 'string' ? ids[0] : '';

      // 0) 绝对跳过僵王 / Boss 战（保留其原版专属 BGM）
      if (isZombossLevel(ctx, levelControllerInstance, levelId)) {
        return { entry: null, reason: `僵王战保留原版专属 BGM (${levelId || def?.Name || 'zomboss'})` };
      }

      // 0.5) 特殊关卡：路灯花支线第 4 天（黑夜迷雾）
      // 选卡阶段放现代世界，开战(running)后循环播放二代风格浓雾音乐（不分波次）
      if (enableSpecial && isPlanternDay4(levelControllerInstance, levelId)) {
        return {
          specialCYS: 'Modern',
          entry: { kind: 'special', track: SPECIAL_TRACKS[0] },
          reason: `路灯花支线第4天 (${levelId || 'plantern4'})`,
        };
      }

      const worldMusic = FrontYard?.CurrentLawn?.worldMusic ?? FrontYard?.CurrentLawnProps?.Music;
      const stageModule = def?.StageModule || '';

      const track =
        matchTrackByText(worldMusic) ||
        matchTrackByText(stageModule) ||
        matchTrackByText(levelId);

      if (!track) {
        return { entry: null, reason: `未匹配世界 (${worldMusic || stageModule || levelId || '未知'})` };
      }

      const idLower = normalizeText(levelId);
      const gargantuarKeyIds = collectWorldMapGargantuarIds(ctx);
      const isKeyGargantuar =
        (idLower && gargantuarKeyIds.has(idLower)) ||
        (idLower && idLower.includes('gargantuar'));

      // 1) 巨人关 (Zombotany)
      if (enableZombotany) {
        if (matchMode === 'all-world-levels') {
          return { entry: { kind: 'zombotany', track }, reason: `全部关卡模式 (${track.label})` };
        }
        if (isKeyGargantuar) {
          return { entry: { kind: 'zombotany', track }, reason: `时空钥匙巨人关 (${levelId})` };
        }
        if (matchMode === 'gargantuar-waves' && hasGargantuarInLevelObjects(levelObjects)) {
          return { entry: { kind: 'zombotany', track }, reason: `波次含巨人僵尸 (${levelId || track.key})` };
        }
      }

      // 调试日志：方便排查任意关卡的实际 ID、LevelNumber、StageModule 与 MusicType
      ctx.log.info(`[MusicPack] 进关检测: id=${levelId || '无'} | name=${def?.Name || '无'} | num=${def?.LevelNumber ?? '无'} | stage=${def?.StageModule || '无'} | music=${def?.MusicType || '无'} | world=${worldMusic || '无'}`);

      // 2) 世界独特小游戏 (Loonboon) —— 优先级高于现代夜晚/泳池分波次音乐
      // 防止现代配对/记忆/宝石迷阵等夜晚场景小游戏被夜晚 BGM 组覆盖
      if (enableLoonboon) {
        const mg = detectUniqueMinigame(levelObjects, levelControllerInstance);
        if (mg && (mg.kind === 'unique' || loonboonMode === 'unique-and-native-mg')) {
          return { entry: { kind: 'loonboon', track }, reason: `${mg.label} (${levelId || track.key})` };
        }
      }

      // 3) 现代夜晚 / 现代白天泳池（分波次与原版现代世界组合，仅作用于普通/传送带关）
      if (enableModernVariants) {
        const variant = detectModernVariant(levelControllerInstance, levelId, FrontYard);
        if (variant) {
          return {
            modernVariant: variant,
            entry: null,
            reason: `${MODERN_VARIANT_TRACKS[variant].label} (${levelId || def?.StageModule || variant})`,
          };
        }
      }

      return { entry: null, reason: `普通关卡 (${levelId || track.key})` };
    }

    // ---------------------------------------------------------
    // Hook 游戏音乐控制器与关卡生命周期
    // ---------------------------------------------------------
    function wrap(target, methodName, handler) {
      const dispose = hooks.wrapMethod({ target, methodName, handler });
      if (typeof dispose !== 'function') {
        throw new Error(`无法挂载 Hook: ${methodName}`);
      }
      disposers.push(dispose);
    }

    function handleModernVariantPhase(variant, phase, manager, fromIntroEnd = false) {
      const cfg = MODERN_VARIANT_TRACKS[variant];
      if (!cfg) return false;

      // 如果选卡 Intro (night_intro) 正在播放且即将进入 stage1，
      // 等它完整播完当前一遍后再无缝衔接第一波，不强行截断！
      if (!fromIntroEnd && phase === 'stage1' &&
          activeLevelEntry?.track?.key === 'night_intro' &&
          currentSession && !currentSession.stopped) {
        const queued = currentSession.finishCurrentThen(() => {
          if (active && activeModernVariant === variant) {
            handleModernVariantPhase(variant, 'stage1', manager, true);
          }
        });
        if (queued) {
          activeModernPhase = 'stage1';
          activeLevelReason = `${cfg.label} · 等待选卡 Intro 完整播完后衔接第一波`;
          ctx.log.info('[MusicPack] 等待 night_intro 完整播完后再衔接 night_stage1');
          return true;
        }
      }

      activeModernPhase = phase;
      const track = cfg.phases[phase];
      if (track) {
        const playOnce = phase === 'cys' && activeIsConveyor;
        const entry = {
          kind: 'modern-variant',
          track,
          loop: !playOnce,
          onEnded: playOnce ? () => {
            if (active && activeModernVariant === variant && activeLevelEntry?.track?.key === track.key) {
              handleModernVariantPhase(variant, 'stage1', manager, true);
            }
          } : undefined,
        };
        activeLevelEntry = entry;
        activeLevelReason = `${cfg.label} · ${track.label}${playOnce ? ' (传送带单遍)' : ''}`;
        startLevelEntry(entry, manager, fromIntroEnd ? { fadeOutMs: 0, fadeInMs: 120 } : { fadeOutMs: 600, fadeInMs: 350 });
        return true; // 已由自定义音轨接管
      }
      // null 表示本波次交回原版现代世界 BGM
      activeLevelEntry = null;
      activeLevelReason = `${cfg.label} · ${phase} (原生现代世界)`;
      stopLevelMusic(true, 600);
      return false;
    }

    if (typeof Controller?.prototype?.playStartingMusic === 'function') {
      wrap(Controller.prototype, 'playStartingMusic', ({ thisArg, args, callNext }) => {
        const result = resolveEntryForLevel(thisArg);
        activeLevelEntry = result.entry;
        activeLevelReason = result.reason;
        lastLevelKey = String(Date.now());
        pendingSpecialAfterCYS = null;
        activeModernVariant = null;
        activeModernPhase = null;
        activeWaveConfig = getWaveConfig(thisArg);
        activeIsConveyor = isConveyorLevel(thisArg);

        // 路灯花支线第4天：选卡阶段播放现代世界音乐，等 entering 'running' 再切黑夜迷雾循环
        if (result.specialCYS && result.entry) {
          stopLevelMusic(true);
          pendingSpecialAfterCYS = result.entry;
          const mgr = Manager.component;
          if (typeof mgr?.switchMusic === 'function') {
            ctx.log.info(`[MusicPack] ${result.reason}：选卡阶段切为现代世界 BGM`);
            try {
              const worldMusicEnum = get('SoundManager', 'WorldMusic');
              const modernWorld = worldMusicEnum?.Modern ?? 'Modern';
              const res = mgr.switchMusic(modernWorld, 'CYS_Start', true, true, true, false, false);
              if (res !== undefined) return res;
            } catch (e) {
              ctx.log.warn('[MusicPack] 切换现代世界选卡音乐失败，回退原生: ' + e);
            }
          }
          return callNext(...args);
        }

        // 现代夜晚 / 现代泳池：进入选卡阶段，分波次路由
        if (result.modernVariant) {
          activeModernVariant = result.modernVariant;
          const handled = handleModernVariantPhase(activeModernVariant, 'cys', Manager.component);
          if (handled) return `${activeModernVariant}_cys`;
          // 泳池选卡用原生现代世界
          const mgr = Manager.component;
          if (typeof mgr?.switchMusic === 'function') {
            try {
              const worldMusicEnum = get('SoundManager', 'WorldMusic');
              const modernWorld = worldMusicEnum?.Modern ?? 'Modern';
              inModernVariantPassThrough = true;
              try {
                const res = mgr.switchMusic(modernWorld, 'CYS_Start', true, true, true, false, false);
                if (res !== undefined) return res;
              } finally {
                inModernVariantPassThrough = false;
              }
            } catch {}
          }
          return callNext(...args);
        }

        if (result.entry) {
          startLevelEntry(result.entry, Manager.component);
          return `${result.entry.kind}_${result.entry.track.key}`;
        }
        stopLevelMusic(true);
        return callNext(...args);
      });
    }

    function isOutcomeAudioCall(methodName, args, manager) {
      const candidates = [];
      for (const a of args) {
        if (typeof a === 'string') candidates.push(a);
      }
      if (methodName === 'playBGM' && args[0] != null) {
        const entry = manager?.BackgroundMusic?.[args[0]];
        if (entry) {
          if (typeof entry.AudioName === 'string') candidates.push(entry.AudioName);
          if (typeof entry.name === 'string') candidates.push(entry.name);
          if (typeof entry.tauri === 'string') candidates.push(entry.tauri);
        }
      }
      const text = candidates.join(' ').toLowerCase();
      return /lose|lost|defeat|scream|ate.?brain|gameover|game.?over|win|won|victory|award|reward|ending/.test(text);
    }

    for (const methodName of ['playBGM', 'switchMusic', 'switchMusicSort', 'switchWorldMusic', 'changeLoopPlayer']) {
      if (typeof Manager.prototype[methodName] === 'function') {
        wrap(Manager.prototype, methodName, ({ thisArg, args, callNext }) => {
          // 优先放行失败/胜利/结算等音效与过场曲，避免被自定义循环 BGM 吞掉
          if ((levelOverrideActive || activeLevelEntry || activeModernVariant) &&
              isOutcomeAudioCall(methodName, args, thisArg)) {
            ctx.log.info(`[MusicPack] 检测到结算/胜负音频 ${methodName}(${String(args[0])})，立即放行原生音效`);
            pendingSpecialAfterCYS = null;
            activeModernVariant = null;
            activeModernPhase = null;
            activeIsConveyor = false;
            activeLevelEntry = null;
            stopLevelMusic(false);
            return callNext(...args);
          }

          // 现代夜晚 / 现代泳池分波次切曲拦截（同时覆盖 switchMusic / switchMusicSort / playBGM）
          if (enableModernVariants && activeModernVariant && !inModernVariantPassThrough &&
              (methodName === 'switchMusic' || methodName === 'switchMusicSort' || methodName === 'playBGM')) {
            const sortArg = methodName === 'switchMusic' ? args[1] : args[0];
            const phase = parseMusicPhase(sortArg);
            ctx.log.info(`[MusicPack] 现代变体收到 ${methodName}(${String(sortArg)}) -> phase=${phase || '未识别'}`);
            if (phase) {
              const handled = handleModernVariantPhase(activeModernVariant, phase, thisArg);
              if (handled) return undefined;
              // 未接管（如现代大波B、泳池选卡/最后一波）→ 放行给原生现代世界
              const worldMusicEnum = get('SoundManager', 'WorldMusic');
              const modernWorld = worldMusicEnum?.Modern ?? 'Modern';
              inModernVariantPassThrough = true;
              try {
                if (methodName === 'switchMusic') {
                  const patched = [...args];
                  patched[0] = modernWorld;
                  return callNext(...patched);
                }
                if (methodName === 'switchMusicSort' && typeof thisArg?.switchMusic === 'function') {
                  return thisArg.switchMusic(modernWorld, sortArg, true, true, true, false, false);
                }
                return callNext(...args);
              } finally {
                inModernVariantPassThrough = false;
              }
            }
          }

          if (levelOverrideActive && activeLevelEntry) {
            syncGain();
            if (currentSession) currentSession.setRate(nativeRate(thisArg));
            return undefined;
          }
          return callNext(...args);
        });
      }
    }

    if (typeof Manager.prototype.onDisable === 'function') {
      wrap(Manager.prototype, 'onDisable', ({ args, callNext }) => {
        stopLevelMusic(true);
        return callNext(...args);
      });
    }

    if (typeof Manager.prototype.updatePromise === 'function') {
      wrap(Manager.prototype, 'updatePromise', ({ thisArg, args, callNext }) => {
        if (currentSession && !currentSession.stopped) {
          syncGain();
          currentSession.setRate(nativeRate(thisArg));
        }
        return callNext(...args);
      });
    }

    const unwatchState = ctx.game?.watchState?.(event => {
      const phase = event?.current?.phase ?? event?.phase;
      if (!phase) return;
      if (phase === 'paused') {
        currentSession?.pause();
      } else if (phase === 'running') {
        if (pendingSpecialAfterCYS) {
          const entry = pendingSpecialAfterCYS;
          pendingSpecialAfterCYS = null;
          startLevelEntry(entry, Manager.component);
          return;
        }
        // 防止现代夜晚/泳池开战后停在选卡 Intro（如没有触发 switchMusic Stage1）
        if (activeModernVariant && (!activeLevelEntry || activeLevelEntry.track?.key === 'night_intro')) {
          handleModernVariantPhase(activeModernVariant, 'stage1', Manager.component);
          return;
        }
        if (levelOverrideActive && currentSession) {
          unlock();
          currentSession.resume();
          syncGain();
        }
      } else if (phase === 'preparing') {
        if (levelOverrideActive && currentSession) {
          unlock();
          currentSession.resume();
          syncGain();
        }
      } else if (phase === 'outside' || phase === 'won' || phase === 'lost' || phase === 'ended') {
        pendingSpecialAfterCYS = null;
        activeModernVariant = null;
        activeModernPhase = null;
        activeWaveConfig = { waveCount: 0, flagInterval: 0 };
        activeIsConveyor = false;
        activeLevelEntry = null;
        activeLevelReason = `离开/结束 (${phase})`;
        stopLevelMusic(phase === 'outside');
      }
    });
    if (typeof unwatchState === 'function') disposers.push(unwatchState);

    // 兜底：通过 GP-Next 原生 sessions.watch 监听真实波次变化（覆盖传送带/未触发 switchMusic 的情况）
    const unwatchSessions = ctx.game?.sessions?.watch?.(event => {
      if (event?.type !== 'wave' || !enableModernVariants || !activeModernVariant) return;
      const wave = Number(event.wave);
      if (!Number.isFinite(wave) || wave < 0) return;
      const nextPhase = phaseForWaveNumber(wave, activeWaveConfig);
      ctx.log.info(`[MusicPack] 波次事件 wave=${wave}/${activeWaveConfig.waveCount} (flag=${activeWaveConfig.flagInterval}) -> ${nextPhase || '无变化'}`);
      if (!nextPhase || nextPhase === activeModernPhase) return;
      const handled = handleModernVariantPhase(activeModernVariant, nextPhase, Manager.component);
      if (!handled && typeof Manager.component?.switchMusic === 'function') {
        const sortMap = { cys: 'CYS_Start', stage1: 'Stage1_LP', stage2: 'Stage2_LP', stage3: 'Stage3_LP', stage4: 'Stage4_LP' };
        const sortName = sortMap[nextPhase];
        const worldMusicEnum = get('SoundManager', 'WorldMusic');
        const modernWorld = worldMusicEnum?.Modern ?? 'Modern';
        if (sortName) {
          inModernVariantPassThrough = true;
          try {
            Manager.component.switchMusic(modernWorld, sortName, true, true, true, false, false);
          } catch {}
          finally { inModernVariantPassThrough = false; }
        }
      }
    });
    if (typeof unwatchSessions === 'function') disposers.push(unwatchSessions);

    // ---------------------------------------------------------
    // 面板 UI
    // ---------------------------------------------------------
    ctx.controls?.definePanel?.({
      title: 'Zombotany & Loonboon 音乐包',
      groups: [
        {
          title: '状态与开关',
          items: [
            {
              type: 'readonly',
              key: 'status',
              label: '当前状态',
              getValue: () => activeLevelEntry
                ? `[${activeLevelEntry.kind === 'loonboon' ? 'Loonboon' : activeLevelEntry.kind === 'special' ? '专属' : 'Zombotany'}] ${activeLevelEntry.track.label} · ${pendingSpecialAfterCYS ? '选卡(现代世界)' : '单曲循环'} (${activeLevelReason})`
                : `待机 (${activeLevelReason})`,
            },
            {
              type: 'toggle',
              key: 'enableZombotany',
              label: '启用巨人关 Zombotany',
              getValue: () => enableZombotany,
              setValue: v => {
                enableZombotany = Boolean(v);
                if (!enableZombotany && activeLevelEntry?.kind === 'zombotany') stopLevelMusic(true);
              },
            },
            {
              type: 'toggle',
              key: 'enableLoonboon',
              label: '启用小游戏 Loonboon',
              getValue: () => enableLoonboon,
              setValue: v => {
                enableLoonboon = Boolean(v);
                if (!enableLoonboon && activeLevelEntry?.kind === 'loonboon') stopLevelMusic(true);
              },
            },
            {
              type: 'toggle',
              key: 'enableSpecial',
              label: '启用路灯花第4天专属曲',
              getValue: () => enableSpecial,
              setValue: v => {
                enableSpecial = Boolean(v);
                if (!enableSpecial && activeLevelEntry?.kind === 'special') {
                  pendingSpecialAfterCYS = null;
                  stopLevelMusic(true);
                }
              },
            },
            {
              type: 'toggle',
              key: 'enableModernVariants',
              label: '启用现代夜晚 / 泳池分波次音乐',
              getValue: () => enableModernVariants,
              setValue: v => {
                enableModernVariants = Boolean(v);
                if (!enableModernVariants && activeLevelEntry?.kind === 'modern-variant') {
                  activeModernVariant = null;
                  stopLevelMusic(true);
                }
              },
            },
            {
              type: 'select',
              key: 'matchMode',
              label: '巨人关范围',
              options: [
                { value: 'key-gargantuar', label: '仅掌握时空钥匙的巨人关' },
                { value: 'gargantuar-waves', label: '含巨人僵尸的任意关卡' },
                { value: 'all-world-levels', label: '13 世界全部关卡' },
              ],
              getValue: () => matchMode,
              setValue: v => { matchMode = String(v); },
            },
            {
              type: 'select',
              key: 'loonboonMode',
              label: '小游戏范围',
              options: [
                { value: 'unique-only', label: '仅世界独特小游戏模块' },
                { value: 'unique-and-native-mg', label: '特色小游戏 + 原生 MiniGame' },
              ],
              getValue: () => loonboonMode,
              setValue: v => { loonboonMode = String(v); },
            },
            {
              type: 'number',
              key: 'volumeScale',
              label: '音量倍率',
              min: 0,
              max: 1.5,
              step: 0.05,
              getValue: () => volumeScale,
              setValue: v => {
                volumeScale = clamp(v, 0, 1.5, 1.0);
                syncGain();
              },
            },
          ],
        },
        {
          title: '试听全部 33 首曲目',
          items: [
            {
              type: 'select',
              key: 'previewKind',
              label: '曲包类型',
              options: [
                { value: 'zombotany', label: 'Zombotany (巨人关 13 首)' },
                { value: 'loonboon', label: 'Loonboon (小游戏 13 首)' },
                { value: 'special', label: '特殊关卡 (路灯花第4天浓雾)' },
                { value: 'modern-variant', label: '现代夜晚 / 泳池 (6 段)' },
              ],
              getValue: () => previewKind,
              setValue: v => { previewKind = String(v); },
            },
            {
              type: 'select',
              key: 'previewKey',
              label: '选择世界',
              options: TRACKS.map(t => ({ value: t.key, label: t.label })),
              getValue: () => previewKey,
              setValue: v => { previewKey = String(v); },
            },
            {
              type: 'select',
              key: 'previewModernKey',
              label: '选择现代变体分段',
              options: MODERN_PREVIEW_TRACKS.map(t => ({ value: t.key, label: t.label })),
              getValue: () => previewModernKey,
              setValue: v => { previewModernKey = String(v); },
            },
            {
              type: 'action',
              key: 'previewPlay',
              label: '试听选中曲目',
              onClick: () => {
                if (previewKind === 'special') previewTrack('special', 'plantern_fog');
                else if (previewKind === 'modern-variant') previewTrack('modern-variant', previewModernKey);
                else previewTrack(previewKind, previewKey);
              },
            },
            {
              type: 'action',
              key: 'previewStop',
              label: '停止试听',
              onClick: () => { stopPreview(); },
            },
          ],
        },
      ],
    });

    ctx.log.info('Zombotany & Loonboon & 拓展曲包 2.2.9 已加载（已启用平滑交叉淡入淡出与选卡 Intro 完整衔接）。');

    return async () => {
      active = false;
      globalThis.removeEventListener?.('pointerdown', unlock, true);
      globalThis.removeEventListener?.('keydown', unlock, true);
      stopAllPlayback(false);
      for (const dispose of disposers.reverse()) {
        try { dispose(); } catch {}
      }
      bufferCache.clear();
      decodePending.clear();
      await audioContext.close().catch(() => {});
    };
  },
};
