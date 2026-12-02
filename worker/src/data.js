// 由 index.html 的 MAPS / AG30 导出，服务端校验与通知文案使用
export const MAP_CN = {
  haven: '隐世修所', bind: '源工重镇', split: '霓虹町', ascent: '亚海悬城',
  icebox: '森寒冬港', breeze: '微风岛屿', sunset: '日落之城', lotus: '莲华古城',
  pearl: '深海明珠', fracture: '裂变峡谷', abyss: '幽邃地窟', tianshu: '天枢云阙'
};

export const AGENT_CN = {
  raze: '雷兹', hush: '遐思', phoenix: '不死鸟', iso: '壹决', neon: '霓虹', yoru: '夜露',
  waylay: '幻棱', reyna: '芮娜', jett: '捷风', gekko: '盖可', fade: '黑梦', breach: '铁臂',
  tejo: '钛狐', kayo: 'K/O', skye: '斯凯', sova: '猎枭', miks: '迷核', harbor: '海神',
  viper: '蝰蛇', astra: '星礈', brimstone: '炼狱', clove: '暮蝶', omen: '幽影',
  deadlock: '钢锁', chamber: '尚勃勒', cypher: '零', killjoy: '奇乐', vyse: '维斯',
  veto: '禁灭', sage: '贤者'
};

export const MAP_IDS = new Set(Object.keys(MAP_CN));
export const AGENT_IDS = new Set(Object.keys(AGENT_CN));
