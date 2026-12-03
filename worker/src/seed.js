// 由 extract-seed.js 从 index.html 自动生成；禁止手改
// 灌库：curl -X POST "https://wys-subs.pages.dev/admin/content/seed" -H "X-Admin-Token: $TOKEN" -H "Content-Type: application/json" -d "{}"
export const SEED = {
  "agents": [
    {
      "id": "jett",
      "name": "捷风",
      "en": "Jett",
      "role": "决斗",
      "desc": "机动性极强的突破手，擅长抢先手位与快速撤离。",
      "tip": "冲刺与上升都是“进场”和“退场”两用的技能，别在对枪前就交掉位移。",
      "sk": [
        [
          "C",
          "Cloudburst",
          "烟雾",
          "短暂的小范围遮蔽，用于通过狭窄区域。"
        ],
        [
          "Q",
          "Updraft",
          "位移",
          "向上跃升，抢占高点位置。"
        ],
        [
          "E",
          "Tailwind",
          "冲刺",
          "朝移动方向冲刺，突入或撤离。"
        ],
        [
          "X",
          "Blade Storm",
          "终极",
          "短时间内的高机动输出。"
        ]
      ]
    },
    {
      "id": "raze",
      "name": "雷兹",
      "en": "Raze",
      "role": "决斗",
      "desc": "依靠范围爆破清点的进攻型特工。",
      "tip": "爆破包适合炸开狭窄点位，也能为队友垫出高度。",
      "sk": [
        [
          "C",
          "Boom Bot",
          "索敌",
          "自动前行的机器人，探测并引爆。"
        ],
        [
          "Q",
          "Blast Pack",
          "爆破",
          "投掷后可再次引爆，用于位移或伤害。"
        ],
        [
          "E",
          "Paint Shells",
          "手雷",
          "带子弹的范围手雷，清理角落。"
        ],
        [
          "X",
          "Showstopper",
          "终极",
          "火箭筒，大范围高伤害。"
        ]
      ]
    },
    {
      "id": "phoenix",
      "name": "不死鸟",
      "en": "Phoenix",
      "role": "决斗",
      "desc": "自带闪光与火墙，并可通过终极技能战术回溯。",
      "tip": "曲线球先弯再闪，利用墙角自闪的风险要提前预判。",
      "sk": [
        [
          "C",
          "Blaze",
          "火墙",
          "生成一道火焰墙，阻隔并灼伤。"
        ],
        [
          "Q",
          "Curveball",
          "闪光",
          "可弯曲投掷的致盲球。"
        ],
        [
          "E",
          "Hot Hands",
          "火球",
          "在落点持续灼烧并为自己治疗。"
        ],
        [
          "X",
          "Run It Back",
          "终极",
          "短时间内回到起点并复活。"
        ]
      ]
    },
    {
      "id": "sova",
      "name": "猎枭",
      "en": "Sova",
      "role": "先锋",
      "desc": "依靠箭矢与无人机获取远距离信息的侦查专家。",
      "tip": "侦查箭的落点要“有目的”，先想清楚想知道什么再射。",
      "sk": [
        [
          "C",
          "Owl Drone",
          "无人机",
          "操控无人机观察并标记敌人。"
        ],
        [
          "Q",
          "Shock Bolt",
          "电击箭",
          "范围伤害，可弹射。"
        ],
        [
          "E",
          "Recon Bolt",
          "侦查箭",
          "落地后扫描并显示范围内敌人。"
        ],
        [
          "X",
          "Hunter's Fury",
          "终极",
          "发射穿墙能量箭，远距离压制。"
        ]
      ]
    },
    {
      "id": "brimstone",
      "name": "炼狱",
      "en": "Brimstone",
      "role": "控场",
      "desc": "上手门槛低的控场，烟雾与燃烧弹覆盖面大。",
      "tip": "下包点烟要“同时”封死两个视野，别等队友贴脸才放。",
      "sk": [
        [
          "C",
          "Stim Beacon",
          "增益",
          "提升范围内队友的射速。"
        ],
        [
          "Q",
          "Incendiary",
          "燃烧",
          "落点持续灼烧，用于封路或逼退。"
        ],
        [
          "E",
          "Sky Smoke",
          "烟雾",
          "通过地图标记投放烟雾。"
        ],
        [
          "X",
          "Orbital Strike",
          "终极",
          "在指定区域持续轰炸。"
        ]
      ]
    },
    {
      "id": "viper",
      "name": "蝰蛇",
      "en": "Viper",
      "role": "控场",
      "desc": "凭借毒云与毒墙分割场地，需要留意燃料管理。",
      "tip": "开关毒云比一直开着更省燃料，也更难被读到你的位置。",
      "sk": [
        [
          "C",
          "Snake Bite",
          "毒液",
          "落点生成持续伤害的毒池。"
        ],
        [
          "Q",
          "Poison Cloud",
          "毒云",
          "可收回再放的毒雾发射器。"
        ],
        [
          "E",
          "Toxic Screen",
          "毒墙",
          "展开长条形毒墙分割战场。"
        ],
        [
          "X",
          "Viper's Pit",
          "终极",
          "大范围毒雾，降低视野与生命。"
        ]
      ]
    },
    {
      "id": "omen",
      "name": "幽影",
      "en": "Omen",
      "role": "控场",
      "desc": "远程烟与传送的混合型控场，具有极强的欺骗性。",
      "tip": "暗影步制造声音与空位，不要每次都在同一个点位使用。",
      "sk": [
        [
          "C",
          "Shrouded Step",
          "传送",
          "短距离瞬移到目标位置。"
        ],
        [
          "Q",
          "Paranoia",
          "致盲",
          "向前释放致盲冲击波。"
        ],
        [
          "E",
          "Dark Cover",
          "烟雾",
          "远程放置烟幕球。"
        ],
        [
          "X",
          "From the Shadows",
          "终极",
          "全图传送并可被击杀。"
        ]
      ]
    },
    {
      "id": "sage",
      "name": "贤者",
      "en": "Sage",
      "role": "哨卫",
      "desc": "提供治疗、阻挡与复活，是队伍的稳定核心。",
      "tip": "屏障球放得“偏”一点，既挡路也方便出点补枪。",
      "sk": [
        [
          "C",
          "Slow Orb",
          "减速",
          "落点形成减速区域。"
        ],
        [
          "Q",
          "Healing Orb",
          "治疗",
          "为队友或自己回复生命。"
        ],
        [
          "E",
          "Barrier Orb",
          "屏障",
          "召出可被破坏的实体墙。"
        ],
        [
          "X",
          "Resurrection",
          "终极",
          "复活一名倒下的队友。"
        ]
      ]
    },
    {
      "id": "cypher",
      "name": "零",
      "en": "Cypher",
      "role": "哨卫",
      "desc": "凭借监控与陷阱建立信息网，擅长一人守住一侧。",
      "tip": "摄像头位置要“出其不意”，别放在对手一进场就扫得到的地方。",
      "sk": [
        [
          "C",
          "Trapwire",
          "绊线",
          "布置绊线，触发后束缚敌人。"
        ],
        [
          "Q",
          "Cyber Cage",
          "电笼",
          "布置遮挡视野与减速的电笼。"
        ],
        [
          "E",
          "Spycam",
          "摄像头",
          "放置可操控的监控，射击标记。"
        ],
        [
          "X",
          "Neural Theft",
          "终极",
          "从死亡敌人身上读取其他敌人位置。"
        ]
      ]
    },
    {
      "id": "killjoy",
      "name": "奇乐",
      "en": "Killjoy",
      "role": "哨卫",
      "desc": "通过炮台与机器人自动防守，多点位布防强。",
      "tip": "炮台放置在二线点位，让队友拥有“交换位”，提升存活率。",
      "sk": [
        [
          "C",
          "Alarmbot",
          "追踪",
          "自动追踪并使敌人易伤。"
        ],
        [
          "Q",
          "Turret",
          "炮台",
          "自动识别并射击范围内敌人。"
        ],
        [
          "E",
          "Nanoswarm",
          "纳米蜂群",
          "落地后可引爆，持续伤害。"
        ],
        [
          "X",
          "Lockdown",
          "终极",
          "在区域内禁锢所有敌人。"
        ]
      ]
    },
    {
      "id": "hush",
      "name": "遐思",
      "en": "Hush",
      "role": "决斗",
      "desc": "负责突破与创造首杀机会。",
      "tip": "该特工的技能说明与实战建议正在整理，后续会补充。",
      "sk": []
    },
    {
      "id": "iso",
      "name": "壹决",
      "en": "Iso",
      "role": "决斗",
      "desc": "负责突破与创造首杀机会。",
      "tip": "该特工的技能说明与实战建议正在整理，后续会补充。",
      "sk": []
    },
    {
      "id": "neon",
      "name": "霓虹",
      "en": "Neon",
      "role": "决斗",
      "desc": "负责突破与创造首杀机会。",
      "tip": "该特工的技能说明与实战建议正在整理，后续会补充。",
      "sk": []
    },
    {
      "id": "yoru",
      "name": "夜露",
      "en": "Yoru",
      "role": "决斗",
      "desc": "负责突破与创造首杀机会。",
      "tip": "该特工的技能说明与实战建议正在整理，后续会补充。",
      "sk": []
    },
    {
      "id": "waylay",
      "name": "幻棱",
      "en": "Waylay",
      "role": "决斗",
      "desc": "负责突破与创造首杀机会。",
      "tip": "该特工的技能说明与实战建议正在整理，后续会补充。",
      "sk": []
    },
    {
      "id": "reyna",
      "name": "芮娜",
      "en": "Reyna",
      "role": "决斗",
      "desc": "负责突破与创造首杀机会。",
      "tip": "该特工的技能说明与实战建议正在整理，后续会补充。",
      "sk": []
    },
    {
      "id": "gekko",
      "name": "盖可",
      "en": "Gekko",
      "role": "先锋",
      "desc": "负责获取信息并为队友创造进场条件。",
      "tip": "该特工的技能说明与实战建议正在整理，后续会补充。",
      "sk": []
    },
    {
      "id": "fade",
      "name": "黑梦",
      "en": "Fade",
      "role": "先锋",
      "desc": "负责获取信息并为队友创造进场条件。",
      "tip": "该特工的技能说明与实战建议正在整理，后续会补充。",
      "sk": []
    },
    {
      "id": "breach",
      "name": "铁臂",
      "en": "Breach",
      "role": "先锋",
      "desc": "负责获取信息并为队友创造进场条件。",
      "tip": "该特工的技能说明与实战建议正在整理，后续会补充。",
      "sk": []
    },
    {
      "id": "tejo",
      "name": "钛狐",
      "en": "Tejo",
      "role": "先锋",
      "desc": "负责获取信息并为队友创造进场条件。",
      "tip": "该特工的技能说明与实战建议正在整理，后续会补充。",
      "sk": []
    },
    {
      "id": "kayo",
      "name": "K/O",
      "en": "KAY/O",
      "role": "先锋",
      "desc": "负责获取信息并为队友创造进场条件。",
      "tip": "该特工的技能说明与实战建议正在整理，后续会补充。",
      "sk": []
    },
    {
      "id": "skye",
      "name": "斯凯",
      "en": "Skye",
      "role": "先锋",
      "desc": "负责获取信息并为队友创造进场条件。",
      "tip": "该特工的技能说明与实战建议正在整理，后续会补充。",
      "sk": []
    },
    {
      "id": "miks",
      "name": "迷核",
      "en": "Miks",
      "role": "控场",
      "desc": "通过烟雾与区域技能切割战场。",
      "tip": "该特工的技能说明与实战建议正在整理，后续会补充。",
      "sk": []
    },
    {
      "id": "harbor",
      "name": "海神",
      "en": "Harbor",
      "role": "控场",
      "desc": "通过烟雾与区域技能切割战场。",
      "tip": "该特工的技能说明与实战建议正在整理，后续会补充。",
      "sk": []
    },
    {
      "id": "astra",
      "name": "星礈",
      "en": "Astra",
      "role": "控场",
      "desc": "通过烟雾与区域技能切割战场。",
      "tip": "该特工的技能说明与实战建议正在整理，后续会补充。",
      "sk": []
    },
    {
      "id": "clove",
      "name": "暮蝶",
      "en": "Clove",
      "role": "控场",
      "desc": "通过烟雾与区域技能切割战场。",
      "tip": "该特工的技能说明与实战建议正在整理，后续会补充。",
      "sk": []
    },
    {
      "id": "deadlock",
      "name": "钢锁",
      "en": "Deadlock",
      "role": "哨卫",
      "desc": "负责守点、监控侧翼并延缓对手。",
      "tip": "该特工的技能说明与实战建议正在整理，后续会补充。",
      "sk": []
    },
    {
      "id": "chamber",
      "name": "尚勃勒",
      "en": "Chamber",
      "role": "哨卫",
      "desc": "负责守点、监控侧翼并延缓对手。",
      "tip": "该特工的技能说明与实战建议正在整理，后续会补充。",
      "sk": []
    },
    {
      "id": "vyse",
      "name": "维斯",
      "en": "Vyse",
      "role": "哨卫",
      "desc": "负责守点、监控侧翼并延缓对手。",
      "tip": "该特工的技能说明与实战建议正在整理，后续会补充。",
      "sk": []
    },
    {
      "id": "veto",
      "name": "禁灭",
      "en": "Veto",
      "role": "哨卫",
      "desc": "负责守点、监控侧翼并延缓对手。",
      "tip": "该特工的技能说明与实战建议正在整理，后续会补充。",
      "sk": []
    }
  ],
  "ag30": [
    {
      "role": "决斗",
      "id": "raze",
      "name": "雷兹",
      "en": "Raze",
      "icon": "https://media.valorant-api.com/agents/f94c3b30-42be-e959-889c-5aa313dba261/displayicon.png"
    },
    {
      "role": "决斗",
      "id": "hush",
      "name": "遐思",
      "en": "Hush",
      "icon": "https://media.valorant-api.com/agents/ddd5a15c-4fbe-42fa-3789-11a55ca5ee04/displayicon.png"
    },
    {
      "role": "决斗",
      "id": "phoenix",
      "name": "不死鸟",
      "en": "Phoenix",
      "icon": "https://media.valorant-api.com/agents/eb93336a-449b-9c1b-0a54-a891f7921d69/displayicon.png"
    },
    {
      "role": "决斗",
      "id": "iso",
      "name": "壹决",
      "en": "Iso",
      "icon": "https://media.valorant-api.com/agents/0e38b510-41a8-5780-5e8f-568b2a4f2d6c/displayicon.png"
    },
    {
      "role": "决斗",
      "id": "neon",
      "name": "霓虹",
      "en": "Neon",
      "icon": "https://media.valorant-api.com/agents/bb2a4828-46eb-8cd1-e765-15848195d751/displayicon.png"
    },
    {
      "role": "决斗",
      "id": "yoru",
      "name": "夜露",
      "en": "Yoru",
      "icon": "https://media.valorant-api.com/agents/7f94d92c-4234-0a36-9646-3a87eb8b5c89/displayicon.png"
    },
    {
      "role": "决斗",
      "id": "waylay",
      "name": "幻棱",
      "en": "Waylay",
      "icon": "https://media.valorant-api.com/agents/df1cb487-4902-002e-5c17-d28e83e78588/displayicon.png"
    },
    {
      "role": "决斗",
      "id": "reyna",
      "name": "芮娜",
      "en": "Reyna",
      "icon": "https://media.valorant-api.com/agents/a3bfb853-43b2-7238-a4f1-ad90e9e46bcc/displayicon.png"
    },
    {
      "role": "决斗",
      "id": "jett",
      "name": "捷风",
      "en": "Jett",
      "icon": "https://media.valorant-api.com/agents/add6443a-41bd-e414-f6ad-e58d267f4e95/displayicon.png"
    },
    {
      "role": "先锋",
      "id": "gekko",
      "name": "盖可",
      "en": "Gekko",
      "icon": "https://media.valorant-api.com/agents/e370fa57-4757-3604-3648-499e1f642d3f/displayicon.png"
    },
    {
      "role": "先锋",
      "id": "fade",
      "name": "黑梦",
      "en": "Fade",
      "icon": "https://media.valorant-api.com/agents/dade69b4-4f5a-8528-247b-219e5a1facd6/displayicon.png"
    },
    {
      "role": "先锋",
      "id": "breach",
      "name": "铁臂",
      "en": "Breach",
      "icon": "https://media.valorant-api.com/agents/5f8d3a7f-467b-97f3-062c-13acf203c006/displayicon.png"
    },
    {
      "role": "先锋",
      "id": "tejo",
      "name": "钛狐",
      "en": "Tejo",
      "icon": "https://media.valorant-api.com/agents/b444168c-4e35-8076-db47-ef9bf368f384/displayicon.png"
    },
    {
      "role": "先锋",
      "id": "kayo",
      "name": "K/O",
      "en": "KAY/O",
      "icon": "https://media.valorant-api.com/agents/601dbbe7-43ce-be57-2a40-4abd24953621/displayicon.png"
    },
    {
      "role": "先锋",
      "id": "skye",
      "name": "斯凯",
      "en": "Skye",
      "icon": "https://media.valorant-api.com/agents/6f2a04ca-43e0-be17-7f36-b3908627744d/displayicon.png"
    },
    {
      "role": "先锋",
      "id": "sova",
      "name": "猎枭",
      "en": "Sova",
      "icon": "https://media.valorant-api.com/agents/320b2a48-4d9b-a075-30f1-1f93a9b638fa/displayicon.png"
    },
    {
      "role": "控场",
      "id": "miks",
      "name": "迷核",
      "en": "Miks",
      "icon": "https://media.valorant-api.com/agents/7c8a4701-4de6-9355-b254-e09bc2a34b72/displayicon.png"
    },
    {
      "role": "控场",
      "id": "harbor",
      "name": "海神",
      "en": "Harbor",
      "icon": "https://media.valorant-api.com/agents/95b78ed7-4637-86d9-7e41-71ba8c293152/displayicon.png"
    },
    {
      "role": "控场",
      "id": "viper",
      "name": "蝰蛇",
      "en": "Viper",
      "icon": "https://media.valorant-api.com/agents/707eab51-4836-f488-046a-cda6bf494859/displayicon.png"
    },
    {
      "role": "控场",
      "id": "astra",
      "name": "星礈",
      "en": "Astra",
      "icon": "https://media.valorant-api.com/agents/41fb69c1-4189-7b37-f117-bcaf1e96f1bf/displayicon.png"
    },
    {
      "role": "控场",
      "id": "brimstone",
      "name": "炼狱",
      "en": "Brimstone",
      "icon": "https://media.valorant-api.com/agents/9f0d8ba9-4140-b941-57d3-a7ad57c6b417/displayicon.png"
    },
    {
      "role": "控场",
      "id": "clove",
      "name": "暮蝶",
      "en": "Clove",
      "icon": "https://media.valorant-api.com/agents/1dbf2edd-4729-0984-3115-daa5eed44993/displayicon.png"
    },
    {
      "role": "控场",
      "id": "omen",
      "name": "幽影",
      "en": "Omen",
      "icon": "https://media.valorant-api.com/agents/8e253930-4c05-31dd-1b6c-968525494517/displayicon.png"
    },
    {
      "role": "哨卫",
      "id": "deadlock",
      "name": "钢锁",
      "en": "Deadlock",
      "icon": "https://media.valorant-api.com/agents/cc8b64c8-4b25-4ff9-6e7f-37b4da43d235/displayicon.png"
    },
    {
      "role": "哨卫",
      "id": "chamber",
      "name": "尚勃勒",
      "en": "Chamber",
      "icon": "https://media.valorant-api.com/agents/22697a3d-45bf-8dd7-4fec-84a9e28c69d7/displayicon.png"
    },
    {
      "role": "哨卫",
      "id": "cypher",
      "name": "零",
      "en": "Cypher",
      "icon": "https://media.valorant-api.com/agents/117ed9e3-49f3-6512-3ccf-0cada7e3823b/displayicon.png"
    },
    {
      "role": "哨卫",
      "id": "killjoy",
      "name": "奇乐",
      "en": "Killjoy",
      "icon": "https://media.valorant-api.com/agents/1e58de9c-4950-5125-93e9-a0aee9f98746/displayicon.png"
    },
    {
      "role": "哨卫",
      "id": "vyse",
      "name": "维斯",
      "en": "Vyse",
      "icon": "https://media.valorant-api.com/agents/efba5359-4016-a1e5-7626-b1ae76895940/displayicon.png"
    },
    {
      "role": "哨卫",
      "id": "veto",
      "name": "禁灭",
      "en": "Veto",
      "icon": "https://media.valorant-api.com/agents/92eeef5d-43b5-1d4a-8d03-b3927a09034b/displayicon.png"
    },
    {
      "role": "哨卫",
      "id": "sage",
      "name": "贤者",
      "en": "Sage",
      "icon": "https://media.valorant-api.com/agents/569fdd95-4d10-43ab-ca70-79becc718b46/displayicon.png"
    }
  ],
  "agimg": {
    "jett": "https://game.gtimg.cn/images/val/wallpaper/thumbpic/JETT.png",
    "raze": "https://game.gtimg.cn/images/val/wallpaper/thumbpic/RAZE.png",
    "phoenix": "https://game.gtimg.cn/images/val/wallpaper/thumbpic/PHOENIX.png",
    "sova": "https://game.gtimg.cn/images/val/wallpaper/thumbpic/SOVA.png",
    "brimstone": "https://game.gtimg.cn/images/val/wallpaper/thumbpic/BRIMSTONE.png",
    "viper": "https://game.gtimg.cn/images/val/wallpaper/thumbpic/VIPER.png",
    "omen": "https://game.gtimg.cn/images/val/wallpaper/thumbpic/OMEN.png",
    "sage": "https://game.gtimg.cn/images/val/wallpaper/thumbpic/SAGE.png",
    "cypher": "https://game.gtimg.cn/images/val/wallpaper/thumbpic/CYPHER.png",
    "killjoy": "https://game.gtimg.cn/images/val/wallpaper/thumbpic/KILLJOY.png",
    "iso": "https://patchwiki.biligame.com/images/valorant/2/2d/kkhuelmqb37doop4d4b7n992pdqmanu.png",
    "waylay": "https://patchwiki.biligame.com/images/valorant/2/2e/a312585jf5qcwu2inqooem9flovzc18.png",
    "tejo": "https://patchwiki.biligame.com/images/valorant/d/d7/tllop0jrh5c4mzbcktiyrlc0lprahso.png",
    "clove": "https://patchwiki.biligame.com/images/valorant/b/b9/nac3ar7sbkgdgr8pu3uyjatqadv9wqo.png",
    "vyse": "https://patchwiki.biligame.com/images/valorant/5/58/kwta885x0uf5uexnn5f2hmvolaxou8h.png",
    "veto": "https://patchwiki.biligame.com/images/valorant/2/22/r0qk5o2sqpbyb3wxyuna3twrqy1hkeu.png",
    "miks": "https://patchwiki.biligame.com/images/valorant/b/ba/hz596fihzk28a8say2hvw3ocxbv1vkq.png",
    "astra": "https://game.gtimg.cn/images/val/wallpaper/thumbpic/ASTRA.png",
    "deadlock": "https://game.gtimg.cn/images/val/wallpaper/thumbpic/Deadlok.png",
    "yoru": "https://game.gtimg.cn/images/val/wallpaper/thumbpic/Yoru_Rework_Key_Art_Final.png",
    "harbor": "https://game.gtimg.cn/images/val/wallpaper/thumbpic/Harbor.png",
    "fade": "https://game.gtimg.cn/images/val/wallpaper/thumbpic/Fade.png",
    "gekko": "https://game.gtimg.cn/images/val/wallpaper/thumbpic/Gekko.png",
    "kayo": "https://game.gtimg.cn/images/val/wallpaper/thumbpic/KAY_O.png",
    "skye": "https://game.gtimg.cn/images/val/wallpaper/thumbpic/SKYE.png",
    "breach": "https://game.gtimg.cn/images/val/wallpaper/thumbpic/BREACH.png",
    "chamber": "https://game.gtimg.cn/images/val/wallpaper/thumbpic/CHAMBER.png",
    "neon": "https://game.gtimg.cn/images/val/wallpaper/thumbpic/Neon.png",
    "reyna": "https://game.gtimg.cn/images/val/wallpaper/thumbpic/REYNA.png"
  },
  "maps": [
    {
      "id": "haven",
      "cn": "隐世修所",
      "en": "Haven",
      "h": 358,
      "sites": "3 个包点",
      "feat": "A / B / C 三点并行，转点节奏是关键。",
      "img": "https://media.doubao.com/space/api/box/stream/download/all_by_mount_point/IZ7pbdhhnosRK7xySe6c4z3CnKh",
      "atk": [
        "先通过中路收集信息，再决定主攻点。",
        "用烟封死长廊视野，避免被穿点。",
        "C 点切入时注意守方的回防时间。"
      ],
      "def": [
        "不要三点平均站位，用道具拖延再回防。",
        "利用中路信息及时判断进攻方向。",
        "留 1 人机动，随时支援。"
      ],
      "rec": [
        "jett",
        "sova",
        "brimstone",
        "sage"
      ]
    },
    {
      "id": "bind",
      "cn": "源工重镇",
      "en": "Bind",
      "h": 28,
      "sites": "2 个包点 · 传送门",
      "feat": "没有中路，传送门决定节奏。",
      "img": "https://media.doubao.com/space/api/box/stream/download/all_by_mount_point/QsAMboFvcojKjIxpRlGcU8xInOg",
      "atk": [
        "先用声音与道具判断传送门位置。",
        "控场特工封烟，快速集火一侧。",
        "善用传送制造假动作。"
      ],
      "def": [
        "在传送门附近保留信息位，防止侧翼。",
        "安包后留一人守出口。",
        "不要连续使用传送，易被读到。"
      ],
      "rec": [
        "raze",
        "viper",
        "brimstone",
        "cypher"
      ]
    },
    {
      "id": "split",
      "cn": "霓虹町",
      "en": "Split",
      "h": 200,
      "sites": "2 个包点 · 绳索",
      "feat": "垂直空间丰富，高点位置决定对枪优势。",
      "img": "https://media.doubao.com/space/api/box/stream/download/all_by_mount_point/N3sPbsBOyoQH1nxvsutcdjHhnig",
      "atk": [
        "优先控制中路，限制守方转点。",
        "绳索与高点是爆发点，注意站位。",
        "用闪光配合队友出点。"
      ],
      "def": [
        "守住中路等于守住半张图。",
        "高点架枪时留意被闪光致盲。",
        "保留烟雾用于回防。"
      ],
      "rec": [
        "raze",
        "omen",
        "sage",
        "sova"
      ]
    },
    {
      "id": "ascent",
      "cn": "亚海悬城",
      "en": "Ascent",
      "h": 44,
      "sites": "2 个包点 · 可关闭的门",
      "feat": "中路机关门改变攻防节奏。",
      "img": "https://media.doubao.com/space/api/box/stream/download/all_by_mount_point/BbcdbzcCToAdTqxyVnFc1uW6nHb",
      "atk": [
        "先争夺中路，再根据信息分兵。",
        "关门是拖延，注意拆包时间窗口。",
        "使用侦查技能清理角落。"
      ],
      "def": [
        "合理使用机关门拖延对手。",
        "留意后点支援路径。",
        "保持交叉火力。"
      ],
      "rec": [
        "jett",
        "omen",
        "killjoy",
        "sova"
      ]
    },
    {
      "id": "icebox",
      "cn": "森寒冬港",
      "en": "Icebox",
      "h": 190,
      "sites": "2 个包点 · 滑索",
      "feat": "箱体多、垂直结构复杂，信息很关键。",
      "img": "https://media.doubao.com/space/api/box/stream/download/all_by_mount_point/Gb61bUGp3oXrzvxz7UccJBk4nOg",
      "atk": [
        "先用侦查确认高点位置，再进场。",
        "烟雾必须精确，否则会被侧向穿射。",
        "注意滑索带来的声响暴露。"
      ],
      "def": [
        "常驻点位不宜固定，轮换架枪。",
        "善用陷阱封锁通道。",
        "控制中路资源。"
      ],
      "rec": [
        "viper",
        "sova",
        "cypher",
        "jett"
      ]
    },
    {
      "id": "breeze",
      "cn": "微风岛屿",
      "en": "Breeze",
      "h": 172,
      "sites": "2 个包点 · 开阔地带",
      "feat": "视野开阔，对枪距离普遍较远。",
      "img": "https://media.doubao.com/space/api/box/stream/download/all_by_mount_point/NNdlbjP9LoNp8cxMnALcRGvJnzd",
      "atk": [
        "分批推进，避免被远距离狙击压制。",
        "多使用烟雾缩短暴露距离。",
        "善于利用掩体缓慢推进。"
      ],
      "def": [
        "抓住远距离对枪优势，但别过度前压。",
        "合理分配道具，用于延迟对手。",
        "保持转点沟通。"
      ],
      "rec": [
        "viper",
        "sova",
        "jett",
        "killjoy"
      ]
    },
    {
      "id": "sunset",
      "cn": "日落之城",
      "en": "Sunset",
      "h": 28,
      "sites": "2 个包点 · 狭长中路",
      "feat": "社区街区巷弄交错，中路拉锯决定节奏。",
      "img": "https://media.doubao.com/space/api/box/stream/download/all_by_mount_point/LR0Rb4t3aoZG2QxEs0UcumbZnke",
      "atk": [
        "先争夺中路信息，再选择主攻方向。",
        "用烟雾分割两侧巷口，避免被交叉火力。",
        "善用小店与餐车掩体分批推进。"
      ],
      "def": [
        "中路是回防枢纽，留人拖延争取时间。",
        "利用门窗角度交叉架枪。",
        "道具用于迟滞，别单独前压找人。"
      ],
      "rec": [
        "omen",
        "sova",
        "viper",
        "killjoy"
      ]
    },
    {
      "id": "lotus",
      "cn": "莲华古城",
      "en": "Lotus",
      "h": 150,
      "sites": "3 个包点 · 石门机关",
      "feat": "石门开合与地下通道制造多条进攻路线。",
      "img": "https://media.doubao.com/space/api/box/stream/download/all_by_mount_point/I75Tb5WT4oiSqJxhTOecwyjInyg",
      "atk": [
        "优先控制石门与地下通道，打乱防守站位。",
        "三点分散，切忌平均分配人力。",
        "用侦查确认门后与死角。"
      ],
      "def": [
        "不要三点平均布防，用道具拖延回防。",
        "注意石门被破坏后的通路变化。",
        "留机动位补点。"
      ],
      "rec": [
        "viper",
        "sova",
        "cypher",
        "jett"
      ]
    },
    {
      "id": "pearl",
      "cn": "深海明珠",
      "en": "Pearl",
      "h": 200,
      "sites": "2 个包点 · 无机关",
      "feat": "水下老城，紧凑中路搭配长距离两翼。",
      "img": "https://media.doubao.com/space/api/box/stream/download/all_by_mount_point/PHFPbmbI2onepOxPBCdcAbSanQd",
      "atk": [
        "中路争夺后分兵两翼，注意长角对枪。",
        "烟雾封掉两翼关键架点。",
        "利用通道掩体推进。"
      ],
      "def": [
        "守住中路交汇，限制对手分兵。",
        "两翼长角提前预瞄。",
        "用陷阱封锁侧翼。"
      ],
      "rec": [
        "viper",
        "omen",
        "sova",
        "cypher"
      ]
    },
    {
      "id": "fracture",
      "cn": "裂变峡谷",
      "en": "Fracture",
      "h": 330,
      "sites": "2 个包点 · 双向夹击",
      "feat": "进攻方从外围双向推进，防守方居中被拉扯。",
      "img": "https://media.doubao.com/space/api/box/stream/download/all_by_mount_point/BxxLbxLtGo8DI1xrtdWcs5BPn4c",
      "atk": [
        "两端同步施压，让防守方顾此失彼。",
        "用传送与绳索快速转点制造夹击。",
        "先清掉中央高台信息位。"
      ],
      "def": [
        "不要被两端牵着走，收缩回防核心。",
        "道具封锁两端入口拖时间。",
        "保留机动应对假打。"
      ],
      "rec": [
        "sova",
        "killjoy",
        "viper",
        "sage"
      ]
    },
    {
      "id": "abyss",
      "cn": "幽邃地窟",
      "en": "Abyss",
      "h": 210,
      "sites": "2 个包点 · 悬空结构",
      "feat": "悬空回廊落差大，无绳索，站位高度决定对枪。",
      "img": "https://media.doubao.com/space/api/box/stream/download/all_by_mount_point/ROLRbTLFtoeCpzxInP3ccDlOnSc",
      "atk": [
        "利用高低落差打侧身，注意脚下空隙。",
        "烟雾封住高台视线再进场。",
        "同步推进避免被逐个击破。"
      ],
      "def": [
        "占据高位架枪，留意被绕后。",
        "用道具封锁回廊通道。",
        "控制中央信息点。"
      ],
      "rec": [
        "omen",
        "sova",
        "viper",
        "killjoy"
      ]
    },
    {
      "id": "tianshu",
      "cn": "天枢云阙",
      "en": "Tianshu",
      "h": 110,
      "sites": "2 个包点 · 机关石门",
      "feat": "国风双包点，可破坏石门改变通路，中路博弈至关重要。",
      "img": "https://media.doubao.com/space/api/box/stream/download/all_by_mount_point/ZvSob6zEVoPmL8xckaScwlIcnRd",
      "atk": [
        "优先争夺中区控制权，利用石门分割防守枪线。",
        "可从中路小道迂回夹击 A / B 两点，避免硬闯大道。",
        "拾取能量球攒大招，规划石门破坏时机。"
      ],
      "def": [
        "善用机关石门封锁要道，截断进攻方转点。",
        "重点布防中路，防止被多点穿插绕后。",
        "哨卫布置陷阱监控拐角，应对迂回路线。"
      ],
      "rec": [
        "jett",
        "sova",
        "cypher",
        "sage"
      ]
    }
  ],
  "weapons": [
    {
      "id": "w1",
      "cat": "副武器",
      "name": "标配",
      "img": "https://patchwiki.biligame.com/images/valorant/0/03/rp05wzr3xf2wmnmyqca5i4t49xg4f65.png"
    },
    {
      "id": "w2",
      "cat": "副武器",
      "name": "短炮",
      "img": "https://patchwiki.biligame.com/images/valorant/3/33/t9v5br3wgukbciooemia9ttdf3j55le.png"
    },
    {
      "id": "w3",
      "cat": "副武器",
      "name": "狂怒",
      "img": "https://patchwiki.biligame.com/images/valorant/3/3b/dzot5wj5gtw4sp4xvj1xc73smrhougr.png"
    },
    {
      "id": "w4",
      "cat": "副武器",
      "name": "鬼魅",
      "img": "https://patchwiki.biligame.com/images/valorant/6/69/kqmy4cvulhu347cujjicxxm0sdmpfy6.png"
    },
    {
      "id": "w5",
      "cat": "副武器",
      "name": "追猎",
      "img": "https://patchwiki.biligame.com/images/valorant/3/34/2tq4n41o6rkas400igq46aehc9lf6yd.png"
    },
    {
      "id": "w6",
      "cat": "副武器",
      "name": "正义",
      "img": "https://patchwiki.biligame.com/images/valorant/8/8c/f162jbsc0qu40ccq2jz714rhiwyjon2.png"
    },
    {
      "id": "w7",
      "cat": "冲锋枪",
      "name": "蜂刺",
      "img": "https://patchwiki.biligame.com/images/valorant/b/b9/8lygn561wzdah6x73aptjj0geseqlzo.png"
    },
    {
      "id": "w8",
      "cat": "冲锋枪",
      "name": "骇灵",
      "img": "https://patchwiki.biligame.com/images/valorant/f/fb/bykd5i4sa6tbfz678qfli173g26aeg9.png"
    },
    {
      "id": "w9",
      "cat": "霰弹枪",
      "name": "雄鹿",
      "img": "https://patchwiki.biligame.com/images/valorant/f/fc/5niwkvxvhytsu86r902z9ns9b23hhiq.png"
    },
    {
      "id": "w10",
      "cat": "霰弹枪",
      "name": "判官",
      "img": "https://patchwiki.biligame.com/images/valorant/9/9a/g9gl6ese9kun9iocq7lm7c813hyu353.png"
    },
    {
      "id": "w11",
      "cat": "步枪",
      "name": "獠犬",
      "img": "https://patchwiki.biligame.com/images/valorant/9/9b/42wk9xg9mqgwag7kcez5pwmu202iz7v.png"
    },
    {
      "id": "w12",
      "cat": "步枪",
      "name": "戍卫",
      "img": "https://patchwiki.biligame.com/images/valorant/a/a1/qxi65aum08vrvaochk8lyzh5hj66746.png"
    },
    {
      "id": "w13",
      "cat": "步枪",
      "name": "幻影",
      "img": "https://patchwiki.biligame.com/images/valorant/a/a2/t5tc7ble2moym27z5tufvnoyhqty9e2.png"
    },
    {
      "id": "w14",
      "cat": "步枪",
      "name": "狂徒",
      "img": "https://patchwiki.biligame.com/images/valorant/b/be/lkietv4ewdzn9h9qj4kdt2tzsq8ef5h.png"
    },
    {
      "id": "w15",
      "cat": "步枪",
      "name": "悍狼",
      "img": "https://patchwiki.biligame.com/images/valorant/d/d7/c4eku93vu3k6n873m9hgsj5vx342v7j.png"
    },
    {
      "id": "w16",
      "cat": "狙击枪",
      "name": "飞将",
      "img": "https://patchwiki.biligame.com/images/valorant/4/40/hrukczmi3nk1xe5rik5izm1xc9hshin.png"
    },
    {
      "id": "w17",
      "cat": "狙击枪",
      "name": "莽侠",
      "img": "https://patchwiki.biligame.com/images/valorant/f/f1/1ijes0wphndgiap2lj22qy0rixj7kol.png"
    },
    {
      "id": "w18",
      "cat": "狙击枪",
      "name": "冥驹",
      "img": "https://patchwiki.biligame.com/images/valorant/f/f5/iq6ihiyn3ieuv6v8dxhc9q89qi8jq0t.png"
    },
    {
      "id": "w19",
      "cat": "机枪",
      "name": "战神",
      "img": "https://patchwiki.biligame.com/images/valorant/4/4b/57g16yecpbpclhnnb5of2iq4jpp4qqu.png"
    },
    {
      "id": "w20",
      "cat": "机枪",
      "name": "奥丁",
      "img": "https://patchwiki.biligame.com/images/valorant/8/85/5qudc39f6wdvx14ty3zlqt7s7g4ubmy.png"
    },
    {
      "id": "w21",
      "cat": "近战",
      "name": "军刀",
      "img": "https://patchwiki.biligame.com/images/valorant/0/05/csimyjjxqxan72cu1rw7p9u3c2szr6u.png"
    }
  ],
  "skinrank": {
    "w1": [
      {
        "n": "紫阙金琅",
        "tier": "尊爵 · 1290 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/18/origin_6624212_1791362.png",
        "note": "第 1 名 · 9.15 分 · 4347 人评分"
      },
      {
        "n": "堕天遗武",
        "tier": "尊爵 · 1290 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/19/origin_6095400_1793083.png",
        "note": "第 13 名 · 8.56 分 · 2673 人评分"
      },
      {
        "n": "墨武",
        "tier": "究極 · 1790 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2026/08/06/origin_6624212_3746401.png",
        "note": "第 111 名 · 7.36 分 · 810 人评分"
      },
      {
        "n": "全息波普2.0",
        "tier": "限定 · 1590 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2026/01/27/origin_1912974_1870675.png",
        "note": "第 118 名 · 7.33 分 · 789 人评分"
      },
      {
        "n": "源能者危机001",
        "tier": "尊爵 · 1290 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/16/origin_6095400_1788233.png",
        "note": "第 120 名 · 7.33 分 · 618 人评分"
      },
      {
        "n": "浪漫雪国",
        "tier": "奢華 · 890 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/22/origin_1912509_1797630.png",
        "note": "第 145 名 · 7.03 分 · 834 人评分"
      },
      {
        "n": "神罚",
        "tier": "精選 · 590 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/16/origin_6095400_1787901.png",
        "note": "第 151 名 · 7.01 分 · 378 人评分"
      },
      {
        "n": "冰点凝冻",
        "tier": "尊爵 · 1290 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/22/origin_1912509_1797727.png",
        "note": "第 165 名 · 6.8 分 · 312 人评分"
      },
      {
        "n": "万铀引力辐爆者",
        "tier": "尊爵 · 1290 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/17/origin_1915715_1790150.png",
        "note": "第 167 名 · 6.83 分 · 297 人评分"
      },
      {
        "n": "红鳞松叶",
        "tier": "奢華 · 890 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/16/origin_6095400_1788210.png",
        "note": "第 219 名 · 6.21 分 · 234 人评分"
      },
      {
        "n": "晶态集成",
        "tier": "精選 · 590 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2026/05/06/origin_3845393_2058486.png",
        "note": "第 229 名 · 6.13 分 · 90 人评分"
      },
      {
        "n": "黑市",
        "tier": "尊爵 · 1290 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2026/04/15/origin_6624212_2017634.png",
        "note": "第 264 名 · 5.67 分 · 126 人评分"
      },
      {
        "n": "无畏契约GO！第二卷",
        "tier": "尊爵 · 1290 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2026/08/11/origin_6624212_3755372.png",
        "note": "第 295 名 · 5.41 分 · 51 人评分"
      },
      {
        "n": "白日幻梦",
        "tier": "精選 · 590 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2023/08/09/origin_6095400_138260.png",
        "note": "第 296 名 · 5.43 分 · 42 人评分"
      },
      {
        "n": "涂鸦艺廊",
        "tier": "精選 · 590 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/17/origin_1915715_1790252.png",
        "note": "第 305 名 · 5.26 分 · 60 人评分"
      },
      {
        "n": "樱花",
        "tier": "奢華 · 890 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/17/origin_1915715_1790266.png",
        "note": "第 330 名 · 5.05 分 · 60 人评分"
      },
      {
        "n": "橙色疾影",
        "tier": "精選 · 590 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2024/07/10/origin_1913563_814527.png",
        "note": "第 355 名 · 4.91 分 · 33 人评分"
      },
      {
        "n": "琉璃幻梦",
        "tier": "精選 · 590 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/16/origin_6095400_1787812.png",
        "note": "第 366 名 · 4.82 分 · 54 人评分"
      },
      {
        "n": "寒冬兵器",
        "tier": "奢華 · 890 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/17/origin_1915715_1790258.png",
        "note": "第 456 名 · 4 分 · 54 人评分"
      },
      {
        "n": "无垠星环",
        "tier": "尊爵 · 1290 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/17/origin_1915715_1790082.png",
        "note": "第 466 名 · 3.85 分 · 126 人评分"
      },
      {
        "n": "赛博迷城",
        "tier": "尊爵 · 1290 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2026/06/03/origin_6624212_2126995.png",
        "note": "第 481 名 · 3.69 分 · 96 人评分"
      },
      {
        "n": "天籁之钢",
        "tier": "奢華",
        "img": "https://img1b.gamersky.com/new/recommend/2026/06/22/origin_2972974_2180623.png",
        "note": "新上架 · 10 分 · 暂无排名 · 上线 2024/01/02"
      },
      {
        "n": "超能冲撞",
        "tier": "精選",
        "img": "https://img1b.gamersky.com/new/recommend/2026/06/22/origin_2972974_2180612.png",
        "note": "新上架 · 10 分 · 暂无排名 · 上线 2024/01/02"
      },
      {
        "n": "烈火狂鲨",
        "tier": "精選",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/22/origin_1912509_1797622.png",
        "note": "新上架 · 10 分 · 暂无排名 · 上线 2024/01/02"
      },
      {
        "n": "金鸾之翼",
        "tier": "精選",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/19/origin_6095400_1793336.png",
        "note": "新上架 · 10 分 · 暂无排名 · 上线 2024/01/02"
      },
      {
        "n": "王国工设",
        "tier": "奢華",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/17/origin_1915715_1790263.png",
        "note": "新上架 · 8.44 分 · 暂无排名 · 上线 2024/01/02"
      },
      {
        "n": "缚魔武器",
        "tier": "奢華",
        "img": "https://img1b.gamersky.com/new/recommend/2023/04/25/origin_1913489_63584.png",
        "note": "新上架 · 7.65 分 · 暂无排名 · 上线 2026/09/21"
      },
      {
        "n": "逐光",
        "tier": "奢華",
        "img": "https://img1b.gamersky.com/new/recommend/2026/08/06/origin_6624212_3746361.png",
        "note": "新上架 · 7.33 分 · 暂无排名 · 上线 2024/01/02"
      },
      {
        "n": "许愿星砂",
        "tier": "精選",
        "img": "https://img1b.gamersky.com/new/recommend/2026/04/08/origin_3845393_2004183.png",
        "note": "新上架 · 7.2 分 · 暂无排名 · 上线 2024/01/02"
      },
      {
        "n": "金鸾之翼（2）",
        "tier": "精選",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/19/origin_6095400_1793359.png",
        "note": "新上架 · 6.67 分 · 暂无排名 · 上线 2024/01/02"
      },
      {
        "n": "激流先锋",
        "tier": "精選",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/31/origin_1910132_1812795.png",
        "note": "新上架 · 6.53 分 · 暂无排名 · 上线 2024/01/02"
      }
    ],
    "w2": [
      {
        "n": "归零者",
        "tier": "限定 · 1590 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2026/06/08/origin_3845393_2139885.png",
        "note": "第 14 名 · 8.57 分 · 978 人评分"
      },
      {
        "n": "光明哨兵//2.0",
        "tier": "限定 · 1590 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2026/04/07/origin_6624212_2001726.png",
        "note": "第 51 名 · 7.96 分 · 579 人评分"
      },
      {
        "n": "海洋之星",
        "tier": "尊爵 · 1290 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2026/09/08/origin_6624212_4800720.png",
        "note": "第 53 名 · 8.04 分 · 408 人评分"
      },
      {
        "n": "盖亚的复仇2.0",
        "tier": "尊爵 · 1290 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2026/05/26/origin_6624212_2107581.png",
        "note": "第 133 名 · 7.25 分 · 327 人评分"
      },
      {
        "n": "般若假面",
        "tier": "尊爵 · 1290 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2026/06/23/origin_6624212_2182113.png",
        "note": "第 200 名 · 6.4 分 · 195 人评分"
      },
      {
        "n": "汪牌特工",
        "tier": "奢華 · 890 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2026/06/12/origin_2972974_2151732.png",
        "note": "第 209 名 · 6.28 分 · 108 人评分"
      },
      {
        "n": "异彩晶棱II",
        "tier": "精選 · 590 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/17/origin_1915715_1790271.png",
        "note": "第 254 名 · 5.82 分 · 171 人评分"
      },
      {
        "n": "虎魄春明",
        "tier": "奢華 · 890 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/16/origin_6095400_1788241.png",
        "note": "第 290 名 · 5.38 分 · 123 人评分"
      },
      {
        "n": "炽鳞巡游",
        "tier": "尊爵 · 1290 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2026/03/03/origin_6624212_1931328.png",
        "note": "第 333 名 · 4.97 分 · 537 人评分"
      },
      {
        "n": "废土",
        "tier": "奢華 · 890 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/17/origin_1915715_1790280.png",
        "note": "第 390 名 · 4.62 分 · 123 人评分"
      },
      {
        "n": "铬金引擎",
        "tier": "奢華 · 890 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2026/04/23/origin_6624212_2034157.png",
        "note": "第 447 名 · 4.13 分 · 90 人评分"
      },
      {
        "n": "涂鸦伙伴",
        "tier": "尊爵 · 1290 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2026/07/28/origin_6624212_3113479.png",
        "note": "第 496 名 · 3.47 分 · 90 人评分"
      },
      {
        "n": "质感轻奢",
        "tier": "精選",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/18/origin_6624212_1791324.png",
        "note": "新上架 · 9.6 分 · 暂无排名 · 上线 2024/01/02"
      },
      {
        "n": "哥特废墟",
        "tier": "奢華",
        "img": "https://img1b.gamersky.com/new/recommend/2026/06/22/origin_2972974_2180628.png",
        "note": "新上架 · 8.4 分 · 暂无排名 · 上线 2024/01/02"
      },
      {
        "n": "虫巢心智",
        "tier": "奢華",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/22/origin_1912509_1797608.png",
        "note": "新上架 · 8.4 分 · 暂无排名 · 上线 2024/01/02"
      },
      {
        "n": "创世纪",
        "tier": "奢華",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/19/origin_6095400_1793313.png",
        "note": "新上架 · 8.11 分 · 暂无排名 · 上线 2024/01/02"
      },
      {
        "n": "转换色调",
        "tier": "精選",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/22/origin_1912509_1797586.png",
        "note": "新上架 · 8 分 · 暂无排名 · 上线 2024/01/02"
      },
      {
        "n": "喷漆涂鸦",
        "tier": "精選",
        "img": "https://img1b.gamersky.com/new/recommend/2026/06/22/origin_2972974_2180654.png",
        "note": "新上架 · 7.7 分 · 暂无排名 · 上线 2024/01/02"
      },
      {
        "n": "符文之石",
        "tier": "精選",
        "img": "https://img1b.gamersky.com/new/recommend/2026/06/11/origin_2972974_2148552.png",
        "note": "新上架 · 7.33 分 · 暂无排名 · 上线 2024/01/02"
      },
      {
        "n": "弧光异彩",
        "tier": "奢華",
        "img": "https://img1b.gamersky.com/new/recommend/2023/08/30/origin_3845393_167935.png",
        "note": "新上架 · 6 分 · 暂无排名 · 上线 2026/11/26"
      },
      {
        "n": "金属浪潮",
        "tier": "奢華",
        "img": "https://img1b.gamersky.com/new/recommend/2026/08/06/origin_6624212_3746342.png",
        "note": "新上架 · 4.67 分 · 暂无排名 · 上线 2024/01/02"
      }
    ],
    "w3": [
      {
        "n": "全息波普",
        "tier": "限定 · 1590 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/18/origin_6624212_1791720.png",
        "note": "第 6 名 · 8.83 分 · 4989 人评分"
      },
      {
        "n": "紫阙金琅//2.0",
        "tier": "尊爵 · 1290 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/19/origin_6095400_1793106.png",
        "note": "第 58 名 · 7.95 分 · 1392 人评分"
      },
      {
        "n": "光息飘移",
        "tier": "尊爵 · 1290 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2026/01/15/origin_1912509_1842507.png",
        "note": "第 112 名 · 7.42 分 · 777 人评分"
      },
      {
        "n": "天界神兵2.0",
        "tier": "尊爵 · 1290 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2026/06/16/origin_2972974_2162824.png",
        "note": "第 128 名 · 7.2 分 · 672 人评分"
      },
      {
        "n": "极速光追",
        "tier": "限定 · 1590 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/21/origin_6624212_1796290.png",
        "note": "第 137 名 · 7.09 分 · 564 人评分"
      },
      {
        "n": "狂沙噬天",
        "tier": "尊爵 · 1290 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/22/origin_1912509_1797549.png",
        "note": "第 149 名 · 6.95 分 · 618 人评分"
      },
      {
        "n": "手工达人",
        "tier": "奢華 · 890 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2026/02/09/origin_6624212_1899480.png",
        "note": "第 158 名 · 6.94 分 · 597 人评分"
      },
      {
        "n": "起源",
        "tier": "尊爵 · 1290 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/17/origin_1915715_1789636.png",
        "note": "第 171 名 · 6.74 分 · 375 人评分"
      },
      {
        "n": "砰砰特攻队",
        "tier": "限定 · 1590 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/21/origin_6624212_1796332.png",
        "note": "第 226 名 · 6.11 分 · 306 人评分"
      },
      {
        "n": "赤影天骁",
        "tier": "限定 · 1690 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2026/02/16/origin_3845393_1910081.png",
        "note": "第 231 名 · 5.95 分 · 546 人评分"
      },
      {
        "n": "极地热播",
        "tier": "奢華 · 890 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2026/08/06/origin_6624212_3746381.png",
        "note": "第 238 名 · 6 分 · 78 人评分"
      },
      {
        "n": "海洋旅者",
        "tier": "奢華 · 890 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2026/09/08/origin_6624212_4800704.png",
        "note": "第 239 名 · 6 分 · 42 人评分"
      },
      {
        "n": "青瓷龙韵",
        "tier": "尊爵 · 1290 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/22/origin_1912509_1797750.png",
        "note": "第 260 名 · 5.74 分 · 393 人评分"
      },
      {
        "n": "巨神铁甲",
        "tier": "奢華 · 890 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/18/origin_6624212_1791335.png",
        "note": "第 291 名 · 5.44 分 · 114 人评分"
      },
      {
        "n": "泰坦兵器",
        "tier": "奢華 · 890 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/16/origin_6095400_1788013.png",
        "note": "第 344 名 · 5 分 · 99 人评分"
      },
      {
        "n": "冥铁骑士团",
        "tier": "奢華 · 890 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2026/07/01/origin_6624212_2198384.png",
        "note": "第 382 名 · 4.74 分 · 57 人评分"
      },
      {
        "n": "炫彩澎湃",
        "tier": "精選 · 590 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/18/origin_6624212_1791224.png",
        "note": "第 437 名 · 4.24 分 · 60 人评分"
      },
      {
        "n": "漫天彩霞",
        "tier": "奢華 · 890 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/18/origin_6624212_1791230.png",
        "note": "第 469 名 · 3.79 分 · 90 人评分"
      },
      {
        "n": "炽红快攻",
        "tier": "精選 · 590 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/18/origin_6624212_1791199.png",
        "note": "第 470 名 · 3.78 分 · 63 人评分"
      },
      {
        "n": "金角生辉",
        "tier": "尊爵 · 1290 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/18/origin_6624212_1791755.png",
        "note": "第 495 名 · 3.47 分 · 129 人评分"
      },
      {
        "n": "异形猎人",
        "tier": "尊爵 · 1290 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2026/01/06/origin_1912972_1821719.png",
        "note": "第 499 名 · 3.4 分 · 180 人评分"
      },
      {
        "n": "晴空飞猪",
        "tier": "精選",
        "img": "https://img1b.gamersky.com/new/recommend/2026/02/02/origin_3845393_1884691.png",
        "note": "新上架 · 8 分 · 暂无排名 · 上线 2024/01/02"
      },
      {
        "n": "心动马力",
        "tier": "精選",
        "img": "https://img1b.gamersky.com/new/recommend/2026/03/03/origin_6624212_1931070.png",
        "note": "新上架 · 7.54 分 · 暂无排名 · 上线 2024/01/02"
      },
      {
        "n": "灵狐魅影",
        "tier": "精選",
        "img": "https://img1b.gamersky.com/new/recommend/2026/09/21/origin_6624212_4829707.png",
        "note": "新上架 · 7.33 分 · 暂无排名 · 上线 2024/01/02"
      },
      {
        "n": "质感轻奢",
        "tier": "精選",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/18/origin_6624212_1791325.png",
        "note": "新上架 · 7 分 · 暂无排名 · 上线 2024/01/02"
      },
      {
        "n": "809特遣队",
        "tier": "奢華",
        "img": "https://img1b.gamersky.com/new/recommend/2026/04/08/origin_3845393_2004177.png",
        "note": "新上架 · 6 分 · 暂无排名 · 上线 2024/01/02"
      },
      {
        "n": "特战队：眼镜蛇",
        "tier": "精選",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/22/origin_1912509_1797599.png",
        "note": "新上架 · 6 分 · 暂无排名 · 上线 2024/01/02"
      },
      {
        "n": "萌彩剪影",
        "tier": "精選",
        "img": "https://img1b.gamersky.com/new/recommend/2023/10/27/origin_4755670_247193.png",
        "note": "新上架 · 0 分 · 暂无排名 · 上线 2026/11/26"
      }
    ],
    "w4": [
      {
        "n": "天界神兵",
        "tier": "尊爵 · 1290 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/18/origin_6624212_1791416.png",
        "note": "第 16 名 · 8.46 分 · 6423 人评分"
      },
      {
        "n": "耀鳞威龙",
        "tier": "尊爵 · 1290 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2026/02/02/origin_3845393_1884659.png",
        "note": "第 19 名 · 8.41 分 · 7380 人评分"
      },
      {
        "n": "盖亚的复仇",
        "tier": "尊爵 · 1290 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/19/origin_6095400_1792805.png",
        "note": "第 73 名 · 7.68 分 · 2025 人评分"
      },
      {
        "n": "艾沃莉的梦之翼",
        "tier": "究極 · 1790 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/26/origin_1912972_1803833.png",
        "note": "第 74 名 · 7.73 分 · 1980 人评分"
      },
      {
        "n": "盖世英雄",
        "tier": "尊爵 · 1290 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2026/01/20/origin_7239965_1854544.png",
        "note": "第 75 名 · 7.74 分 · 1734 人评分"
      },
      {
        "n": "奇幻朋克",
        "tier": "尊爵 · 1290 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/17/origin_1915715_1790188.png",
        "note": "第 77 名 · 7.7 分 · 1266 人评分"
      },
      {
        "n": "冥府敕令",
        "tier": "限定 · 1590 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2026/08/27/origin_6624212_4562947.png",
        "note": "第 80 名 · 7.65 分 · 660 人评分"
      },
      {
        "n": "破败军械",
        "tier": "限定 · 1590 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2026/07/20/origin_6624212_2963206.png",
        "note": "第 88 名 · 7.62 分 · 1131 人评分"
      },
      {
        "n": "炽羽天袭",
        "tier": "限定 · 1590 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2026/11/09/origin_1911340_9369376.png",
        "note": "第 92 名 · 7.64 分 · 354 人评分"
      },
      {
        "n": "沙场老兵",
        "tier": "精選 · 590 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/21/origin_6624212_1796274.png",
        "note": "第 188 名 · 6.51 分 · 264 人评分"
      },
      {
        "n": "噬影者",
        "tier": "限定 · 1590 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2025/03/03/origin_7239965_1203141.png",
        "note": "第 210 名 · 6.29 分 · 63 人评分"
      },
      {
        "n": "幻灵九尾",
        "tier": "限定 · 1690 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2026/05/22/origin_6624212_2098019.png",
        "note": "第 232 名 · 6.01 分 · 411 人评分"
      },
      {
        "n": "极客星喵",
        "tier": "奢華 · 890 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2026/04/08/origin_3845393_2004202.png",
        "note": "第 236 名 · 6.03 分 · 186 人评分"
      },
      {
        "n": "异彩晶棱",
        "tier": "奢華 · 890 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/16/origin_6095400_1787986.png",
        "note": "第 248 名 · 5.91 分 · 201 人评分"
      },
      {
        "n": "侦察力量",
        "tier": "尊爵 · 1290 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/18/origin_6624212_1791598.png",
        "note": "第 263 名 · 5.7 分 · 279 人评分"
      },
      {
        "n": "水晶誓约",
        "tier": "限定 · 1590 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2026/02/12/origin_6624212_1903676.png",
        "note": "第 307 名 · 5.23 分 · 1347 人评分"
      },
      {
        "n": "星航勇进",
        "tier": "精選 · 590 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/18/origin_6624212_1791207.png",
        "note": "第 313 名 · 5.2 分 · 78 人评分"
      },
      {
        "n": "合金突袭",
        "tier": "精選 · 590 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/16/origin_6095400_1787739.png",
        "note": "第 364 名 · 4.76 分 · 66 人评分"
      },
      {
        "n": "魄月玄兔",
        "tier": "奢華 · 890 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/19/origin_6095400_1793097.png",
        "note": "第 365 名 · 4.8 分 · 63 人评分"
      },
      {
        "n": "灵魂冲击",
        "tier": "尊爵 · 1290 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/22/origin_1912509_1797699.png",
        "note": "第 400 名 · 4.54 分 · 129 人评分"
      },
      {
        "n": "冬季仙境",
        "tier": "奢華 · 890 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/23/origin_6624212_1799370.png",
        "note": "第 413 名 · 4.4 分 · 78 人评分"
      },
      {
        "n": "无畏契约第一卷",
        "tier": "尊爵 · 1290 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/17/origin_1915715_1790243.png",
        "note": "第 446 名 · 4.06 分 · 108 人评分"
      },
      {
        "n": "无人之境",
        "tier": "尊爵 · 1290 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/17/origin_1915715_1790219.png",
        "note": "第 454 名 · 4.05 分 · 126 人评分"
      },
      {
        "n": "星光漫游",
        "tier": "精選",
        "img": "https://img1b.gamersky.com/new/recommend/2026/06/11/origin_2972974_2148530.png",
        "note": "新上架 · 9.5 分 · 暂无排名 · 上线 2024/01/02"
      },
      {
        "n": "2026无畏巡回",
        "tier": "精選",
        "img": "https://img1b.gamersky.com/new/recommend/2026/04/28/origin_3845393_2043325.png",
        "note": "新上架 · 9.34 分 · 暂无排名 · 上线 2024/01/02"
      },
      {
        "n": "本色混搭",
        "tier": "精選",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/18/origin_6624212_1791239.png",
        "note": "新上架 · 8.67 分 · 暂无排名 · 上线 2024/01/02"
      },
      {
        "n": "匠心瓷绘",
        "tier": "奢華",
        "img": "https://img1b.gamersky.com/new/recommend/2026/02/02/origin_3845393_1884705.png",
        "note": "新上架 · 8.3 分 · 暂无排名 · 上线 2024/01/02"
      },
      {
        "n": "太阳之石",
        "tier": "奢華",
        "img": "https://img1b.gamersky.com/new/recommend/2026/06/22/origin_2972974_2180640.png",
        "note": "新上架 · 8.2 分 · 暂无排名 · 上线 2024/01/02"
      },
      {
        "n": "迷邃海渊",
        "tier": "精選",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/22/origin_1912509_1797616.png",
        "note": "新上架 · 7.33 分 · 暂无排名 · 上线 2024/01/02"
      },
      {
        "n": "战火前哨",
        "tier": "精選",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/22/origin_1912509_1797629.png",
        "note": "新上架 · 7.25 分 · 暂无排名 · 上线 2024/01/02"
      },
      {
        "n": "凌云天纵",
        "tier": "精選",
        "img": "https://img1b.gamersky.com/new/recommend/2026/08/06/origin_6624212_3746329.png",
        "note": "新上架 · 6 分 · 暂无排名 · 上线 2024/01/02"
      },
      {
        "n": "喷火式",
        "tier": "精選",
        "img": "https://img1b.gamersky.com/new/recommend/2026/04/08/origin_3845393_2004197.png",
        "note": "新上架 · 5.67 分 · 暂无排名 · 上线 2024/01/02"
      },
      {
        "n": "狼人猎手",
        "tier": "奢華",
        "img": "https://img1b.gamersky.com/new/recommend/2026/06/22/origin_2972974_2180647.png",
        "note": "新上架 · 4.67 分 · 暂无排名 · 上线 2024/01/02"
      },
      {
        "n": "胡桃狂想",
        "tier": "精選",
        "img": "https://img1b.gamersky.com/new/recommend/2023/10/27/origin_4755670_247190.png",
        "note": "新上架 · 0 分 · 暂无排名 · 上线 2026/11/26"
      }
    ],
    "w5": [
      {
        "n": "奇幻派对",
        "tier": "奢華 · 890 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2026/09/22/origin_1911340_4832154.png",
        "note": "第 22 名 · 8.38 分 · 444 人评分"
      },
      {
        "n": "决胜时刻",
        "tier": "尊爵 · 1290 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2026/07/09/origin_6624212_2758715.png",
        "note": "第 160 名 · 6.86 分 · 468 人评分"
      }
    ],
    "w6": [
      {
        "n": "奇点",
        "tier": "限定 · 1590 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2026/02/22/origin_6624212_1917920.png",
        "note": "第 2 名 · 9.08 分 · 7197 人评分"
      },
      {
        "n": "离子武器",
        "tier": "尊爵 · 1290 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/19/origin_6095400_1792917.png",
        "note": "第 12 名 · 8.58 分 · 4098 人评分"
      },
      {
        "n": "千灵华绽",
        "tier": "限定 · 1590 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2026/08/12/origin_6624212_3757824.png",
        "note": "第 21 名 · 8.38 分 · 1737 人评分"
      },
      {
        "n": "掠影",
        "tier": "尊爵 · 1290 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2023/02/28/origin_5208789_35389.png",
        "note": "第 52 名 · 8.02 分 · 567 人评分"
      },
      {
        "n": "毁灭骑士",
        "tier": "限定 · 1590 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2024/10/23/origin_1915721_1011775.png",
        "note": "第 54 名 · 8.02 分 · 291 人评分"
      },
      {
        "n": "奇幻朋克//2.0",
        "tier": "尊爵 · 1290 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2023/02/28/origin_5208789_35354.png",
        "note": "第 139 名 · 7.11 分 · 9 人评分"
      },
      {
        "n": "光明哨兵",
        "tier": "限定 · 1590 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/21/origin_6624212_1796377.png",
        "note": "第 184 名 · 6.53 分 · 666 人评分"
      },
      {
        "n": "双城之战",
        "tier": "限定 · 1590 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2026/03/10/origin_6624212_1943087.png",
        "note": "第 191 名 · 6.44 分 · 2280 人评分"
      },
      {
        "n": "创·纪元",
        "tier": "限定 · 1690 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2026/03/30/origin_6624212_1980952.png",
        "note": "第 206 名 · 6.31 分 · 516 人评分"
      },
      {
        "n": "781-A协议",
        "tier": "究極 · 1790 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/19/origin_6095400_1793020.png",
        "note": "第 216 名 · 6.2 分 · 396 人评分"
      },
      {
        "n": "醒狮",
        "tier": "限定 · 1690 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/18/origin_6624212_1791664.png",
        "note": "第 243 名 · 5.85 分 · 738 人评分"
      },
      {
        "n": "偃月苍龙",
        "tier": "限定 · 1590 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/19/origin_6095400_1793616.png",
        "note": "第 297 名 · 5.3 分 · 318 人评分"
      },
      {
        "n": "狂翼掠空",
        "tier": "奢華 · 890 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2026/07/15/origin_6624212_2926047.png",
        "note": "第 302 名 · 5.28 分 · 108 人评分"
      },
      {
        "n": "怒海惊澜",
        "tier": "限定 · 1590 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/19/origin_6095400_1793847.png",
        "note": "第 322 名 · 5.15 分 · 1194 人评分"
      },
      {
        "n": "超限推进",
        "tier": "限定 · 1690 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/19/origin_6095400_1793122.png",
        "note": "第 334 名 · 5 分 · 435 人评分"
      },
      {
        "n": "极简主义",
        "tier": "奢華 · 890 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2026/03/26/origin_3845393_1970584.png",
        "note": "第 340 名 · 5 分 · 129 人评分"
      },
      {
        "n": "皓月幽森",
        "tier": "奢華 · 890 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/18/origin_6624212_1791212.png",
        "note": "第 377 名 · 4.67 分 · 69 人评分"
      },
      {
        "n": "异彩晶棱II",
        "tier": "精選 · 590 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/17/origin_1915715_1790273.png",
        "note": "第 403 名 · 4.5 分 · 69 人评分"
      },
      {
        "n": "多边形",
        "tier": "精選 · 590 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/18/origin_6624212_1791331.png",
        "note": "第 417 名 · 4.44 分 · 66 人评分"
      },
      {
        "n": "废土",
        "tier": "奢華 · 890 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/17/origin_1915715_1790278.png",
        "note": "第 434 名 · 4.23 分 · 87 人评分"
      },
      {
        "n": "金纹世家",
        "tier": "奢華 · 890 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/18/origin_6624212_1791219.png",
        "note": "第 449 名 · 4.1 分 · 63 人评分"
      },
      {
        "n": "猩红猛兽",
        "tier": "尊爵 · 1290 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/22/origin_1912509_1797688.png",
        "note": "第 477 名 · 3.69 分 · 234 人评分"
      },
      {
        "n": "樱花",
        "tier": "奢華 · 890 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/17/origin_1915715_1790267.png",
        "note": "第 482 名 · 3.67 分 · 96 人评分"
      },
      {
        "n": "迷邃星云",
        "tier": "尊爵 · 1290 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/17/origin_1915715_1790235.png",
        "note": "第 489 名 · 3.55 分 · 162 人评分"
      },
      {
        "n": "源晶工程",
        "tier": "奢華",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/18/origin_6624212_1791234.png",
        "note": "新上架 · 8.25 分 · 暂无排名 · 上线 2024/01/02"
      },
      {
        "n": "霓帧牛蛙",
        "tier": "精選",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/22/origin_1912509_1797624.png",
        "note": "新上架 · 8 分 · 暂无排名 · 上线 2024/01/02"
      },
      {
        "n": "真皮沙发",
        "tier": "精選",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/22/origin_1912509_1797612.png",
        "note": "新上架 · 8 分 · 暂无排名 · 上线 2024/01/02"
      },
      {
        "n": "激流先锋",
        "tier": "精選",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/19/origin_6095400_1792886.png",
        "note": "新上架 · 8 分 · 暂无排名 · 上线 2024/01/02"
      },
      {
        "n": "虹光荆棘",
        "tier": "奢華",
        "img": "https://img1b.gamersky.com/new/recommend/2026/06/11/origin_2972974_2148524.png",
        "note": "新上架 · 7.71 分 · 暂无排名 · 上线 2024/01/02"
      },
      {
        "n": "小怪兽",
        "tier": "精選",
        "img": "https://img1b.gamersky.com/new/recommend/2026/09/20/origin_6624212_4827988.png",
        "note": "新上架 · 7.33 分 · 暂无排名 · 上线 2024/01/02"
      },
      {
        "n": "赛博奇兵",
        "tier": "奢華",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/22/origin_1912509_1797605.png",
        "note": "新上架 · 7.33 分 · 暂无排名 · 上线 2024/01/02"
      },
      {
        "n": "午夜荧光",
        "tier": "精選",
        "img": "https://img1b.gamersky.com/new/recommend/2026/08/06/origin_6624212_3746328.png",
        "note": "新上架 · 7 分 · 暂无排名 · 上线 2024/01/02"
      },
      {
        "n": "沙尘幻旅",
        "tier": "奢華",
        "img": "https://img1b.gamersky.com/new/recommend/2023/10/27/origin_4755670_247217.png",
        "note": "新上架 · 2 分 · 暂无排名 · 上线 2026/11/26"
      }
    ],
    "w7": [
      {
        "n": "天界神兵",
        "tier": "尊爵 · 1290 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/18/origin_6624212_1791461.png",
        "note": "第 37 名 · 8.14 分 · 2478 人评分"
      },
      {
        "n": "光息飘移",
        "tier": "尊爵 · 1290 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2026/01/15/origin_1912509_1842495.png",
        "note": "第 45 名 · 8.04 分 · 2577 人评分"
      },
      {
        "n": "极速光追",
        "tier": "限定 · 1590 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/21/origin_6624212_1796296.png",
        "note": "第 99 名 · 7.52 分 · 666 人评分"
      },
      {
        "n": "噬影者",
        "tier": "限定 · 1590 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2025/03/03/origin_7239965_1203137.png",
        "note": "第 181 名 · 6.6 分 · 90 人评分"
      },
      {
        "n": "汪牌特工",
        "tier": "奢華 · 890 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2026/06/12/origin_2972974_2151736.png",
        "note": "第 252 名 · 5.82 分 · 195 人评分"
      },
      {
        "n": "炽鳞巡游",
        "tier": "尊爵 · 1290 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2026/03/03/origin_6624212_1931346.png",
        "note": "第 259 名 · 5.67 分 · 465 人评分"
      },
      {
        "n": "橙色疾影",
        "tier": "精選 · 590 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2024/04/17/origin_8204994_648141.png",
        "note": "第 293 名 · 5.41 分 · 81 人评分"
      },
      {
        "n": "炫彩澎湃",
        "tier": "精選 · 590 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/18/origin_6624212_1791221.png",
        "note": "第 373 名 · 4.67 分 · 87 人评分"
      },
      {
        "n": "异彩晶棱II",
        "tier": "精選 · 590 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/17/origin_1915715_1790274.png",
        "note": "第 415 名 · 4.43 分 · 72 人评分"
      },
      {
        "n": "皓月幽森",
        "tier": "奢華 · 890 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/18/origin_6624212_1791211.png",
        "note": "第 448 名 · 4.1 分 · 66 人评分"
      },
      {
        "n": "樱花",
        "tier": "奢華 · 890 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/17/origin_1915715_1790265.png",
        "note": "第 461 名 · 3.91 分 · 69 人评分"
      },
      {
        "n": "金纹世家",
        "tier": "奢華 · 890 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/18/origin_6624212_1791216.png",
        "note": "第 462 名 · 3.9 分 · 66 人评分"
      },
      {
        "n": "涂鸦伙伴",
        "tier": "尊爵 · 1290 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2026/07/28/origin_6624212_3113620.png",
        "note": "第 504 名 · 3.41 分 · 102 人评分"
      },
      {
        "n": "无人之境",
        "tier": "尊爵 · 1290 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/17/origin_1915715_1790210.png",
        "note": "第 505 名 · 3.25 分 · 156 人评分"
      },
      {
        "n": "赛博奇兵",
        "tier": "奢華",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/22/origin_1912509_1797604.png",
        "note": "新上架 · 9 分 · 暂无排名 · 上线 2024/01/02"
      },
      {
        "n": "铁甲骑兵",
        "tier": "奢華",
        "img": "https://img1b.gamersky.com/new/recommend/2026/06/11/origin_2972974_2148513.png",
        "note": "新上架 · 8.89 分 · 暂无排名 · 上线 2024/01/02"
      },
      {
        "n": "激流先锋",
        "tier": "精選",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/19/origin_6095400_1793093.png",
        "note": "新上架 · 8.8 分 · 暂无排名 · 上线 2024/01/02"
      },
      {
        "n": "许愿星砂",
        "tier": "精選",
        "img": "https://img1b.gamersky.com/new/recommend/2026/04/08/origin_3845393_2004179.png",
        "note": "新上架 · 7.56 分 · 暂无排名 · 上线 2024/01/02"
      },
      {
        "n": "迷邃海渊",
        "tier": "精選",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/22/origin_1912509_1797617.png",
        "note": "新上架 · 7.33 分 · 暂无排名 · 上线 2024/01/02"
      },
      {
        "n": "灵狐魅影",
        "tier": "精選",
        "img": "https://img1b.gamersky.com/new/recommend/2026/09/21/origin_6624212_4829706.png",
        "note": "新上架 · 7.2 分 · 暂无排名 · 上线 2024/01/02"
      },
      {
        "n": "狼人猎手",
        "tier": "奢華",
        "img": "https://img1b.gamersky.com/new/recommend/2026/06/22/origin_2972974_2180646.png",
        "note": "新上架 · 6.8 分 · 暂无排名 · 上线 2024/01/02"
      },
      {
        "n": "午夜荧光",
        "tier": "精選",
        "img": "https://img1b.gamersky.com/new/recommend/2026/08/06/origin_6624212_3746321.png",
        "note": "新上架 · 6 分 · 暂无排名 · 上线 2024/01/02"
      },
      {
        "n": "烈火狂鲨",
        "tier": "精選",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/22/origin_1912509_1797620.png",
        "note": "新上架 · 6 分 · 暂无排名 · 上线 2024/01/02"
      },
      {
        "n": "真皮沙发",
        "tier": "精選",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/22/origin_1912509_1797613.png",
        "note": "新上架 · 6 分 · 暂无排名 · 上线 2024/01/02"
      },
      {
        "n": "胡桃狂想",
        "tier": "精選",
        "img": "https://img1b.gamersky.com/new/recommend/2023/10/27/origin_4755670_247208.png",
        "note": "新上架 · 0 分 · 暂无排名 · 上线 2026/11/26"
      }
    ],
    "w8": [
      {
        "n": "艾沃莉的梦之翼",
        "tier": "究極 · 1790 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/26/origin_1912972_1803825.png",
        "note": "第 46 名 · 8.0 分 · 2430 人评分"
      },
      {
        "n": "光明哨兵//2.0",
        "tier": "限定 · 1590 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2026/04/07/origin_6624212_2001734.png",
        "note": "第 47 名 · 8.01 分 · 2295 人评分"
      },
      {
        "n": "紫阙金琅",
        "tier": "尊爵 · 1290 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/18/origin_6624212_1791378.png",
        "note": "第 49 名 · 8.01 分 · 1917 人评分"
      },
      {
        "n": "奇点",
        "tier": "限定 · 1590 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2026/02/22/origin_6624212_1917912.png",
        "note": "第 126 名 · 7.15 分 · 804 人评分"
      },
      {
        "n": "781-A协议",
        "tier": "究極 · 1790 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/19/origin_6095400_1793016.png",
        "note": "第 127 名 · 7.23 分 · 729 人评分"
      },
      {
        "n": "堕天遗武",
        "tier": "尊爵 · 1290 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/19/origin_6095400_1793079.png",
        "note": "第 130 名 · 7.23 分 · 585 人评分"
      },
      {
        "n": "创·纪元",
        "tier": "限定 · 1690 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2026/03/30/origin_6624212_1980944.png",
        "note": "第 170 名 · 6.68 分 · 465 人评分"
      },
      {
        "n": "海洋之星",
        "tier": "尊爵 · 1290 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2026/09/08/origin_6624212_4800722.png",
        "note": "第 178 名 · 6.57 分 · 159 人评分"
      },
      {
        "n": "奇幻派对",
        "tier": "奢華 · 890 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2026/09/22/origin_1911340_4832155.png",
        "note": "第 180 名 · 6.61 分 · 99 人评分"
      },
      {
        "n": "赤影天骁",
        "tier": "限定 · 1690 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2026/02/16/origin_3845393_1910085.png",
        "note": "第 183 名 · 6.49 分 · 744 人评分"
      },
      {
        "n": "冥府敕令",
        "tier": "限定 · 1590 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2026/08/27/origin_6624212_4562963.png",
        "note": "第 187 名 · 6.53 分 · 297 人评分"
      },
      {
        "n": "砰砰特攻队",
        "tier": "限定 · 1590 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/21/origin_6624212_1796336.png",
        "note": "第 196 名 · 6.41 分 · 393 人评分"
      },
      {
        "n": "破败军械",
        "tier": "限定 · 1590 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2026/07/20/origin_6624212_2963184.png",
        "note": "第 199 名 · 6.42 分 · 312 人评分"
      },
      {
        "n": "源能者危机001",
        "tier": "尊爵 · 1290 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/16/origin_6095400_1788232.png",
        "note": "第 218 名 · 6.18 分 · 339 人评分"
      },
      {
        "n": "奇幻朋克",
        "tier": "尊爵 · 1290 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/17/origin_1915715_1790182.png",
        "note": "第 228 名 · 6.09 分 · 282 人评分"
      },
      {
        "n": "异彩晶棱",
        "tier": "奢華 · 890 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/16/origin_6095400_1787987.png",
        "note": "第 255 名 · 5.75 分 · 78 人评分"
      },
      {
        "n": "怒海惊澜",
        "tier": "限定 · 1590 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/19/origin_6095400_1793839.png",
        "note": "第 268 名 · 5.58 分 · 2337 人评分"
      },
      {
        "n": "幻灵九尾",
        "tier": "限定 · 1690 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2026/05/22/origin_6624212_2098029.png",
        "note": "第 288 名 · 5.43 分 · 273 人评分"
      },
      {
        "n": "多边形",
        "tier": "精選 · 590 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/18/origin_6624212_1791329.png",
        "note": "第 316 名 · 5.16 分 · 69 人评分"
      },
      {
        "n": "侦察力量",
        "tier": "尊爵 · 1290 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/18/origin_6624212_1791563.png",
        "note": "第 324 名 · 5.13 分 · 279 人评分"
      },
      {
        "n": "冥铁骑士团",
        "tier": "奢華 · 890 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2026/07/01/origin_6624212_2198390.png",
        "note": "第 332 名 · 5.05 分 · 57 人评分"
      },
      {
        "n": "合金突袭",
        "tier": "精選 · 590 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/16/origin_6095400_1787737.png",
        "note": "第 347 名 · 5 分 · 60 人评分"
      },
      {
        "n": "寒冬兵器",
        "tier": "奢華 · 890 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/17/origin_1915715_1790261.png",
        "note": "第 348 名 · 5 分 · 48 人评分"
      },
      {
        "n": "沙场老兵",
        "tier": "精選 · 590 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/21/origin_6624212_1796273.png",
        "note": "第 369 名 · 4.65 分 · 183 人评分"
      },
      {
        "n": "废土",
        "tier": "奢華 · 890 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/17/origin_1915715_1790279.png",
        "note": "第 375 名 · 4.7 分 · 78 人评分"
      },
      {
        "n": "晶态集成",
        "tier": "精選 · 590 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2026/05/06/origin_3845393_2058490.png",
        "note": "第 376 名 · 4.7 分 · 69 人评分"
      },
      {
        "n": "极简主义",
        "tier": "奢華 · 890 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2026/03/26/origin_3845393_1970586.png",
        "note": "第 410 名 · 4.42 分 · 117 人评分"
      },
      {
        "n": "无垠星环",
        "tier": "尊爵 · 1290 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/17/origin_1915715_1790083.png",
        "note": "第 424 名 · 4.33 分 · 126 人评分"
      },
      {
        "n": "魄月玄兔",
        "tier": "奢華 · 890 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/19/origin_6095400_1793099.png",
        "note": "第 435 名 · 4.21 分 · 63 人评分"
      },
      {
        "n": "虎魄春明",
        "tier": "奢華 · 890 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/16/origin_6095400_1788240.png",
        "note": "第 436 名 · 4.21 分 · 63 人评分"
      },
      {
        "n": "灵魂冲击",
        "tier": "尊爵 · 1290 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/22/origin_1912509_1797703.png",
        "note": "第 452 名 · 4 分 · 183 人评分"
      },
      {
        "n": "万铀引力辐爆者",
        "tier": "尊爵 · 1290 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/17/origin_1915715_1790140.png",
        "note": "第 460 名 · 3.94 分 · 114 人评分"
      },
      {
        "n": "无畏契约第一卷",
        "tier": "尊爵 · 1290 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/17/origin_1915715_1790242.png",
        "note": "第 480 名 · 3.72 分 · 99 人评分"
      },
      {
        "n": "漫天彩霞",
        "tier": "奢華 · 890 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/18/origin_6624212_1791232.png",
        "note": "第 483 名 · 3.74 分 · 75 人评分"
      },
      {
        "n": "星光漫游",
        "tier": "精選",
        "img": "https://img1b.gamersky.com/new/recommend/2026/06/11/origin_2972974_2148538.png",
        "note": "新上架 · 10 分 · 暂无排名 · 上线 2024/01/02"
      },
      {
        "n": "转换色调",
        "tier": "精選",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/22/origin_1912509_1797585.png",
        "note": "新上架 · 10 分 · 暂无排名 · 上线 2024/01/02"
      },
      {
        "n": "沙尘幻旅",
        "tier": "奢華",
        "img": "https://img1b.gamersky.com/new/recommend/2023/10/27/origin_4755670_247213.png",
        "note": "新上架 · 10 分 · 暂无排名 · 上线 2026/11/26"
      },
      {
        "n": "霓帧牛蛙",
        "tier": "精選",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/22/origin_1912509_1797627.png",
        "note": "新上架 · 8.67 分 · 暂无排名 · 上线 2024/01/02"
      },
      {
        "n": "小怪兽",
        "tier": "精選",
        "img": "https://img1b.gamersky.com/new/recommend/2026/09/21/origin_6624212_4829695.png",
        "note": "新上架 · 8.4 分 · 暂无排名 · 上线 2024/01/02"
      },
      {
        "n": "虫巢心智",
        "tier": "奢華",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/22/origin_1912509_1797609.png",
        "note": "新上架 · 7 分 · 暂无排名 · 上线 2024/01/02"
      },
      {
        "n": "809特遣队",
        "tier": "奢華",
        "img": "https://img1b.gamersky.com/new/recommend/2026/04/08/origin_3845393_2004174.png",
        "note": "新上架 · 6.5 分 · 暂无排名 · 上线 2024/01/02"
      }
    ],
    "w9": [
      {
        "n": "紫阙金琅//2.0",
        "tier": "尊爵 · 1290 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/19/origin_6095400_1793102.png",
        "note": "第 38 名 · 8.11 分 · 2241 人评分"
      },
      {
        "n": "起源",
        "tier": "尊爵 · 1290 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/17/origin_1915715_1789644.png",
        "note": "第 48 名 · 7.97 分 · 1968 人评分"
      },
      {
        "n": "离子武器",
        "tier": "尊爵 · 1290 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/19/origin_6095400_1792915.png",
        "note": "第 59 名 · 7.89 分 · 1296 人评分"
      },
      {
        "n": "炽羽天袭",
        "tier": "限定 · 1590 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2026/11/09/origin_1911340_9369406.png",
        "note": "第 61 名 · 7.86 分 · 546 人评分"
      },
      {
        "n": "盖亚的复仇2.0",
        "tier": "尊爵 · 1290 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2026/05/26/origin_6624212_2107577.png",
        "note": "第 166 名 · 6.76 分 · 300 人评分"
      },
      {
        "n": "狂翼掠空",
        "tier": "奢華 · 890 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2026/07/15/origin_6624212_2926046.png",
        "note": "第 172 名 · 6.74 分 · 210 人评分"
      },
      {
        "n": "源能者危机001",
        "tier": "尊爵 · 1290 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/16/origin_6095400_1788236.png",
        "note": "第 177 名 · 6.6 分 · 330 人评分"
      },
      {
        "n": "极地热播",
        "tier": "奢華 · 890 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2026/08/06/origin_6624212_3746385.png",
        "note": "第 201 名 · 6.4 分 · 60 人评分"
      },
      {
        "n": "般若假面",
        "tier": "尊爵 · 1290 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2026/06/23/origin_6624212_2182109.png",
        "note": "第 338 名 · 4.98 分 · 171 人评分"
      },
      {
        "n": "异彩晶棱II",
        "tier": "精選 · 590 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/17/origin_1915715_1790275.png",
        "note": "第 361 名 · 4.78 分 · 72 人评分"
      },
      {
        "n": "奇幻朋克",
        "tier": "尊爵 · 1290 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/17/origin_1915715_1790170.png",
        "note": "第 368 名 · 4.65 分 · 201 人评分"
      },
      {
        "n": "泰坦兵器",
        "tier": "奢華 · 890 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/16/origin_6095400_1788011.png",
        "note": "第 374 名 · 4.67 分 · 84 人评分"
      },
      {
        "n": "涂鸦艺廊",
        "tier": "精選 · 590 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/17/origin_1915715_1790256.png",
        "note": "第 402 名 · 4.55 分 · 72 人评分"
      },
      {
        "n": "漫天彩霞",
        "tier": "奢華 · 890 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/18/origin_6624212_1791231.png",
        "note": "第 416 名 · 4.4 分 · 66 人评分"
      },
      {
        "n": "万铀引力辐爆者",
        "tier": "尊爵 · 1290 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/17/origin_1915715_1790146.png",
        "note": "第 450 名 · 3.97 分 · 387 人评分"
      },
      {
        "n": "异形猎人",
        "tier": "尊爵 · 1290 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2026/01/06/origin_1912972_1821718.png",
        "note": "第 488 名 · 3.57 分 · 171 人评分"
      },
      {
        "n": "太阳之石",
        "tier": "奢華",
        "img": "https://img1b.gamersky.com/new/recommend/2026/06/22/origin_2972974_2180641.png",
        "note": "新上架 · 10 分 · 暂无排名 · 上线 2024/01/02"
      },
      {
        "n": "虹光荆棘",
        "tier": "奢華",
        "img": "https://img1b.gamersky.com/new/recommend/2026/06/11/origin_2972974_2148522.png",
        "note": "新上架 · 10 分 · 暂无排名 · 上线 2024/01/02"
      },
      {
        "n": "烈火狂鲨",
        "tier": "精選",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/22/origin_1912509_1797621.png",
        "note": "新上架 · 10 分 · 暂无排名 · 上线 2024/01/02"
      },
      {
        "n": "质感轻奢",
        "tier": "精選",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/18/origin_6624212_1791327.png",
        "note": "新上架 · 10 分 · 暂无排名 · 上线 2024/01/02"
      },
      {
        "n": "七彩光谱",
        "tier": "精選",
        "img": "https://img1b.gamersky.com/new/recommend/2026/04/10/origin_3845393_2008204.png",
        "note": "新上架 · 9.29 分 · 暂无排名 · 上线 2024/01/02"
      },
      {
        "n": "创世纪",
        "tier": "奢華",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/19/origin_6095400_1793310.png",
        "note": "新上架 · 8.4 分 · 暂无排名 · 上线 2024/01/02"
      },
      {
        "n": "匠心瓷绘",
        "tier": "奢華",
        "img": "https://img1b.gamersky.com/new/recommend/2026/02/02/origin_3845393_1884700.png",
        "note": "新上架 · 8.33 分 · 暂无排名 · 上线 2024/01/02"
      },
      {
        "n": "凌云天纵",
        "tier": "精選",
        "img": "https://img1b.gamersky.com/new/recommend/2026/08/06/origin_6624212_3746330.png",
        "note": "新上架 · 7.33 分 · 暂无排名 · 上线 2024/01/02"
      },
      {
        "n": "赛博奇兵",
        "tier": "奢華",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/22/origin_1912509_1797603.png",
        "note": "新上架 · 7 分 · 暂无排名 · 上线 2024/01/02"
      }
    ],
    "w10": [
      {
        "n": "千灵华绽",
        "tier": "限定 · 1590 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2026/08/12/origin_6624212_3757820.png",
        "note": "第 8 名 · 8.68 分 · 1326 人评分"
      },
      {
        "n": "全息波普",
        "tier": "限定 · 1590 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/18/origin_6624212_1791741.png",
        "note": "第 31 名 · 8.17 分 · 1221 人评分"
      },
      {
        "n": "天界神兵2.0",
        "tier": "尊爵 · 1290 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2026/06/16/origin_2972974_2162833.png",
        "note": "第 50 名 · 8.05 分 · 873 人评分"
      },
      {
        "n": "神罚",
        "tier": "精選 · 590 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/16/origin_6095400_1787861.png",
        "note": "第 90 名 · 7.61 分 · 708 人评分"
      },
      {
        "n": "偃月苍龙",
        "tier": "限定 · 1590 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/19/origin_6095400_1793614.png",
        "note": "第 91 名 · 7.63 分 · 546 人评分"
      },
      {
        "n": "手工达人",
        "tier": "奢華 · 890 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2026/02/09/origin_6624212_1899481.png",
        "note": "第 161 名 · 6.94 分 · 336 人评分"
      },
      {
        "n": "奇幻派对",
        "tier": "奢華 · 890 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2026/09/22/origin_1911340_4832194.png",
        "note": "第 211 名 · 6.27 分 · 45 人评分"
      },
      {
        "n": "MK.VII 自由强袭",
        "tier": "奢華 · 890 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2024/02/22/origin_1915712_537422.png",
        "note": "第 221 名 · 6.22 分 · 9 人评分"
      },
      {
        "n": "超限推进",
        "tier": "限定 · 1690 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/19/origin_6095400_1793139.png",
        "note": "第 225 名 · 6.08 分 · 336 人评分"
      },
      {
        "n": "醒狮",
        "tier": "限定 · 1690 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/18/origin_6624212_1791656.png",
        "note": "第 233 名 · 6 分 · 261 人评分"
      },
      {
        "n": "浪漫雪国",
        "tier": "奢華 · 890 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/22/origin_1912509_1797632.png",
        "note": "第 234 名 · 6.03 分 · 246 人评分"
      },
      {
        "n": "毁灭骑士",
        "tier": "限定 · 1590 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2024/10/23/origin_1915721_1011767.png",
        "note": "第 266 名 · 5.7 分 · 81 人评分"
      },
      {
        "n": "白日幻梦",
        "tier": "精選 · 590 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2023/08/09/origin_6095400_138258.png",
        "note": "第 320 名 · 5.2 分 · 30 人评分"
      },
      {
        "n": "合金突袭",
        "tier": "精選 · 590 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/16/origin_6095400_1787722.png",
        "note": "第 381 名 · 4.67 分 · 57 人评分"
      },
      {
        "n": "多边形",
        "tier": "精選 · 590 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/18/origin_6624212_1791332.png",
        "note": "第 383 名 · 4.67 分 · 54 人评分"
      },
      {
        "n": "红鳞松叶",
        "tier": "奢華 · 890 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/16/origin_6095400_1788212.png",
        "note": "第 391 名 · 4.58 分 · 120 人评分"
      },
      {
        "n": "炫彩澎湃",
        "tier": "精選 · 590 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/18/origin_6624212_1791222.png",
        "note": "第 395 名 · 4.62 分 · 51 人评分"
      },
      {
        "n": "炽红快攻",
        "tier": "精選 · 590 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/18/origin_6624212_1791201.png",
        "note": "第 404 名 · 4.53 分 · 60 人评分"
      },
      {
        "n": "猩红猛兽",
        "tier": "尊爵 · 1290 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/22/origin_1912509_1797687.png",
        "note": "第 491 名 · 3.64 分 · 108 人评分"
      },
      {
        "n": "赛博迷城",
        "tier": "尊爵 · 1290 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2026/06/03/origin_6624212_2127068.png",
        "note": "第 500 名 · 3.42 分 · 156 人评分"
      },
      {
        "n": "金角生辉",
        "tier": "尊爵 · 1290 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/18/origin_6624212_1791753.png",
        "note": "第 502 名 · 3.35 分 · 114 人评分"
      },
      {
        "n": "特战队：眼镜蛇",
        "tier": "精選",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/22/origin_1912509_1797594.png",
        "note": "新上架 · 10 分 · 暂无排名 · 上线 2024/01/02"
      },
      {
        "n": "本色混搭",
        "tier": "精選",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/18/origin_6624212_1791316.png",
        "note": "新上架 · 9 分 · 暂无排名 · 上线 2024/01/02"
      },
      {
        "n": "虹光荆棘",
        "tier": "奢華",
        "img": "https://img1b.gamersky.com/new/recommend/2026/06/11/origin_2972974_2148521.png",
        "note": "新上架 · 8 分 · 暂无排名 · 上线 2024/01/02"
      },
      {
        "n": "缚魔武器",
        "tier": "奢華",
        "img": "https://img1b.gamersky.com/new/recommend/2023/04/25/origin_1913489_63581.png",
        "note": "新上架 · 7.82 分 · 暂无排名 · 上线 2026/09/21"
      },
      {
        "n": "战火前哨",
        "tier": "精選",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/21/origin_6624212_1796327.png",
        "note": "新上架 · 7.67 分 · 暂无排名 · 上线 2024/01/02"
      },
      {
        "n": "金鸾之翼",
        "tier": "精選",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/19/origin_6095400_1793335.png",
        "note": "新上架 · 7.33 分 · 暂无排名 · 上线 2024/01/02"
      },
      {
        "n": "许愿星砂",
        "tier": "精選",
        "img": "https://img1b.gamersky.com/new/recommend/2026/04/08/origin_3845393_2004187.png",
        "note": "新上架 · 7 分 · 暂无排名 · 上线 2024/01/02"
      },
      {
        "n": "太阳之石",
        "tier": "奢華",
        "img": "https://img1b.gamersky.com/new/recommend/2026/06/22/origin_2972974_2180642.png",
        "note": "新上架 · 6.8 分 · 暂无排名 · 上线 2024/01/02"
      },
      {
        "n": "晴空飞猪",
        "tier": "精選",
        "img": "https://img1b.gamersky.com/new/recommend/2026/02/02/origin_3845393_1884692.png",
        "note": "新上架 · 6 分 · 暂无排名 · 上线 2024/01/02"
      },
      {
        "n": "真皮沙发",
        "tier": "精選",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/22/origin_1912509_1797614.png",
        "note": "新上架 · 6 分 · 暂无排名 · 上线 2024/01/02"
      },
      {
        "n": "金属浪潮",
        "tier": "奢華",
        "img": "https://img1b.gamersky.com/new/recommend/2026/08/06/origin_6624212_3746337.png",
        "note": "新上架 · 4.67 分 · 暂无排名 · 上线 2024/01/02"
      },
      {
        "n": "萌彩剪影",
        "tier": "精選",
        "img": "https://img1b.gamersky.com/new/recommend/2023/10/27/origin_4755670_247195.png",
        "note": "新上架 · 0 分 · 暂无排名 · 上线 2026/11/26"
      }
    ],
    "w11": [
      {
        "n": "归零者",
        "tier": "限定 · 1590 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2026/06/08/origin_3845393_2139889.png",
        "note": "第 7 名 · 8.83 分 · 3927 人评分"
      },
      {
        "n": "全息波普",
        "tier": "限定 · 1590 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/18/origin_6624212_1791731.png",
        "note": "第 20 名 · 8.35 分 · 2814 人评分"
      },
      {
        "n": "781-A协议",
        "tier": "究極 · 1790 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/19/origin_6095400_1793024.png",
        "note": "第 24 名 · 8.3 分 · 5673 人评分"
      },
      {
        "n": "光息飘移",
        "tier": "尊爵 · 1290 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2026/01/15/origin_1912509_1842511.png",
        "note": "第 98 名 · 7.46 分 · 1098 人评分"
      },
      {
        "n": "冰点凝冻",
        "tier": "尊爵 · 1290 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/22/origin_1912509_1797726.png",
        "note": "第 113 名 · 7.35 分 · 714 人评分"
      },
      {
        "n": "手工达人",
        "tier": "奢華 · 890 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2026/02/09/origin_6624212_1899482.png",
        "note": "第 147 名 · 7.03 分 · 696 人评分"
      },
      {
        "n": "冥铁骑士团",
        "tier": "奢華 · 890 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2026/07/01/origin_6624212_2198385.png",
        "note": "第 276 名 · 5.62 分 · 78 人评分"
      },
      {
        "n": "水晶誓约",
        "tier": "限定 · 1590 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2026/02/12/origin_6624212_1903684.png",
        "note": "第 277 名 · 5.51 分 · 1401 人评分"
      },
      {
        "n": "星航勇进",
        "tier": "精選 · 590 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/18/origin_6624212_1791205.png",
        "note": "第 281 名 · 5.54 分 · 153 人评分"
      },
      {
        "n": "海洋旅者",
        "tier": "奢華 · 890 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2026/09/08/origin_6624212_4800709.png",
        "note": "第 304 名 · 5.33 分 · 72 人评分"
      },
      {
        "n": "炽红快攻",
        "tier": "精選 · 590 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/18/origin_6624212_1791197.png",
        "note": "第 312 名 · 5.17 分 · 81 人评分"
      },
      {
        "n": "漫天彩霞",
        "tier": "奢華 · 890 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/18/origin_6624212_1791229.png",
        "note": "第 314 名 · 5.25 分 · 78 人评分"
      },
      {
        "n": "多边形",
        "tier": "精選 · 590 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/18/origin_6624212_1791330.png",
        "note": "第 328 名 · 5.13 分 · 72 人评分"
      },
      {
        "n": "金纹世家",
        "tier": "奢華 · 890 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/18/origin_6624212_1791218.png",
        "note": "第 380 名 · 4.74 分 · 60 人评分"
      },
      {
        "n": "黑市",
        "tier": "尊爵 · 1290 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2026/04/15/origin_6624212_2017628.png",
        "note": "第 399 名 · 4.5 分 · 156 人评分"
      },
      {
        "n": "铬金引擎",
        "tier": "奢華 · 890 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2026/04/23/origin_6624212_2034158.png",
        "note": "第 414 名 · 4.4 分 · 75 人评分"
      },
      {
        "n": "赛博迷城",
        "tier": "尊爵 · 1290 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2026/06/03/origin_6624212_2127064.png",
        "note": "第 501 名 · 3.4 分 · 120 人评分"
      },
      {
        "n": "真皮沙发",
        "tier": "精選",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/22/origin_1912509_1797615.png",
        "note": "新上架 · 10 分 · 暂无排名 · 上线 2024/01/02"
      },
      {
        "n": "金属浪潮",
        "tier": "奢華",
        "img": "https://img1b.gamersky.com/new/recommend/2026/08/06/origin_6624212_3746333.png",
        "note": "新上架 · 9.11 分 · 暂无排名 · 上线 2024/01/02"
      },
      {
        "n": "源晶工程",
        "tier": "奢華",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/18/origin_6624212_1791236.png",
        "note": "新上架 · 9 分 · 暂无排名 · 上线 2024/01/02"
      },
      {
        "n": "缚魔武器",
        "tier": "奢華",
        "img": "https://img1b.gamersky.com/new/recommend/2026/09/21/origin_6624212_4829712.png",
        "note": "新上架 · 8.8 分 · 暂无排名 · 上线 2024/01/02"
      },
      {
        "n": "符文之石",
        "tier": "精選",
        "img": "https://img1b.gamersky.com/new/recommend/2026/06/11/origin_2972974_2148554.png",
        "note": "新上架 · 8.4 分 · 暂无排名 · 上线 2024/01/02"
      },
      {
        "n": "时装",
        "tier": "精選",
        "img": "https://img1b.gamersky.com/new/recommend/2026/02/09/origin_6624212_1899485.png",
        "note": "新上架 · 8.24 分 · 暂无排名 · 上线 2024/01/02"
      },
      {
        "n": "迷邃海渊",
        "tier": "精選",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/22/origin_1912509_1797618.png",
        "note": "新上架 · 8 分 · 暂无排名 · 上线 2024/01/02"
      },
      {
        "n": "转换色调",
        "tier": "精選",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/22/origin_1912509_1797583.png",
        "note": "新上架 · 8 分 · 暂无排名 · 上线 2024/01/02"
      },
      {
        "n": "创世纪",
        "tier": "奢華",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/19/origin_6095400_1793284.png",
        "note": "新上架 · 7.43 分 · 暂无排名 · 上线 2024/01/02"
      },
      {
        "n": "许愿星砂",
        "tier": "精選",
        "img": "https://img1b.gamersky.com/new/recommend/2026/04/08/origin_3845393_2004191.png",
        "note": "新上架 · 7.2 分 · 暂无排名 · 上线 2024/01/02"
      },
      {
        "n": "心动马力",
        "tier": "精選",
        "img": "https://img1b.gamersky.com/new/recommend/2026/03/03/origin_6624212_1931078.png",
        "note": "新上架 · 6.55 分 · 暂无排名 · 上线 2024/01/02"
      },
      {
        "n": "超能冲撞",
        "tier": "精選",
        "img": "https://img1b.gamersky.com/new/recommend/2026/06/22/origin_2972974_2180614.png",
        "note": "新上架 · 5.33 分 · 暂无排名 · 上线 2024/01/02"
      },
      {
        "n": "胡桃狂想",
        "tier": "精選",
        "img": "https://img1b.gamersky.com/new/recommend/2023/10/27/origin_4755670_247187.png",
        "note": "新上架 · 0 分 · 暂无排名 · 上线 2026/11/26"
      }
    ],
    "w12": [
      {
        "n": "天界神兵",
        "tier": "尊爵 · 1290 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/18/origin_6624212_1791457.png",
        "note": "第 17 名 · 8.48 分 · 4512 人评分"
      },
      {
        "n": "掠影",
        "tier": "尊爵 · 1290 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2023/02/22/origin_573639_31014.png",
        "note": "第 18 名 · 8.48 分 · 3054 人评分"
      },
      {
        "n": "紫阙金琅",
        "tier": "尊爵 · 1290 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/18/origin_6624212_1791357.png",
        "note": "第 76 名 · 7.75 分 · 1557 人评分"
      },
      {
        "n": "盖亚的复仇",
        "tier": "尊爵 · 1290 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/19/origin_6095400_1792799.png",
        "note": "第 78 名 · 7.71 分 · 1221 人评分"
      },
      {
        "n": "破败军械",
        "tier": "限定 · 1590 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2026/07/20/origin_6624212_2963177.png",
        "note": "第 79 名 · 7.73 分 · 1179 人评分"
      },
      {
        "n": "冥府敕令",
        "tier": "限定 · 1590 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2026/08/27/origin_6624212_4562968.png",
        "note": "第 81 名 · 7.66 分 · 654 人评分"
      },
      {
        "n": "沙场老兵",
        "tier": "精選 · 590 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/21/origin_6624212_1796271.png",
        "note": "第 119 名 · 7.33 分 · 645 人评分"
      },
      {
        "n": "极速光追",
        "tier": "限定 · 1590 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/21/origin_6624212_1796300.png",
        "note": "第 129 名 · 7.22 分 · 612 人评分"
      },
      {
        "n": "噬影者",
        "tier": "限定 · 1590 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2025/03/03/origin_7239965_1203145.png",
        "note": "第 134 名 · 7.24 分 · 87 人评分"
      },
      {
        "n": "墨武",
        "tier": "究極 · 1790 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2026/08/06/origin_6624212_3746405.png",
        "note": "第 150 名 · 7.02 分 · 507 人评分"
      },
      {
        "n": "海洋之星",
        "tier": "尊爵 · 1290 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2026/09/08/origin_6624212_4800724.png",
        "note": "第 162 名 · 6.92 分 · 144 人评分"
      },
      {
        "n": "MK.VII 自由强袭",
        "tier": "奢華 · 890 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2024/02/22/origin_1915712_537426.png",
        "note": "第 220 名 · 6.22 分 · 9 人评分"
      },
      {
        "n": "奇幻朋克//2.0",
        "tier": "尊爵 · 1290 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2023/02/22/origin_573639_30999.png",
        "note": "第 242 名 · 6 分 · 1 人评分"
      },
      {
        "n": "般若假面",
        "tier": "尊爵 · 1290 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2026/06/23/origin_6624212_2182117.png",
        "note": "第 273 名 · 5.65 分 · 237 人评分"
      },
      {
        "n": "侦察力量",
        "tier": "尊爵 · 1290 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/18/origin_6624212_1791535.png",
        "note": "第 287 名 · 5.37 分 · 276 人评分"
      },
      {
        "n": "琉璃幻梦",
        "tier": "精選 · 590 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/16/origin_6095400_1787814.png",
        "note": "第 329 名 · 5.14 分 · 66 人评分"
      },
      {
        "n": "晶态集成",
        "tier": "精選 · 590 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2026/05/06/origin_3845393_2058485.png",
        "note": "第 352 名 · 4.91 分 · 99 人评分"
      },
      {
        "n": "涂鸦艺廊",
        "tier": "精選 · 590 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/17/origin_1915715_1790254.png",
        "note": "第 427 名 · 4.29 分 · 90 人评分"
      },
      {
        "n": "灵魂冲击",
        "tier": "尊爵 · 1290 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/22/origin_1912509_1797702.png",
        "note": "第 453 名 · 4.05 分 · 129 人评分"
      },
      {
        "n": "迷邃星云",
        "tier": "尊爵 · 1290 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/17/origin_1915715_1790236.png",
        "note": "第 468 名 · 3.76 分 · 105 人评分"
      },
      {
        "n": "无畏契约第一卷",
        "tier": "尊爵 · 1290 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/17/origin_1915715_1790241.png",
        "note": "第 503 名 · 3.44 分 · 111 人评分"
      },
      {
        "n": "无人之境",
        "tier": "尊爵 · 1290 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/17/origin_1915715_1790214.png",
        "note": "第 506 名 · 3.35 分 · 132 人评分"
      },
      {
        "n": "哥特废墟",
        "tier": "奢華",
        "img": "https://img1b.gamersky.com/new/recommend/2026/06/22/origin_2972974_2180629.png",
        "note": "新上架 · 10 分 · 暂无排名 · 上线 2024/01/02"
      },
      {
        "n": "天籁之钢",
        "tier": "奢華",
        "img": "https://img1b.gamersky.com/new/recommend/2026/06/22/origin_2972974_2180624.png",
        "note": "新上架 · 10 分 · 暂无排名 · 上线 2024/01/02"
      },
      {
        "n": "星光漫游",
        "tier": "精選",
        "img": "https://img1b.gamersky.com/new/recommend/2026/06/11/origin_2972974_2148543.png",
        "note": "新上架 · 10 分 · 暂无排名 · 上线 2024/01/02"
      },
      {
        "n": "氮气加速",
        "tier": "精選",
        "img": "https://img1b.gamersky.com/new/recommend/2026/02/02/origin_3845393_1884681.png",
        "note": "新上架 · 9.2 分 · 暂无排名 · 上线 2024/01/02"
      },
      {
        "n": "本色混搭",
        "tier": "精選",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/18/origin_6624212_1791312.png",
        "note": "新上架 · 8.67 分 · 暂无排名 · 上线 2024/01/02"
      },
      {
        "n": "喷火式",
        "tier": "精選",
        "img": "https://img1b.gamersky.com/new/recommend/2026/04/08/origin_3845393_2004198.png",
        "note": "新上架 · 8 分 · 暂无排名 · 上线 2024/01/02"
      },
      {
        "n": "灵狐魅影",
        "tier": "精選",
        "img": "https://img1b.gamersky.com/new/recommend/2026/09/21/origin_6624212_4829709.png",
        "note": "新上架 · 7.33 分 · 暂无排名 · 上线 2024/01/02"
      },
      {
        "n": "午夜荧光",
        "tier": "精選",
        "img": "https://img1b.gamersky.com/new/recommend/2026/08/06/origin_6624212_3746327.png",
        "note": "新上架 · 7.33 分 · 暂无排名 · 上线 2024/01/02"
      },
      {
        "n": "电光霓虹",
        "tier": "精選",
        "img": "https://img1b.gamersky.com/new/recommend/2026/04/30/origin_3845393_2047927.png",
        "note": "新上架 · 7 分 · 暂无排名 · 上线 2024/01/02"
      },
      {
        "n": "萌彩剪影",
        "tier": "精選",
        "img": "https://img1b.gamersky.com/new/recommend/2023/10/27/origin_4755670_247194.png",
        "note": "新上架 · 0 分 · 暂无排名 · 上线 2026/11/26"
      }
    ],
    "w13": [
      {
        "n": "般若假面",
        "tier": "尊爵 · 1290 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2026/06/23/origin_6624212_2182121.png",
        "note": "第 28 名 · 8.2 分 · 12918 人评分"
      },
      {
        "n": "砰砰特攻队",
        "tier": "限定 · 1590 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/21/origin_6624212_1796340.png",
        "note": "第 29 名 · 8.15 分 · 12819 人评分"
      },
      {
        "n": "2022全球冠军赛",
        "tier": "限定 · 1890 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2026/09/15/origin_6624212_4816321.png",
        "note": "第 35 名 · 8.12 分 · 6840 人评分"
      },
      {
        "n": "超限推进",
        "tier": "限定 · 1690 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/19/origin_6095400_1793176.png",
        "note": "第 41 名 · 7.98 分 · 10308 人评分"
      },
      {
        "n": "离子武器",
        "tier": "尊爵 · 1290 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/19/origin_6095400_1792916.png",
        "note": "第 42 名 · 8.02 分 · 7776 人评分"
      },
      {
        "n": "千灵华绽",
        "tier": "限定 · 1590 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2026/08/12/origin_6624212_3757832.png",
        "note": "第 43 名 · 7.98 分 · 6240 人评分"
      },
      {
        "n": "源能者危机001",
        "tier": "尊爵 · 1290 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/16/origin_6095400_1788228.png",
        "note": "第 63 名 · 7.77 分 · 3582 人评分"
      },
      {
        "n": "赤影天骁",
        "tier": "限定 · 1690 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2026/02/16/origin_3845393_1910089.png",
        "note": "第 66 名 · 7.68 分 · 12972 人评分"
      },
      {
        "n": "781-A协议",
        "tier": "究極 · 1790 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/19/origin_6095400_1793028.png",
        "note": "第 68 名 · 7.7 分 · 6039 人评分"
      },
      {
        "n": "神罚",
        "tier": "精選 · 590 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/16/origin_6095400_1787884.png",
        "note": "第 84 名 · 7.56 分 · 3588 人评分"
      },
      {
        "n": "天界神兵2.0",
        "tier": "尊爵 · 1290 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2026/06/16/origin_2972974_2162842.png",
        "note": "第 85 名 · 7.6 分 · 3561 人评分"
      },
      {
        "n": "侦察力量",
        "tier": "尊爵 · 1290 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/18/origin_6624212_1791570.png",
        "note": "第 93 名 · 7.5 分 · 15471 人评分"
      },
      {
        "n": "毁灭骑士",
        "tier": "限定 · 1590 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2024/10/23/origin_1915721_1011779.png",
        "note": "第 100 名 · 7.52 分 · 558 人评分"
      },
      {
        "n": "光息飘移",
        "tier": "尊爵 · 1290 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2026/01/15/origin_1912509_1842515.png",
        "note": "第 104 名 · 7.39 分 · 4563 人评分"
      },
      {
        "n": "怒海惊澜",
        "tier": "限定 · 1590 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/19/origin_6095400_1793851.png",
        "note": "第 122 名 · 7.17 分 · 13545 人评分"
      },
      {
        "n": "破败军械",
        "tier": "限定 · 1590 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2026/07/20/origin_6624212_2963197.png",
        "note": "第 125 名 · 7.21 分 · 1212 人评分"
      },
      {
        "n": "紫阙金琅//2.0",
        "tier": "尊爵 · 1290 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/19/origin_6095400_1793115.png",
        "note": "第 141 名 · 6.99 分 · 2514 人评分"
      },
      {
        "n": "全息波普2.0",
        "tier": "限定 · 1590 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2026/01/27/origin_1912974_1870679.png",
        "note": "第 174 名 · 6.58 分 · 1128 人评分"
      },
      {
        "n": "光明哨兵//2.0",
        "tier": "限定 · 1590 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2026/04/07/origin_6624212_2001738.png",
        "note": "第 182 名 · 6.52 分 · 1170 人评分"
      },
      {
        "n": "醒狮",
        "tier": "限定 · 1690 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/18/origin_6624212_1791669.png",
        "note": "第 190 名 · 6.37 分 · 7878 人评分"
      },
      {
        "n": "青瓷龙韵",
        "tier": "尊爵 · 1290 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/22/origin_1912509_1797769.png",
        "note": "第 202 名 · 6.3 分 · 1764 人评分"
      },
      {
        "n": "奇点",
        "tier": "限定 · 1590 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2026/02/22/origin_6624212_1917916.png",
        "note": "第 203 名 · 6.26 分 · 1578 人评分"
      },
      {
        "n": "异彩晶棱",
        "tier": "奢華 · 890 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/16/origin_6095400_1787953.png",
        "note": "第 214 名 · 6.19 分 · 450 人评分"
      },
      {
        "n": "手工达人",
        "tier": "奢華 · 890 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2026/02/09/origin_6624212_1899483.png",
        "note": "第 215 名 · 6.19 分 · 429 人评分"
      },
      {
        "n": "盖亚的复仇2.0",
        "tier": "尊爵 · 1290 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2026/05/26/origin_6624212_2107585.png",
        "note": "第 223 名 · 6.11 分 · 1104 人评分"
      },
      {
        "n": "巨神铁甲",
        "tier": "奢華 · 890 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/18/origin_6624212_1791337.png",
        "note": "第 235 名 · 5.97 分 · 222 人评分"
      },
      {
        "n": "橙色疾影",
        "tier": "精選 · 590 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2024/04/16/origin_8204994_648136.png",
        "note": "第 275 名 · 5.6 分 · 90 人评分"
      },
      {
        "n": "红鳞松叶",
        "tier": "奢華 · 890 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/16/origin_6095400_1788206.png",
        "note": "第 311 名 · 5.19 分 · 141 人评分"
      },
      {
        "n": "浪漫雪国",
        "tier": "奢華 · 890 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/22/origin_1912509_1797633.png",
        "note": "第 323 名 · 5.14 分 · 294 人评分"
      },
      {
        "n": "极简主义",
        "tier": "奢華 · 890 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2026/03/26/origin_3845393_1970588.png",
        "note": "第 335 名 · 4.99 分 · 270 人评分"
      },
      {
        "n": "汪牌特工",
        "tier": "奢華 · 890 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2026/06/12/origin_2972974_2151745.png",
        "note": "第 341 名 · 5.02 分 · 123 人评分"
      },
      {
        "n": "冥铁骑士团",
        "tier": "奢華 · 890 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2026/07/01/origin_6624212_2198393.png",
        "note": "第 350 名 · 4.93 分 · 135 人评分"
      },
      {
        "n": "涂鸦艺廊",
        "tier": "精選 · 590 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/17/origin_1915715_1790253.png",
        "note": "第 359 名 · 4.83 分 · 105 人评分"
      },
      {
        "n": "虎魄春明",
        "tier": "奢華 · 890 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/16/origin_6095400_1788238.png",
        "note": "第 372 名 · 4.73 分 · 108 人评分"
      },
      {
        "n": "奇幻派对",
        "tier": "奢華 · 890 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2026/09/22/origin_1911340_4832171.png",
        "note": "第 393 名 · 4.56 分 · 75 人评分"
      },
      {
        "n": "琉璃幻梦",
        "tier": "精選 · 590 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/16/origin_6095400_1787808.png",
        "note": "第 409 名 · 4.44 分 · 126 人评分"
      },
      {
        "n": "寒冬兵器",
        "tier": "奢華 · 890 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/17/origin_1915715_1790262.png",
        "note": "第 411 名 · 4.41 分 · 114 人评分"
      },
      {
        "n": "灵魂冲击",
        "tier": "尊爵 · 1290 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/22/origin_1912509_1797701.png",
        "note": "第 420 名 · 4.27 分 · 357 人评分"
      },
      {
        "n": "炽红快攻",
        "tier": "精選 · 590 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/18/origin_6624212_1791202.png",
        "note": "第 423 名 · 4.29 分 · 126 人评分"
      },
      {
        "n": "无垠星环",
        "tier": "尊爵 · 1290 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/17/origin_1915715_1790092.png",
        "note": "第 429 名 · 4.22 分 · 426 人评分"
      },
      {
        "n": "白日幻梦",
        "tier": "精選 · 590 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2023/08/09/origin_6095400_138256.png",
        "note": "第 438 名 · 4.22 分 · 54 人评分"
      },
      {
        "n": "皓月幽森",
        "tier": "奢華 · 890 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/18/origin_6624212_1791213.png",
        "note": "第 444 名 · 4.05 分 · 123 人评分"
      },
      {
        "n": "冬季仙境",
        "tier": "奢華 · 890 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/23/origin_6624212_1799369.png",
        "note": "第 459 名 · 3.89 分 · 135 人评分"
      },
      {
        "n": "异形猎人",
        "tier": "尊爵 · 1290 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2026/01/06/origin_1912972_1821721.png",
        "note": "第 472 名 · 3.69 分 · 483 人评分"
      },
      {
        "n": "无畏契约第一卷",
        "tier": "尊爵 · 1290 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/17/origin_1915715_1790244.png",
        "note": "第 473 名 · 3.68 分 · 336 人评分"
      },
      {
        "n": "涂鸦伙伴",
        "tier": "尊爵 · 1290 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2026/07/28/origin_6624212_3113616.png",
        "note": "第 474 名 · 3.65 分 · 312 人评分"
      },
      {
        "n": "铬金引擎",
        "tier": "奢華 · 890 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2026/04/23/origin_6624212_2034160.png",
        "note": "第 484 名 · 3.64 分 · 315 人评分"
      },
      {
        "n": "金角生辉",
        "tier": "尊爵 · 1290 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/18/origin_6624212_1791760.png",
        "note": "第 485 名 · 3.64 分 · 285 人评分"
      },
      {
        "n": "赛博迷城",
        "tier": "尊爵 · 1290 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2026/06/03/origin_6624212_2127070.png",
        "note": "第 493 名 · 3.54 分 · 288 人评分"
      },
      {
        "n": "迷邃星云",
        "tier": "尊爵 · 1290 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/17/origin_1915715_1790237.png",
        "note": "第 497 名 · 3.43 分 · 357 人评分"
      },
      {
        "n": "缚魔武器",
        "tier": "奢華",
        "img": "https://img1b.gamersky.com/new/recommend/2023/04/25/origin_1913489_63596.png",
        "note": "新上架 · 8.32 分 · 暂无排名 · 上线 2026/09/21"
      },
      {
        "n": "809特遣队",
        "tier": "奢華",
        "img": "https://img1b.gamersky.com/new/recommend/2026/04/08/origin_3845393_2004176.png",
        "note": "新上架 · 7.9 分 · 暂无排名 · 上线 2024/01/02"
      },
      {
        "n": "王国工设",
        "tier": "奢華",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/22/origin_1912509_1797628.png",
        "note": "新上架 · 7.67 分 · 暂无排名 · 上线 2024/01/02"
      },
      {
        "n": "心动马力",
        "tier": "精選",
        "img": "https://img1b.gamersky.com/new/recommend/2026/03/03/origin_6624212_1931082.png",
        "note": "新上架 · 7.47 分 · 暂无排名 · 上线 2024/01/02"
      },
      {
        "n": "转换色调",
        "tier": "精選",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/22/origin_1912509_1797584.png",
        "note": "新上架 · 6.86 分 · 暂无排名 · 上线 2024/01/02"
      },
      {
        "n": "太阳之石",
        "tier": "奢華",
        "img": "https://img1b.gamersky.com/new/recommend/2026/06/22/origin_2972974_2180644.png",
        "note": "新上架 · 6.29 分 · 暂无排名 · 上线 2024/01/02"
      },
      {
        "n": "凌云天纵",
        "tier": "精選",
        "img": "https://img1b.gamersky.com/new/recommend/2026/08/06/origin_6624212_3746332.png",
        "note": "新上架 · 5.6 分 · 暂无排名 · 上线 2024/01/02"
      }
    ],
    "w14": [
      {
        "n": "极速光追",
        "tier": "限定 · 1590 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/21/origin_6624212_1796306.png",
        "note": "第 9 名 · 8.58 分 · 17517 人评分"
      },
      {
        "n": "紫阙金琅",
        "tier": "尊爵 · 1290 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/18/origin_6624212_1791372.png",
        "note": "第 10 名 · 8.64 分 · 16470 人评分"
      },
      {
        "n": "盖亚的复仇",
        "tier": "尊爵 · 1290 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/19/origin_6095400_1792815.png",
        "note": "第 11 名 · 8.58 分 · 15135 人评分"
      },
      {
        "n": "堕天遗武",
        "tier": "尊爵 · 1290 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/19/origin_6095400_1793085.png",
        "note": "第 15 名 · 8.47 分 · 9984 人评分"
      },
      {
        "n": "2021全球冠军赛",
        "tier": "限定 · 1890 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2026/04/24/origin_6624212_2036157.png",
        "note": "第 23 名 · 8.31 分 · 11253 人评分"
      },
      {
        "n": "掠影",
        "tier": "尊爵 · 1290 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2023/02/23/origin_573639_32175.png",
        "note": "第 26 名 · 8.32 分 · 2904 人评分"
      },
      {
        "n": "全息波普2.0",
        "tier": "限定 · 1590 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2026/01/27/origin_1912974_1870687.png",
        "note": "第 95 名 · 7.52 分 · 3060 人评分"
      },
      {
        "n": "噬影者",
        "tier": "限定 · 1590 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2025/03/03/origin_7239965_1203151.png",
        "note": "第 101 名 · 7.48 分 · 291 人评分"
      },
      {
        "n": "耀鳞威龙",
        "tier": "尊爵 · 1290 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2026/02/02/origin_3845393_1884663.png",
        "note": "第 103 名 · 7.36 分 · 5781 人评分"
      },
      {
        "n": "冰点凝冻",
        "tier": "尊爵 · 1290 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/22/origin_1912509_1797729.png",
        "note": "第 105 名 · 7.39 分 · 4473 人评分"
      },
      {
        "n": "盖世英雄",
        "tier": "尊爵 · 1290 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2026/01/20/origin_7239965_1854587.png",
        "note": "第 107 名 · 7.4 分 · 3204 人评分"
      },
      {
        "n": "冥府敕令",
        "tier": "限定 · 1590 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2026/08/27/origin_6624212_4562973.png",
        "note": "第 108 名 · 7.4 分 · 2430 人评分"
      },
      {
        "n": "归零者",
        "tier": "限定 · 1590 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2026/06/08/origin_3845393_2139897.png",
        "note": "第 109 名 · 7.41 分 · 2232 人评分"
      },
      {
        "n": "艾沃莉的梦之翼",
        "tier": "究極 · 1790 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/26/origin_1912972_1803837.png",
        "note": "第 115 名 · 7.34 分 · 4239 人评分"
      },
      {
        "n": "偃月苍龙",
        "tier": "限定 · 1590 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/19/origin_6095400_1793646.png",
        "note": "第 117 名 · 7.3 分 · 2265 人评分"
      },
      {
        "n": "创·纪元",
        "tier": "限定 · 1690 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2026/03/30/origin_6624212_1980956.png",
        "note": "第 124 名 · 7.15 分 · 2103 人评分"
      },
      {
        "n": "炽羽天袭",
        "tier": "限定 · 1590 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2026/11/09/origin_1911340_9369588.png",
        "note": "第 131 名 · 7.17 分 · 540 人评分"
      },
      {
        "n": "墨武",
        "tier": "究極 · 1790 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2026/08/06/origin_6624212_3746413.png",
        "note": "第 135 名 · 7.12 分 · 2037 人评分"
      },
      {
        "n": "海洋之星",
        "tier": "尊爵 · 1290 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2026/09/08/origin_6624212_4800726.png",
        "note": "第 157 名 · 6.86 分 · 615 人评分"
      },
      {
        "n": "光明哨兵",
        "tier": "限定 · 1590 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/21/origin_6624212_1796385.png",
        "note": "第 173 名 · 6.59 分 · 1881 人评分"
      },
      {
        "n": "决胜时刻",
        "tier": "尊爵 · 1290 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2026/07/09/origin_6624212_2758746.png",
        "note": "第 192 名 · 6.4 分 · 1227 人评分"
      },
      {
        "n": "起源",
        "tier": "尊爵 · 1290 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/17/origin_1915715_1789632.png",
        "note": "第 204 名 · 6.32 分 · 1527 人评分"
      },
      {
        "n": "幻灵九尾",
        "tier": "限定 · 1690 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2026/05/22/origin_6624212_2098047.png",
        "note": "第 212 名 · 6.2 分 · 1461 人评分"
      },
      {
        "n": "巨神铁甲",
        "tier": "奢華 · 890 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/18/origin_6624212_1791338.png",
        "note": "第 230 名 · 5.98 分 · 552 人评分"
      },
      {
        "n": "狂沙噬天",
        "tier": "尊爵 · 1290 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/22/origin_1912509_1797574.png",
        "note": "第 249 名 · 5.85 分 · 7596 人评分"
      },
      {
        "n": "狂翼掠空",
        "tier": "奢華 · 890 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2026/07/15/origin_6624212_2926048.png",
        "note": "第 262 名 · 5.68 分 · 354 人评分"
      },
      {
        "n": "MK.VII 自由强袭",
        "tier": "奢華 · 890 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2024/02/22/origin_1915712_537435.png",
        "note": "第 283 名 · 5.52 分 · 75 人评分"
      },
      {
        "n": "水晶誓约",
        "tier": "限定 · 1590 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2026/02/12/origin_6624212_1903688.png",
        "note": "第 284 名 · 5.39 分 · 5646 人评分"
      },
      {
        "n": "黑市",
        "tier": "尊爵 · 1290 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2026/04/15/origin_6624212_2017627.png",
        "note": "第 286 名 · 5.36 分 · 477 人评分"
      },
      {
        "n": "极地热播",
        "tier": "奢華 · 890 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2026/08/06/origin_6624212_3746393.png",
        "note": "第 303 名 · 5.29 分 · 102 人评分"
      },
      {
        "n": "星航勇进",
        "tier": "精選 · 590 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/18/origin_6624212_1791208.png",
        "note": "第 310 名 · 5.19 分 · 168 人评分"
      },
      {
        "n": "废土",
        "tier": "奢華 · 890 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/17/origin_1915715_1790283.png",
        "note": "第 339 名 · 5.02 分 · 165 人评分"
      },
      {
        "n": "泰坦兵器",
        "tier": "奢華 · 890 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/16/origin_6095400_1788015.png",
        "note": "第 349 名 · 4.85 分 · 153 人评分"
      },
      {
        "n": "樱花",
        "tier": "奢華 · 890 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/17/origin_1915715_1790268.png",
        "note": "第 358 名 · 4.79 分 · 153 人评分"
      },
      {
        "n": "漫天彩霞",
        "tier": "奢華 · 890 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/18/origin_6624212_1791233.png",
        "note": "第 371 名 · 4.65 分 · 144 人评分"
      },
      {
        "n": "极客星喵",
        "tier": "奢華 · 890 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2026/04/08/origin_3845393_2004205.png",
        "note": "第 389 名 · 4.59 分 · 126 人评分"
      },
      {
        "n": "无人之境",
        "tier": "尊爵 · 1290 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/17/origin_1915715_1790223.png",
        "note": "第 396 名 · 4.49 分 · 492 人评分"
      },
      {
        "n": "异彩晶棱II",
        "tier": "精選 · 590 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/17/origin_1915715_1790272.png",
        "note": "第 398 名 · 4.49 分 · 168 人评分"
      },
      {
        "n": "寒冬兵器",
        "tier": "奢華 · 890 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/17/origin_1915715_1790260.png",
        "note": "第 408 名 · 4.36 分 · 132 人评分"
      },
      {
        "n": "海洋旅者",
        "tier": "奢華 · 890 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2026/09/08/origin_6624212_4800711.png",
        "note": "第 412 名 · 4.35 分 · 102 人评分"
      },
      {
        "n": "无畏契约GO！第二卷",
        "tier": "尊爵 · 1290 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2026/08/11/origin_6624212_3755375.png",
        "note": "第 421 名 · 4.31 分 · 177 人评分"
      },
      {
        "n": "皓月幽森",
        "tier": "奢華 · 890 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/18/origin_6624212_1791214.png",
        "note": "第 422 名 · 4.27 分 · 144 人评分"
      },
      {
        "n": "炽鳞巡游",
        "tier": "尊爵 · 1290 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2026/03/03/origin_6624212_1931355.png",
        "note": "第 428 名 · 4.24 分 · 2022 人评分"
      },
      {
        "n": "冬季仙境",
        "tier": "奢華 · 890 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/23/origin_6624212_1799373.png",
        "note": "第 431 名 · 4.18 分 · 153 人评分"
      },
      {
        "n": "炫彩澎湃",
        "tier": "精選 · 590 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/18/origin_6624212_1791223.png",
        "note": "第 432 名 · 4.17 分 · 132 人评分"
      },
      {
        "n": "魄月玄兔",
        "tier": "奢華 · 890 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/19/origin_6095400_1793100.png",
        "note": "第 433 名 · 4.24 分 · 132 人评分"
      },
      {
        "n": "合金突袭",
        "tier": "精選 · 590 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/16/origin_6095400_1787740.png",
        "note": "第 440 名 · 4.13 分 · 159 人评分"
      },
      {
        "n": "金纹世家",
        "tier": "奢華 · 890 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/18/origin_6624212_1791220.png",
        "note": "第 441 名 · 4.14 分 · 147 人评分"
      },
      {
        "n": "猩红猛兽",
        "tier": "尊爵 · 1290 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/22/origin_1912509_1797690.png",
        "note": "第 463 名 · 3.78 分 · 528 人评分"
      },
      {
        "n": "沙尘幻旅",
        "tier": "奢華",
        "img": "https://img1b.gamersky.com/new/recommend/2023/10/27/origin_4755670_247209.png",
        "note": "新上架 · 10 分 · 暂无排名 · 上线 2026/11/26"
      },
      {
        "n": "小怪兽",
        "tier": "精選",
        "img": "https://img1b.gamersky.com/new/recommend/2026/09/21/origin_6624212_4829699.png",
        "note": "新上架 · 8 分 · 暂无排名 · 上线 2024/01/02"
      },
      {
        "n": "哥特废墟",
        "tier": "奢華",
        "img": "https://img1b.gamersky.com/new/recommend/2026/06/22/origin_2972974_2180630.png",
        "note": "新上架 · 8 分 · 暂无排名 · 上线 2024/01/02"
      },
      {
        "n": "星光漫游",
        "tier": "精選",
        "img": "https://img1b.gamersky.com/new/recommend/2026/06/11/origin_2972974_2148548.png",
        "note": "新上架 · 8 分 · 暂无排名 · 上线 2024/01/02"
      },
      {
        "n": "源晶工程",
        "tier": "奢華",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/18/origin_6624212_1791237.png",
        "note": "新上架 · 8 分 · 暂无排名 · 上线 2024/01/02"
      },
      {
        "n": "虫巢心智",
        "tier": "奢華",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/22/origin_1912509_1797610.png",
        "note": "新上架 · 7.5 分 · 暂无排名 · 上线 2024/01/02"
      },
      {
        "n": "赛博奇兵",
        "tier": "奢華",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/22/origin_1912509_1797606.png",
        "note": "新上架 · 7.5 分 · 暂无排名 · 上线 2024/01/02"
      },
      {
        "n": "迷邃海渊",
        "tier": "精選",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/22/origin_1912509_1797619.png",
        "note": "新上架 · 7.33 分 · 暂无排名 · 上线 2024/01/02"
      },
      {
        "n": "狼人猎手",
        "tier": "奢華",
        "img": "https://img1b.gamersky.com/new/recommend/2026/06/22/origin_2972974_2180649.png",
        "note": "新上架 · 7.25 分 · 暂无排名 · 上线 2024/01/02"
      },
      {
        "n": "氮气加速",
        "tier": "精選",
        "img": "https://img1b.gamersky.com/new/recommend/2026/02/02/origin_3845393_1884686.png",
        "note": "新上架 · 6.93 分 · 暂无排名 · 上线 2024/01/02"
      },
      {
        "n": "逐光",
        "tier": "奢華",
        "img": "https://img1b.gamersky.com/new/recommend/2026/08/06/origin_6624212_3746359.png",
        "note": "新上架 · 6.04 分 · 暂无排名 · 上线 2024/01/02"
      }
    ],
    "w16": [
      {
        "n": "天界神兵",
        "tier": "尊爵 · 1290 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/18/origin_6624212_1791423.png",
        "note": "第 5 名 · 8.95 分 · 1455 人评分"
      },
      {
        "n": "盖亚的复仇",
        "tier": "尊爵 · 1290 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/19/origin_6095400_1792811.png",
        "note": "第 60 名 · 7.86 分 · 552 人评分"
      },
      {
        "n": "奇幻朋克",
        "tier": "尊爵 · 1290 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/17/origin_1915715_1790176.png",
        "note": "第 251 名 · 5.81 分 · 300 人评分"
      },
      {
        "n": "涂鸦艺廊",
        "tier": "精選 · 590 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/17/origin_1915715_1790255.png",
        "note": "第 265 名 · 5.72 分 · 90 人评分"
      },
      {
        "n": "橙色疾影",
        "tier": "精選 · 590 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2024/04/17/origin_8204994_648140.png",
        "note": "第 267 名 · 5.69 分 · 78 人评分"
      },
      {
        "n": "废土",
        "tier": "奢華 · 890 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/17/origin_1915715_1790281.png",
        "note": "第 315 名 · 5.17 分 · 75 人评分"
      },
      {
        "n": "琉璃幻梦",
        "tier": "精選 · 590 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/16/origin_6095400_1787816.png",
        "note": "第 318 名 · 5.2 分 · 60 人评分"
      },
      {
        "n": "寒冬兵器",
        "tier": "奢華 · 890 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/17/origin_1915715_1790259.png",
        "note": "第 319 名 · 5.22 分 · 57 人评分"
      },
      {
        "n": "冬季仙境",
        "tier": "奢華 · 890 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/23/origin_6624212_1799358.png",
        "note": "第 353 名 · 4.9 分 · 63 人评分"
      },
      {
        "n": "魄月玄兔",
        "tier": "奢華 · 890 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/19/origin_6095400_1793098.png",
        "note": "第 394 名 · 4.57 分 · 69 人评分"
      },
      {
        "n": "涂鸦伙伴",
        "tier": "尊爵 · 1290 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2026/07/28/origin_6624212_3113486.png",
        "note": "第 401 名 · 4.46 分 · 105 人评分"
      },
      {
        "n": "黑市",
        "tier": "尊爵 · 1290 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2026/04/15/origin_6624212_2017636.png",
        "note": "第 426 名 · 4.31 分 · 96 人评分"
      },
      {
        "n": "铬金引擎",
        "tier": "奢華 · 890 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2026/04/23/origin_6624212_2034159.png",
        "note": "第 445 名 · 4.11 分 · 111 人评分"
      },
      {
        "n": "猩红猛兽",
        "tier": "尊爵 · 1290 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/22/origin_1912509_1797689.png",
        "note": "第 467 名 · 3.83 分 · 111 人评分"
      },
      {
        "n": "沙尘幻旅",
        "tier": "奢華",
        "img": "https://img1b.gamersky.com/new/recommend/2023/10/27/origin_4755670_247201.png",
        "note": "新上架 · 10 分 · 暂无排名 · 上线 2026/11/26"
      },
      {
        "n": "哥特废墟",
        "tier": "奢華",
        "img": "https://img1b.gamersky.com/new/recommend/2026/06/22/origin_2972974_2180627.png",
        "note": "新上架 · 9.2 分 · 暂无排名 · 上线 2024/01/02"
      },
      {
        "n": "时装",
        "tier": "精選",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/19/origin_6095400_1793479.png",
        "note": "新上架 · 9.2 分 · 暂无排名 · 上线 2024/01/02"
      },
      {
        "n": "天籁之钢",
        "tier": "奢華",
        "img": "https://img1b.gamersky.com/new/recommend/2026/06/22/origin_2972974_2180625.png",
        "note": "新上架 · 8.5 分 · 暂无排名 · 上线 2024/01/02"
      },
      {
        "n": "匠心瓷绘",
        "tier": "奢華",
        "img": "https://img1b.gamersky.com/new/recommend/2026/02/02/origin_3845393_1884701.png",
        "note": "新上架 · 8.43 分 · 暂无排名 · 上线 2024/01/02"
      },
      {
        "n": "灵狐魅影",
        "tier": "精選",
        "img": "https://img1b.gamersky.com/new/recommend/2026/09/21/origin_6624212_4829708.png",
        "note": "新上架 · 8 分 · 暂无排名 · 上线 2024/01/02"
      },
      {
        "n": "符文之石",
        "tier": "精選",
        "img": "https://img1b.gamersky.com/new/recommend/2026/06/11/origin_2972974_2148553.png",
        "note": "新上架 · 7.33 分 · 暂无排名 · 上线 2024/01/02"
      },
      {
        "n": "霓帧牛蛙",
        "tier": "精選",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/22/origin_1912509_1797625.png",
        "note": "新上架 · 7 分 · 暂无排名 · 上线 2024/01/02"
      },
      {
        "n": "809特遣队",
        "tier": "奢華",
        "img": "https://img1b.gamersky.com/new/recommend/2026/04/08/origin_3845393_2004175.png",
        "note": "新上架 · 6.5 分 · 暂无排名 · 上线 2024/01/02"
      },
      {
        "n": "午夜荧光",
        "tier": "精選",
        "img": "https://img1b.gamersky.com/new/recommend/2026/08/06/origin_6624212_3746322.png",
        "note": "新上架 · 6 分 · 暂无排名 · 上线 2024/01/02"
      },
      {
        "n": "超能冲撞",
        "tier": "精選",
        "img": "https://img1b.gamersky.com/new/recommend/2026/06/22/origin_2972974_2180611.png",
        "note": "新上架 · 6 分 · 暂无排名 · 上线 2024/01/02"
      },
      {
        "n": "特战队：眼镜蛇",
        "tier": "精選",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/22/origin_1912509_1797595.png",
        "note": "新上架 · 6 分 · 暂无排名 · 上线 2024/01/02"
      },
      {
        "n": "质感轻奢",
        "tier": "精選",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/18/origin_6624212_1791326.png",
        "note": "新上架 · 6 分 · 暂无排名 · 上线 2024/01/02"
      },
      {
        "n": "晴空飞猪",
        "tier": "精選",
        "img": "https://img1b.gamersky.com/new/recommend/2026/02/02/origin_3845393_1884694.png",
        "note": "新上架 · 5.67 分 · 暂无排名 · 上线 2024/01/02"
      }
    ],
    "w17": [
      {
        "n": "创·纪元",
        "tier": "限定 · 1690 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2026/03/30/origin_6624212_1980948.png",
        "note": "第 55 名 · 7.87 分 · 2823 人评分"
      },
      {
        "n": "极客星喵",
        "tier": "奢華 · 890 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2026/04/08/origin_3845393_2004203.png",
        "note": "第 56 名 · 7.88 分 · 2475 人评分"
      },
      {
        "n": "海洋旅者",
        "tier": "奢華 · 890 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2026/09/08/origin_6624212_4800707.png",
        "note": "第 152 名 · 6.96 分 · 144 人评分"
      }
    ],
    "w18": [
      {
        "n": "堕天遗武",
        "tier": "尊爵 · 1290 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/19/origin_6095400_1793081.png",
        "note": "第 3 名 · 9.02 分 · 7884 人评分"
      },
      {
        "n": "起源",
        "tier": "尊爵 · 1290 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/17/origin_1915715_1789618.png",
        "note": "第 25 名 · 8.34 分 · 4020 人评分"
      },
      {
        "n": "离子武器",
        "tier": "尊爵 · 1290 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/19/origin_6095400_1792914.png",
        "note": "第 27 名 · 8.29 分 · 2820 人评分"
      },
      {
        "n": "千灵华绽",
        "tier": "限定 · 1590 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2026/08/12/origin_6624212_3757828.png",
        "note": "第 30 名 · 8.19 分 · 2163 人评分"
      },
      {
        "n": "掠影",
        "tier": "尊爵 · 1290 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2023/02/24/origin_573639_32910.png",
        "note": "第 32 名 · 8.16 分 · 603 人评分"
      },
      {
        "n": "偃月苍龙",
        "tier": "限定 · 1590 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/19/origin_6095400_1793620.png",
        "note": "第 39 名 · 8.15 分 · 1848 人评分"
      },
      {
        "n": "归零者",
        "tier": "限定 · 1590 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2026/06/08/origin_3845393_2139893.png",
        "note": "第 40 名 · 8.14 分 · 1332 人评分"
      },
      {
        "n": "沙场老兵",
        "tier": "精選 · 590 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/21/origin_6624212_1796270.png",
        "note": "第 132 名 · 7.2 分 · 486 人评分"
      },
      {
        "n": "狂沙噬天",
        "tier": "尊爵 · 1290 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/22/origin_1912509_1797568.png",
        "note": "第 146 名 · 7.03 分 · 759 人评分"
      },
      {
        "n": "盖世英雄",
        "tier": "尊爵 · 1290 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2026/01/20/origin_7239965_1854583.png",
        "note": "第 148 名 · 7.04 分 · 666 人评分"
      },
      {
        "n": "全息波普2.0",
        "tier": "限定 · 1590 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2026/01/27/origin_1912974_1870671.png",
        "note": "第 159 名 · 6.87 分 · 492 人评分"
      },
      {
        "n": "光明哨兵",
        "tier": "限定 · 1590 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/21/origin_6624212_1796382.png",
        "note": "第 176 名 · 6.63 分 · 360 人评分"
      },
      {
        "n": "极地热播",
        "tier": "奢華 · 890 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2026/08/06/origin_6624212_3746389.png",
        "note": "第 189 名 · 6.52 分 · 126 人评分"
      },
      {
        "n": "冰点凝冻",
        "tier": "尊爵 · 1290 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/22/origin_1912509_1797728.png",
        "note": "第 207 名 · 6.25 分 · 327 人评分"
      },
      {
        "n": "白日幻梦",
        "tier": "精選 · 590 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2023/08/09/origin_6095400_138264.png",
        "note": "第 240 名 · 6 分 · 30 人评分"
      },
      {
        "n": "奇幻朋克//2.0",
        "tier": "尊爵 · 1290 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2023/02/24/origin_573639_32899.png",
        "note": "第 241 名 · 6 分 · 2 人评分"
      },
      {
        "n": "幻灵九尾",
        "tier": "限定 · 1690 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2026/05/22/origin_6624212_2098033.png",
        "note": "第 244 名 · 5.89 分 · 390 人评分"
      },
      {
        "n": "赤影天骁",
        "tier": "限定 · 1690 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2026/02/16/origin_3845393_1910093.png",
        "note": "第 258 名 · 5.75 分 · 666 人评分"
      },
      {
        "n": "墨武",
        "tier": "究極 · 1790 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2026/08/06/origin_6624212_3746409.png",
        "note": "第 261 名 · 5.68 分 · 357 人评分"
      },
      {
        "n": "醒狮",
        "tier": "限定 · 1690 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/18/origin_6624212_1791660.png",
        "note": "第 271 名 · 5.58 分 · 330 人评分"
      },
      {
        "n": "万铀引力辐爆者",
        "tier": "尊爵 · 1290 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/17/origin_1915715_1790132.png",
        "note": "第 272 名 · 5.58 分 · 246 人评分"
      },
      {
        "n": "青瓷龙韵",
        "tier": "尊爵 · 1290 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/22/origin_1912509_1797761.png",
        "note": "第 278 名 · 5.5 分 · 345 人评分"
      },
      {
        "n": "红鳞松叶",
        "tier": "奢華 · 890 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/16/origin_6095400_1788208.png",
        "note": "第 279 名 · 5.52 分 · 234 人评分"
      },
      {
        "n": "异彩晶棱",
        "tier": "奢華 · 890 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/16/origin_6095400_1787985.png",
        "note": "第 282 名 · 5.5 分 · 78 人评分"
      },
      {
        "n": "晶态集成",
        "tier": "精選 · 590 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2026/05/06/origin_3845393_2058489.png",
        "note": "第 292 名 · 5.35 分 · 102 人评分"
      },
      {
        "n": "虎魄春明",
        "tier": "奢華 · 890 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/16/origin_6095400_1788239.png",
        "note": "第 317 名 · 5.16 分 · 69 人评分"
      },
      {
        "n": "炽羽天袭",
        "tier": "限定 · 1590 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2026/11/09/origin_1911340_9369422.png",
        "note": "第 326 名 · 5.14 分 · 105 人评分"
      },
      {
        "n": "星航勇进",
        "tier": "精選 · 590 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/18/origin_6624212_1791206.png",
        "note": "第 327 名 · 5.12 分 · 87 人评分"
      },
      {
        "n": "皓月幽森",
        "tier": "奢華 · 890 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/18/origin_6624212_1791210.png",
        "note": "第 331 名 · 5.11 分 · 60 人评分"
      },
      {
        "n": "极简主义",
        "tier": "奢華 · 890 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2026/03/26/origin_3845393_1970587.png",
        "note": "第 351 名 · 4.91 分 · 108 人评分"
      },
      {
        "n": "无畏契约GO！第二卷",
        "tier": "尊爵 · 1290 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2026/08/11/origin_6624212_3755374.png",
        "note": "第 362 名 · 4.78 分 · 69 人评分"
      },
      {
        "n": "合金突袭",
        "tier": "精選 · 590 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/16/origin_6095400_1787741.png",
        "note": "第 363 名 · 4.8 分 · 66 人评分"
      },
      {
        "n": "多边形",
        "tier": "精選 · 590 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/18/origin_6624212_1791328.png",
        "note": "第 378 名 · 4.67 分 · 69 人评分"
      },
      {
        "n": "MK.VII 自由强袭",
        "tier": "奢華 · 890 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2024/02/22/origin_1915712_537430.png",
        "note": "第 384 名 · 4.67 分 · 6 人评分"
      },
      {
        "n": "无垠星环",
        "tier": "尊爵 · 1290 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/17/origin_1915715_1790075.png",
        "note": "第 439 名 · 4.07 分 · 171 人评分"
      },
      {
        "n": "咒缚双界",
        "tier": "尊爵 · 1290 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/21/origin_6624212_1796405.png",
        "note": "第 478 名 · 3.75 分 · 204 人评分"
      },
      {
        "n": "源晶工程",
        "tier": "奢華",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/18/origin_6624212_1791235.png",
        "note": "新上架 · 8.86 分 · 暂无排名 · 上线 2024/01/02"
      },
      {
        "n": "氮气加速",
        "tier": "精選",
        "img": "https://img1b.gamersky.com/new/recommend/2026/02/02/origin_3845393_1884680.png",
        "note": "新上架 · 8.67 分 · 暂无排名 · 上线 2024/01/02"
      },
      {
        "n": "创世纪",
        "tier": "奢華",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/19/origin_6095400_1793311.png",
        "note": "新上架 · 8.33 分 · 暂无排名 · 上线 2024/01/02"
      },
      {
        "n": "喷火式",
        "tier": "精選",
        "img": "https://img1b.gamersky.com/new/recommend/2026/04/08/origin_3845393_2004199.png",
        "note": "新上架 · 8 分 · 暂无排名 · 上线 2024/01/02"
      },
      {
        "n": "虹光荆棘",
        "tier": "奢華",
        "img": "https://img1b.gamersky.com/new/recommend/2026/06/11/origin_2972974_2148523.png",
        "note": "新上架 · 7.14 分 · 暂无排名 · 上线 2024/01/02"
      },
      {
        "n": "铁甲骑兵",
        "tier": "奢華",
        "img": "https://img1b.gamersky.com/new/recommend/2026/09/22/origin_1911340_4832094.png",
        "note": "新上架 · 6.88 分 · 暂无排名 · 上线 2024/01/02"
      },
      {
        "n": "金属浪潮",
        "tier": "奢華",
        "img": "https://img1b.gamersky.com/new/recommend/2026/08/06/origin_6624212_3746346.png",
        "note": "新上架 · 6 分 · 暂无排名 · 上线 2024/01/02"
      },
      {
        "n": "烈火狂鲨",
        "tier": "精選",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/22/origin_1912509_1797623.png",
        "note": "新上架 · 6 分 · 暂无排名 · 上线 2024/01/02"
      },
      {
        "n": "胡桃狂想",
        "tier": "精選",
        "img": "https://img1b.gamersky.com/new/recommend/2023/10/27/origin_4755670_247191.png",
        "note": "新上架 · 0 分 · 暂无排名 · 上线 2026/11/26"
      }
    ],
    "w19": [
      {
        "n": "奇点",
        "tier": "限定 · 1590 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2026/02/22/origin_6624212_1917908.png",
        "note": "第 4 名 · 9.04 分 · 3891 人评分"
      },
      {
        "n": "沙场老兵",
        "tier": "精選 · 590 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/21/origin_6624212_1796272.png",
        "note": "第 168 名 · 6.69 分 · 501 人评分"
      },
      {
        "n": "光明哨兵",
        "tier": "限定 · 1590 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/21/origin_6624212_1796373.png",
        "note": "第 175 名 · 6.62 分 · 1068 人评分"
      },
      {
        "n": "超限推进",
        "tier": "限定 · 1690 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/19/origin_6095400_1793171.png",
        "note": "第 193 名 · 6.4 分 · 642 人评分"
      },
      {
        "n": "浪漫雪国",
        "tier": "奢華 · 890 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/22/origin_1912509_1797631.png",
        "note": "第 195 名 · 6.36 分 · 408 人评分"
      },
      {
        "n": "盖亚的复仇2.0",
        "tier": "尊爵 · 1290 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2026/05/26/origin_6624212_2107573.png",
        "note": "第 197 名 · 6.45 分 · 390 人评分"
      },
      {
        "n": "盖世英雄",
        "tier": "尊爵 · 1290 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2026/01/20/origin_7239965_1854540.png",
        "note": "第 205 名 · 6.3 分 · 651 人评分"
      },
      {
        "n": "青瓷龙韵",
        "tier": "尊爵 · 1290 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/22/origin_1912509_1797765.png",
        "note": "第 245 名 · 5.89 分 · 384 人评分"
      },
      {
        "n": "汪牌特工",
        "tier": "奢華 · 890 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2026/06/12/origin_2972974_2151741.png",
        "note": "第 257 名 · 5.76 分 · 75 人评分"
      },
      {
        "n": "怒海惊澜",
        "tier": "限定 · 1590 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/19/origin_6095400_1793843.png",
        "note": "第 306 名 · 5.22 分 · 2913 人评分"
      },
      {
        "n": "星航勇进",
        "tier": "精選 · 590 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/18/origin_6624212_1791204.png",
        "note": "第 343 名 · 5 分 · 99 人评分"
      },
      {
        "n": "极简主义",
        "tier": "奢華 · 890 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2026/03/26/origin_3845393_1970585.png",
        "note": "第 345 名 · 5 分 · 93 人评分"
      },
      {
        "n": "异彩晶棱",
        "tier": "奢華 · 890 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/16/origin_6095400_1787988.png",
        "note": "第 346 名 · 4.96 分 · 78 人评分"
      },
      {
        "n": "无畏契约GO！第二卷",
        "tier": "尊爵 · 1290 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2026/08/11/origin_6624212_3755373.png",
        "note": "第 354 名 · 4.94 分 · 51 人评分"
      },
      {
        "n": "樱花",
        "tier": "奢華 · 890 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/17/origin_1915715_1790264.png",
        "note": "第 379 名 · 4.74 分 · 66 人评分"
      },
      {
        "n": "泰坦兵器",
        "tier": "奢華 · 890 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/16/origin_6095400_1788014.png",
        "note": "第 392 名 · 4.56 分 · 81 人评分"
      },
      {
        "n": "炽红快攻",
        "tier": "精選 · 590 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/18/origin_6624212_1791200.png",
        "note": "第 418 名 · 4.35 分 · 60 人评分"
      },
      {
        "n": "金纹世家",
        "tier": "奢華 · 890 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/18/origin_6624212_1791217.png",
        "note": "第 419 名 · 4.35 分 · 57 人评分"
      },
      {
        "n": "金角生辉",
        "tier": "尊爵 · 1290 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/18/origin_6624212_1791757.png",
        "note": "第 443 名 · 4.06 分 · 135 人评分"
      },
      {
        "n": "迷邃星云",
        "tier": "尊爵 · 1290 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/17/origin_1915715_1790234.png",
        "note": "第 490 名 · 3.56 分 · 111 人评分"
      },
      {
        "n": "涂鸦伙伴",
        "tier": "尊爵 · 1290 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2026/07/28/origin_6624212_3113483.png",
        "note": "第 509 名 · 3 分 · 144 人评分"
      },
      {
        "n": "奇幻朋克//2.0",
        "tier": "尊爵 · 1290 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2023/02/22/origin_573639_31243.png",
        "note": "第 510 名 · 2 分 · 1 人评分"
      },
      {
        "n": "本色混搭",
        "tier": "精選",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/18/origin_6624212_1791320.png",
        "note": "新上架 · 10 分 · 暂无排名 · 上线 2024/01/02"
      },
      {
        "n": "虫巢心智",
        "tier": "奢華",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/22/origin_1912509_1797611.png",
        "note": "新上架 · 8.67 分 · 暂无排名 · 上线 2024/01/02"
      },
      {
        "n": "喷火式",
        "tier": "精選",
        "img": "https://img1b.gamersky.com/new/recommend/2026/04/08/origin_3845393_2004200.png",
        "note": "新上架 · 8.5 分 · 暂无排名 · 上线 2024/01/02"
      },
      {
        "n": "霓帧牛蛙",
        "tier": "精選",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/22/origin_1912509_1797626.png",
        "note": "新上架 · 8 分 · 暂无排名 · 上线 2024/01/02"
      },
      {
        "n": "金鸾之翼",
        "tier": "精選",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/19/origin_6095400_1793334.png",
        "note": "新上架 · 8 分 · 暂无排名 · 上线 2024/01/02"
      },
      {
        "n": "超能冲撞",
        "tier": "精選",
        "img": "https://img1b.gamersky.com/new/recommend/2026/06/22/origin_2972974_2180613.png",
        "note": "新上架 · 7.33 分 · 暂无排名 · 上线 2024/01/02"
      },
      {
        "n": "小怪兽",
        "tier": "精選",
        "img": "https://img1b.gamersky.com/new/recommend/2026/09/20/origin_6624212_4828022.png",
        "note": "新上架 · 6.8 分 · 暂无排名 · 上线 2024/01/02"
      },
      {
        "n": "晴空飞猪",
        "tier": "精選",
        "img": "https://img1b.gamersky.com/new/recommend/2026/02/02/origin_3845393_1884693.png",
        "note": "新上架 · 6.67 分 · 暂无排名 · 上线 2024/01/02"
      },
      {
        "n": "萌彩剪影",
        "tier": "精選",
        "img": "https://img1b.gamersky.com/new/recommend/2023/10/27/origin_4755670_247196.png",
        "note": "新上架 · 0 分 · 暂无排名 · 上线 2026/11/26"
      }
    ],
    "w20": [
      {
        "n": "紫阙金琅//2.0",
        "tier": "尊爵 · 1290 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/19/origin_6095400_1793110.png",
        "note": "第 36 名 · 8.05 分 · 3360 人评分"
      },
      {
        "n": "艾沃莉的梦之翼",
        "tier": "究極 · 1790 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/26/origin_1912972_1803829.png",
        "note": "第 44 名 · 8.03 分 · 3702 人评分"
      },
      {
        "n": "砰砰特攻队",
        "tier": "限定 · 1590 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/21/origin_6624212_1796328.png",
        "note": "第 57 名 · 7.88 分 · 1461 人评分"
      },
      {
        "n": "神罚",
        "tier": "精選 · 590 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/16/origin_6095400_1787900.png",
        "note": "第 65 名 · 7.78 分 · 1776 人评分"
      },
      {
        "n": "毁灭骑士",
        "tier": "限定 · 1590 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2024/10/23/origin_1915721_1011771.png",
        "note": "第 102 名 · 7.46 分 · 189 人评分"
      },
      {
        "n": "天界神兵2.0",
        "tier": "尊爵 · 1290 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2026/06/16/origin_2972974_2162838.png",
        "note": "第 114 名 · 7.43 分 · 612 人评分"
      },
      {
        "n": "全息波普",
        "tier": "限定 · 1590 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/18/origin_6624212_1791725.png",
        "note": "第 138 名 · 7.05 分 · 498 人评分"
      },
      {
        "n": "狂沙噬天",
        "tier": "尊爵 · 1290 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/22/origin_1912509_1797555.png",
        "note": "第 185 名 · 6.52 分 · 501 人评分"
      },
      {
        "n": "狂翼掠空",
        "tier": "奢華 · 890 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2026/07/15/origin_6624212_2926039.png",
        "note": "第 208 名 · 6.28 分 · 129 人评分"
      },
      {
        "n": "光明哨兵//2.0",
        "tier": "限定 · 1590 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2026/04/07/origin_6624212_2001730.png",
        "note": "第 227 名 · 6.07 分 · 294 人评分"
      },
      {
        "n": "水晶誓约",
        "tier": "限定 · 1590 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2026/02/12/origin_6624212_1903680.png",
        "note": "第 285 名 · 5.39 分 · 1398 人评分"
      },
      {
        "n": "巨神铁甲",
        "tier": "奢華 · 890 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/18/origin_6624212_1791336.png",
        "note": "第 289 名 · 5.41 分 · 249 人评分"
      },
      {
        "n": "极客星喵",
        "tier": "奢華 · 890 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2026/04/08/origin_3845393_2004204.png",
        "note": "第 301 名 · 5.32 分 · 144 人评分"
      },
      {
        "n": "炽鳞巡游",
        "tier": "尊爵 · 1290 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2026/03/03/origin_6624212_1931350.png",
        "note": "第 464 名 · 3.79 分 · 402 人评分"
      },
      {
        "n": "炫彩澎湃",
        "tier": "精選 · 590 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/18/origin_6624212_1791225.png",
        "note": "第 479 名 · 3.73 分 · 126 人评分"
      },
      {
        "n": "异形猎人",
        "tier": "尊爵 · 1290 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2026/01/06/origin_1912972_1821720.png",
        "note": "第 494 名 · 3.52 分 · 210 人评分"
      },
      {
        "n": "符文之石",
        "tier": "精選",
        "img": "https://img1b.gamersky.com/new/recommend/2026/06/11/origin_2972974_2148555.png",
        "note": "新上架 · 10 分 · 暂无排名 · 上线 2024/01/02"
      },
      {
        "n": "特战队：眼镜蛇",
        "tier": "精選",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/22/origin_1912509_1797587.png",
        "note": "新上架 · 10 分 · 暂无排名 · 上线 2024/01/02"
      },
      {
        "n": "心动马力",
        "tier": "精選",
        "img": "https://img1b.gamersky.com/new/recommend/2026/03/03/origin_6624212_1931074.png",
        "note": "新上架 · 7.82 分 · 暂无排名 · 上线 2024/01/02"
      },
      {
        "n": "凌云天纵",
        "tier": "精選",
        "img": "https://img1b.gamersky.com/new/recommend/2026/08/06/origin_6624212_3746331.png",
        "note": "新上架 · 7.71 分 · 暂无排名 · 上线 2024/01/02"
      },
      {
        "n": "氮气加速",
        "tier": "精選",
        "img": "https://img1b.gamersky.com/new/recommend/2026/02/02/origin_3845393_1884682.png",
        "note": "新上架 · 7.33 分 · 暂无排名 · 上线 2024/01/02"
      },
      {
        "n": "狼人猎手",
        "tier": "奢華",
        "img": "https://img1b.gamersky.com/new/recommend/2026/06/22/origin_2972974_2180648.png",
        "note": "新上架 · 6 分 · 暂无排名 · 上线 2024/01/02"
      }
    ],
    "w21": [
      {
        "n": "威龙之刃",
        "tier": "尊爵 · 3180 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2026/02/02/origin_3845393_1884667.png",
        "note": "第 33 名 · 8.13 分 · 15858 人评分"
      },
      {
        "n": "剥皮小刀",
        "tier": "尊爵 · 2580 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2026/01/06/origin_1912972_1821722.png",
        "note": "第 34 名 · 8.13 分 · 11676 人评分"
      },
      {
        "n": "紫金爪刀",
        "tier": "尊爵 · 2580 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/19/origin_6095400_1793119.png",
        "note": "第 62 名 · 7.83 分 · 8550 人评分"
      },
      {
        "n": "2022全球冠军赛 蝴蝶刀",
        "tier": "限定 · 3780 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2026/09/15/origin_6624212_4816322.png",
        "note": "第 64 名 · 7.79 分 · 3375 人评分"
      },
      {
        "n": "镭切",
        "tier": "限定 · 3780 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2026/03/30/origin_6624212_1980961.png",
        "note": "第 67 名 · 7.75 分 · 7275 人评分"
      },
      {
        "n": "穿花蝴蝶",
        "tier": "尊爵 · 2580 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2026/04/15/origin_6624212_2017637.png",
        "note": "第 69 名 · 7.67 分 · 5274 人评分"
      },
      {
        "n": "2021全球冠军赛 爪刀",
        "tier": "限定 · 3780 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2026/04/24/origin_6624212_2036163.png",
        "note": "第 70 名 · 7.66 分 · 5202 人评分"
      },
      {
        "n": "天御刀",
        "tier": "尊爵 · 3180 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2026/06/16/origin_2972974_2162846.png",
        "note": "第 71 名 · 7.75 分 · 4191 人评分"
      },
      {
        "n": "灵魂冲击 镰刃",
        "tier": "尊爵 · 2580 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/22/origin_1912509_1797704.png",
        "note": "第 72 名 · 7.75 分 · 2541 人评分"
      },
      {
        "n": "VCT 2025 爪刀",
        "tier": "限定 · 3780 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/19/origin_6095400_1792893.png",
        "note": "第 82 名 · 7.63 分 · 11007 人评分"
      },
      {
        "n": "青瓷龙韵",
        "tier": "尊爵 · 2580 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/22/origin_1912509_1797773.png",
        "note": "第 83 名 · 7.57 分 · 4794 人评分"
      },
      {
        "n": "追魂",
        "tier": "限定 · 3780 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2026/08/27/origin_6624212_4563015.png",
        "note": "第 86 名 · 7.56 分 · 2346 人评分"
      },
      {
        "n": "天玄刀",
        "tier": "尊爵 · 2580 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/18/origin_6624212_1791468.png",
        "note": "第 87 名 · 7.62 分 · 2229 人评分"
      },
      {
        "n": "影刃",
        "tier": "尊爵 · 2580 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2023/02/24/origin_573639_32836.png",
        "note": "第 89 名 · 7.6 分 · 1017 人评分"
      },
      {
        "n": "离火刃",
        "tier": "限定 · 3180 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2026/02/16/origin_3845393_1910102.png",
        "note": "第 94 名 · 7.51 分 · 11094 人评分"
      },
      {
        "n": "墨锋",
        "tier": "究極 · 3580 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2026/08/06/origin_6624212_3746417.png",
        "note": "第 96 名 · 7.51 分 · 2418 人评分"
      },
      {
        "n": "落英飞旋",
        "tier": "限定 · 3180 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2026/08/12/origin_6624212_3757836.png",
        "note": "第 97 名 · 7.5 分 · 1800 人评分"
      },
      {
        "n": "神罚 军刀",
        "tier": "精選 · 1180 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/16/origin_6095400_1787902.png",
        "note": "第 106 名 · 7.36 分 · 3339 人评分"
      },
      {
        "n": "世界波",
        "tier": "尊爵 · 3180 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2026/07/09/origin_6624212_2758793.png",
        "note": "第 110 名 · 7.39 分 · 1902 人评分"
      },
      {
        "n": "澄湖潋滟",
        "tier": "奢華 · 1780 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/16/origin_6095400_1788216.png",
        "note": "第 116 名 · 7.27 分 · 2349 人评分"
      },
      {
        "n": "噬影者 簇刃",
        "tier": "限定 · 3780 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2025/03/03/origin_7239965_1203155.png",
        "note": "第 121 名 · 7.31 分 · 147 人评分"
      },
      {
        "n": "推进模式：前进四！",
        "tier": "限定 · 3380 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/19/origin_6095400_1793180.png",
        "note": "第 123 名 · 7.21 分 · 2238 人评分"
      },
      {
        "n": "盖亚之愠",
        "tier": "尊爵 · 2580 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2026/05/26/origin_6624212_2107589.png",
        "note": "第 136 名 · 7.08 分 · 810 人评分"
      },
      {
        "n": "光息飘移 苦无",
        "tier": "尊爵 · 2580 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2026/01/15/origin_1912509_1842519.png",
        "note": "第 140 名 · 7.05 分 · 3411 人评分"
      },
      {
        "n": "荧光刀",
        "tier": "限定 · 3180 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/21/origin_6624212_1796310.png",
        "note": "第 142 名 · 7.01 分 · 1311 人评分"
      },
      {
        "n": "堕天遗武 仪式匕首",
        "tier": "尊爵 · 2580 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/19/origin_6095400_1793087.png",
        "note": "第 143 名 · 6.98 分 · 984 人评分"
      },
      {
        "n": "定海神珍",
        "tier": "尊爵 · 3180 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2026/01/20/origin_7239965_1854593.png",
        "note": "第 144 名 · 6.95 分 · 864 人评分"
      },
      {
        "n": "艾沃莉的魔法棒",
        "tier": "究極 · 3580 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/26/origin_1912972_1803841.png",
        "note": "第 153 名 · 6.94 分 · 1524 人评分"
      },
      {
        "n": "幻尾刺",
        "tier": "限定 · 3780 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2026/05/22/origin_6624212_2098042.png",
        "note": "第 154 名 · 6.91 分 · 1296 人评分"
      },
      {
        "n": "侦察力量 蝴蝶刀",
        "tier": "尊爵 · 2580 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/18/origin_6624212_1791604.png",
        "note": "第 155 名 · 6.86 分 · 1179 人评分"
      },
      {
        "n": "圣石匕首",
        "tier": "限定 · 3180 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2026/04/07/origin_6624212_2001744.png",
        "note": "第 156 名 · 6.92 分 · 765 人评分"
      },
      {
        "n": "怒海惊澜",
        "tier": "限定 · 3180 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/19/origin_6095400_1793855.png",
        "note": "第 163 名 · 6.78 分 · 10155 人评分"
      },
      {
        "n": "魄月玄刃",
        "tier": "奢華 · 2580 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/19/origin_6095400_1793101.png",
        "note": "第 164 名 · 6.78 分 · 801 人评分"
      },
      {
        "n": "夜之蝴蝶",
        "tier": "限定 · 2580 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2026/08/11/origin_6624212_3755376.png",
        "note": "第 169 名 · 6.66 分 · 489 人评分"
      },
      {
        "n": "MK.VII 自由强袭 军刀",
        "tier": "奢華 · 1780 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2024/02/22/origin_1915712_537443.png",
        "note": "第 179 名 · 6.58 分 · 144 人评分"
      },
      {
        "n": "破败王者之残刃",
        "tier": "限定 · 3180 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2026/07/20/origin_6624212_2963214.png",
        "note": "第 186 名 · 6.51 分 · 444 人评分"
      },
      {
        "n": "全息匕首",
        "tier": "限定 · 3180 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/18/origin_6624212_1791744.png",
        "note": "第 194 名 · 6.35 分 · 459 人评分"
      },
      {
        "n": "再见安打",
        "tier": "尊爵 · 2580 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/16/origin_6095400_1788222.png",
        "note": "第 198 名 · 6.42 分 · 378 人评分"
      },
      {
        "n": "狂沙噬天",
        "tier": "尊爵 · 2580 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/22/origin_1912509_1797578.png",
        "note": "第 213 名 · 6.15 分 · 762 人评分"
      },
      {
        "n": "辐爆之杖",
        "tier": "尊爵 · 2580 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/17/origin_1915715_1790154.png",
        "note": "第 217 名 · 6.22 分 · 375 人评分"
      },
      {
        "n": "龙骧三界",
        "tier": "限定 · 3380 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2026/02/16/origin_3845393_1910097.png",
        "note": "第 222 名 · 6.06 分 · 1422 人评分"
      },
      {
        "n": "盖亚之怒",
        "tier": "尊爵 · 2580 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/19/origin_6095400_1792825.png",
        "note": "第 224 名 · 6.05 分 · 375 人评分"
      },
      {
        "n": "布灵布灵",
        "tier": "奢華 · 1780 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2026/09/22/origin_1911340_4832170.png",
        "note": "第 237 名 · 6 分 · 126 人评分"
      },
      {
        "n": "琉璃锻梦剑",
        "tier": "精選 · 1180 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/16/origin_6095400_1787852.png",
        "note": "第 246 名 · 5.87 分 · 285 人评分"
      },
      {
        "n": "巨神铁甲 短剑",
        "tier": "奢華 · 1780 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/18/origin_6624212_1791339.png",
        "note": "第 247 名 · 5.93 分 · 228 人评分"
      },
      {
        "n": "金琅斧",
        "tier": "尊爵 · 2580 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/18/origin_6624212_1791377.png",
        "note": "第 250 名 · 5.77 分 · 444 人评分"
      },
      {
        "n": "游刃有鱼",
        "tier": "奢華 · 1780 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2026/08/06/origin_6624212_3746397.png",
        "note": "第 253 名 · 5.84 分 · 192 人评分"
      },
      {
        "n": "橙色疾影 登山镐",
        "tier": "精選 · 1180 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2024/04/16/origin_8204994_648137.png",
        "note": "第 256 名 · 5.77 分 · 78 人评分"
      },
      {
        "n": "金角扇",
        "tier": "尊爵 · 2580 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/18/origin_6624212_1791762.png",
        "note": "第 269 名 · 5.59 分 · 402 人评分"
      },
      {
        "n": "冰点凝冻 动力锤",
        "tier": "尊爵 · 2580 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/22/origin_1912509_1797730.png",
        "note": "第 270 名 · 5.62 分 · 333 人评分"
      },
      {
        "n": "焦糖脆骨",
        "tier": "奢華 · 1780 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2026/06/12/origin_2972974_2151755.png",
        "note": "第 274 名 · 5.56 分 · 231 人评分"
      },
      {
        "n": "冥铁骑士团 战锤",
        "tier": "奢華 · 1780 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2026/07/01/origin_6624212_2198402.png",
        "note": "第 280 名 · 5.48 分 · 183 人评分"
      },
      {
        "n": "白日幻梦 撬棍",
        "tier": "精選 · 1180 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2023/08/09/origin_6095400_138266.png",
        "note": "第 294 名 · 5.37 分 · 57 人评分"
      },
      {
        "n": "灼骨锤",
        "tier": "尊爵 · 2580 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/22/origin_1912509_1797691.png",
        "note": "第 298 名 · 5.25 分 · 282 人评分"
      },
      {
        "n": "狂翼掠空 战壕刀",
        "tier": "奢華 · 1780 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2026/07/15/origin_6624212_2926049.png",
        "note": "第 299 名 · 5.34 分 · 183 人评分"
      },
      {
        "n": "祜刀",
        "tier": "奢華 · 1780 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/16/origin_6095400_1788242.png",
        "note": "第 300 名 · 5.26 分 · 168 人评分"
      },
      {
        "n": "手工达人 战斧",
        "tier": "奢華 · 1780 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2026/02/09/origin_6624212_1899484.png",
        "note": "第 308 名 · 5.23 分 · 195 人评分"
      },
      {
        "n": "极客星喵 军刀",
        "tier": "奢華 · 1780 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2026/04/08/origin_3845393_2004206.png",
        "note": "第 309 名 · 5.23 分 · 183 人评分"
      },
      {
        "n": "弧光拳刃",
        "tier": "尊爵 · 2580 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2023/02/24/origin_573639_32813.png",
        "note": "第 321 名 · 5.2 分 · 5 人评分"
      },
      {
        "n": "泰坦刺锤",
        "tier": "奢華 · 1780 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/16/origin_6095400_1788017.png",
        "note": "第 325 名 · 5.12 分 · 183 人评分"
      },
      {
        "n": "全息战斧",
        "tier": "限定 · 3180 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2026/01/27/origin_1912974_1870686.png",
        "note": "第 336 名 · 4.96 分 · 246 人评分"
      },
      {
        "n": "合金突袭",
        "tier": "精選 · 1180 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/16/origin_6095400_1787745.png",
        "note": "第 337 名 · 4.98 分 · 207 人评分"
      },
      {
        "n": "炽天之翼",
        "tier": "限定 · 3180 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2026/11/09/origin_1911340_9369477.png",
        "note": "第 342 名 · 5.03 分 · 111 人评分"
      },
      {
        "n": "个人近战单位",
        "tier": "究極 · 3580 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/19/origin_6095400_1793032.png",
        "note": "第 356 名 · 4.75 分 · 402 人评分"
      },
      {
        "n": "起源 环刃",
        "tier": "尊爵 · 2580 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/17/origin_1915715_1789649.png",
        "note": "第 357 名 · 4.79 分 · 243 人评分"
      },
      {
        "n": "毁灭战斧",
        "tier": "限定 · 3180 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2024/10/23/origin_1915721_1011783.png",
        "note": "第 360 名 · 4.82 分 · 102 人评分"
      },
      {
        "n": "雪季巡游",
        "tier": "奢華 · 1780 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/22/origin_1912509_1797634.png",
        "note": "第 367 名 · 4.69 分 · 210 人评分"
      },
      {
        "n": "海星锚",
        "tier": "尊爵 · 2580 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2026/09/08/origin_6624212_4800728.png",
        "note": "第 370 名 · 4.73 分 · 147 人评分"
      },
      {
        "n": "高分子科技涂层军刀",
        "tier": "限定 · 3180 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/21/origin_6624212_1796344.png",
        "note": "第 385 名 · 4.65 分 · 420 人评分"
      },
      {
        "n": "生物收割器",
        "tier": "限定 · 3180 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2026/06/08/origin_3845393_2139901.png",
        "note": "第 387 名 · 4.64 分 · 261 人评分"
      },
      {
        "n": "硅晶刻刀",
        "tier": "精選 · 1180 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2026/05/06/origin_3845393_2058492.png",
        "note": "第 388 名 · 4.63 分 · 162 人评分"
      },
      {
        "n": "异彩晶棱 军刀",
        "tier": "奢華 · 1780 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/16/origin_6095400_1787990.png",
        "note": "第 397 名 · 4.52 分 · 192 人评分"
      },
      {
        "n": "离子能量利剑",
        "tier": "尊爵 · 2580 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/19/origin_6095400_1792918.png",
        "note": "第 405 名 · 4.36 分 · 405 人评分"
      },
      {
        "n": "偃月",
        "tier": "限定 · 3180 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/19/origin_6095400_1793652.png",
        "note": "第 406 名 · 4.41 分 · 258 人评分"
      },
      {
        "n": "冬季仙境 糖果棒",
        "tier": "奢華 · 1780 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/23/origin_6624212_1799375.png",
        "note": "第 407 名 · 4.44 分 · 195 人评分"
      },
      {
        "n": "海王之牙",
        "tier": "限定 · 1780 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2026/09/08/origin_6624212_4800714.png",
        "note": "第 425 名 · 4.26 分 · 114 人评分"
      },
      {
        "n": "视界洞穿",
        "tier": "尊爵 · 2580 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/17/origin_1915715_1790097.png",
        "note": "第 430 名 · 4.23 分 · 207 人评分"
      },
      {
        "n": "狂切",
        "tier": "尊爵 · 2580 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2026/06/03/origin_6624212_2127073.png",
        "note": "第 451 名 · 4 分 · 192 人评分"
      },
      {
        "n": "无畏契约第一卷 苦无",
        "tier": "尊爵 · 2580 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/17/origin_1915715_1790245.png",
        "note": "第 457 名 · 3.92 分 · 357 人评分"
      },
      {
        "n": "圣石遗物",
        "tier": "限定 · 3180 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/21/origin_6624212_1796395.png",
        "note": "第 458 名 · 3.89 分 · 270 人评分"
      },
      {
        "n": "迷邃星云 军刀",
        "tier": "尊爵 · 2580 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/17/origin_1915715_1790238.png",
        "note": "第 465 名 · 3.79 分 · 225 人评分"
      },
      {
        "n": "醒神破",
        "tier": "限定 · 3380 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/18/origin_6624212_1791675.png",
        "note": "第 475 名 · 3.68 分 · 312 人评分"
      },
      {
        "n": "般若长牙",
        "tier": "尊爵 · 2580 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2026/06/23/origin_6624212_2182125.png",
        "note": "第 476 名 · 3.73 分 · 288 人评分"
      },
      {
        "n": "无人之境 军刀",
        "tier": "尊爵 · 2580 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/17/origin_1915715_1790227.png",
        "note": "第 486 名 · 3.65 分 · 258 人评分"
      },
      {
        "n": "放电尖刺",
        "tier": "尊爵 · 2580 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/17/origin_1915715_1790201.png",
        "note": "第 487 名 · 3.57 分 · 240 人评分"
      },
      {
        "n": "灯龙杖",
        "tier": "尊爵 · 2580 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2026/03/03/origin_6624212_1931409.png",
        "note": "第 492 名 · 3.48 分 · 966 人评分"
      },
      {
        "n": "铬金引擎 拳剑",
        "tier": "奢華 · 1780 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2026/04/23/origin_6624212_2034161.png",
        "note": "第 498 名 · 3.45 分 · 228 人评分"
      },
      {
        "n": "誓约之剑",
        "tier": "限定 · 3180 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2026/02/12/origin_6624212_1903692.png",
        "note": "第 507 名 · 3.05 分 · 2409 人评分"
      },
      {
        "n": "奇点 军刀",
        "tier": "限定 · 3180 VP",
        "img": "https://img1b.gamersky.com/new/recommend/2026/02/22/origin_6624212_1917924.png",
        "note": "第 508 名 · 3.15 分 · 864 人评分"
      },
      {
        "n": "沙尘幻旅 匕首",
        "tier": "奢華",
        "img": "https://img1b.gamersky.com/new/recommend/2023/10/27/origin_4755670_247223.png",
        "note": "新上架 · 10 分 · 暂无排名 · 上线 2026/11/26"
      },
      {
        "n": "金属浪潮 军刀",
        "tier": "奢華",
        "img": "https://img1b.gamersky.com/new/recommend/2026/08/06/origin_6624212_3746350.png",
        "note": "新上架 · 9.41 分 · 暂无排名 · 上线 2024/01/02"
      },
      {
        "n": "809特遣队 军刀",
        "tier": "奢華",
        "img": "https://img1b.gamersky.com/new/recommend/2026/04/08/origin_3845393_2004178.png",
        "note": "新上架 · 8.84 分 · 暂无排名 · 上线 2024/01/02"
      },
      {
        "n": "缚魔武器",
        "tier": "奢華",
        "img": "https://img1b.gamersky.com/new/recommend/2023/04/26/origin_1913489_63835.png",
        "note": "新上架 · 8.49 分 · 暂无排名 · 上线 2026/09/21"
      },
      {
        "n": "青瓷花剑",
        "tier": "限定",
        "img": "https://img1b.gamersky.com/new/recommend/2026/02/02/origin_3845393_1884710.png",
        "note": "新上架 · 8.38 分 · 暂无排名 · 上线 2024/01/02"
      },
      {
        "n": "源晶战刀",
        "tier": "奢華",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/18/origin_6624212_1791238.png",
        "note": "新上架 · 8.08 分 · 暂无排名 · 上线 2024/01/02"
      },
      {
        "n": "虹光荆棘 环刃",
        "tier": "奢華",
        "img": "https://img1b.gamersky.com/new/recommend/2026/06/11/origin_2972974_2148525.png",
        "note": "新上架 · 7.69 分 · 暂无排名 · 上线 2024/01/02"
      },
      {
        "n": "系统故障修理器",
        "tier": "奢華",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/22/origin_1912509_1797607.png",
        "note": "新上架 · 7 分 · 暂无排名 · 上线 2024/01/02"
      },
      {
        "n": "创世之弧",
        "tier": "奢華",
        "img": "https://img1b.gamersky.com/new/recommend/2025/12/19/origin_6095400_1793314.png",
        "note": "新上架 · 5.25 分 · 暂无排名 · 上线 2024/01/02"
      }
    ]
  },
  "minimaps": {
    "ascent": "https://i.imgs.ovh/2026/11/22/b5389d65dfe7cb6d3b720e1d890c0343.png",
    "bind": "https://i.imgs.ovh/2026/11/22/5b1f227bf8298a0bfa426b96a615393e.png",
    "haven": "https://i.imgs.ovh/2026/11/22/292bc6ac30dc4426732e01b7837f392f.png",
    "split": "https://i.imgs.ovh/2026/11/22/569a91c8f77d2aabbdaa15d9ff47925c.png",
    "icebox": "https://i.imgs.ovh/2026/11/22/1c2ee35b23eb9b7f07b7e78d33e474f6.png",
    "breeze": "https://i.imgs.ovh/2026/11/22/bfb8973ab20d65fbe913ee98b2f22332.png",
    "fracture": "https://i.imgs.ovh/2026/11/22/6979390feb28085ed041ac3dee855331.png",
    "pearl": "https://i.imgs.ovh/2026/11/22/dd3d6e7e8a2b54f828c3acb51659063e.png",
    "lotus": "https://i.imgs.ovh/2026/11/22/dd212b9645d35559e19023f795e04276.png",
    "sunset": "https://i.imgs.ovh/2026/11/22/0709468e175bc0e858fbee92caff28d3.png",
    "abyss": "https://i.imgs.ovh/2026/11/22/e895b169466e0041e4a565591dcefdb3.png",
    "tianshu": "https://i.imgs.ovh/2026/11/22/86fdc79a8464bc2f18e262c3f05ad7e5.png"
  },
  "hero_images": [
    "",
    "",
    ""
  ],
  "poster_imgs": [
    "https://i.imgs.ovh/2026/11/28/42849eaec2683ab85a3315956c2fa864.jpg",
    "https://i.imgs.ovh/2026/11/28/f297adf79f1a17798f88c06f7722bf32.jpg",
    "https://i.imgs.ovh/2026/11/28/17df7aa594bc43dc85abd853da9e0ba0.jpg",
    "https://i.imgs.ovh/2026/11/28/6074b6051dc1f2bfaee294cb77f95f4b.jpg"
  ],
  "poster_hrefs": [
    "#/items",
    "#/agents",
    "#/maps",
    "#/tactics"
  ],
  "utils": [
    {
      "id": "flash",
      "n": "闪光",
      "en": "Flash",
      "ic": "flash",
      "d": "短暂致盲对手，为抢位或对枪创造窗口。",
      "tags": [
        "进攻必备",
        "配合"
      ],
      "tips": [
        "先喊话再闪，让队友能同步出点。",
        "在转角“弹”出闪光，缩短被反制的时间。",
        "注意不要闪到自己或队友。"
      ]
    },
    {
      "id": "smoke",
      "n": "烟雾",
      "en": "Smoke",
      "ic": "smoke",
      "d": "封锁视野，分割战场或掩护拆包。",
      "tags": [
        "控场",
        "视野"
      ],
      "tips": [
        "烟雾位置要精确，避免出现缺口。",
        "进攻时用烟封掉关键架点。",
        "防守时用烟拖延，争取回防时间。"
      ]
    },
    {
      "id": "fire",
      "n": "燃烧 / 封锁",
      "en": "Molly",
      "ic": "fire",
      "d": "持续伤害区域，用于清点与逼退。",
      "tags": [
        "清点",
        "拖延"
      ],
      "tips": [
        "拆包时投掷在包点周围逼退对手。",
        "提前预判对手站位，提前投掷。",
        "与队友协同，避免误伤。"
      ]
    },
    {
      "id": "recon",
      "n": "侦查",
      "en": "Recon",
      "ic": "eyeS",
      "d": "获取对手位置信息，减少盲目进攻。",
      "tags": [
        "信息",
        "节奏"
      ],
      "tips": [
        "先确认“想知道什么”，再使用侦查。",
        "使用后立即行动，别让信息过时。",
        "把侦查结果及时报给队友。"
      ]
    },
    {
      "id": "heal",
      "n": "治疗 / 复活",
      "en": "Support",
      "ic": "heal",
      "d": "为队友回复生命或在关键时刻复活。",
      "tags": [
        "续航",
        "团队"
      ],
      "tips": [
        "战斗间隙及时补血，别留残血进下一回合。",
        "复活时先确保安全，再开启技能。",
        "与队友沟通使用时机。"
      ]
    },
    {
      "id": "trap",
      "n": "陷阱 / 警报",
      "en": "Trap",
      "ic": "trap",
      "d": "哨卫常用，用于封锁侧翼并获取预警。",
      "tags": [
        "哨卫",
        "防守"
      ],
      "tips": [
        "陷阱位置要“出人意料”。",
        "配合监控或警报，才能发挥效果。",
        "每局有轮换，防止被对手记住。"
      ]
    }
  ],
  "eco": [
    {
      "id": "eco",
      "n": "全省（ECO）",
      "en": "Save",
      "ic": "coin",
      "d": "本回合不买或只买少量，保留经济至下回合。",
      "tags": [
        "经济",
        "保留"
      ],
      "tips": [
        "保持队伍存活，不一定要换命。",
        "可考虑购买手枪+护甲，提高下一回合购买力。"
      ]
    },
    {
      "id": "half",
      "n": "半起",
      "en": "Half Buy",
      "ic": "coin",
      "d": "购买便宜武器与部分道具，兼顾下回合的经济。",
      "tags": [
        "折中"
      ],
      "tips": [
        "冲锋枪+轻甲是常见选择。",
        "避免个人经济过低，影响整体节奏。"
      ]
    },
    {
      "id": "force",
      "n": "强起",
      "en": "Force Buy",
      "ic": "shield",
      "d": "经济不足时，用较弱装备搏一把，打乱对手节奏。",
      "tags": [
        "赌局"
      ],
      "tips": [
        "全队统一购买，增强集火。",
        "选择偏近战的点位，提高性价比。"
      ]
    },
    {
      "id": "full",
      "n": "全起",
      "en": "Full Buy",
      "ic": "shield",
      "d": "满配武器、护甲与全部道具，主力回合。",
      "tags": [
        "主力局"
      ],
      "tips": [
        "确保队友之间的购买能够互补。",
        "留意对手的经济，判断是否需要保枪。"
      ]
    }
  ],
  "articles": [
    {
      "id": "a1",
      "tag": "入门",
      "title": "新手必看：30 分钟上手路线",
      "sum": "从灵敏度、基础操作到第一场对局，帮你快速摆脱“手忙脚乱”的阶段。",
      "pts": [
        "先调好灵敏度与准星，再进入训练场。",
        "学会使用小地图与脚步声获取信息。",
        "从简单特工开始，熟悉技能再进阶。"
      ],
      "min": 6,
      "lv": "入门",
      "h": 350
    },
    {
      "id": "a2",
      "tag": "经济",
      "title": "经济局怎么买？全起 / 半起 / 强起一图读懂",
      "sum": "什么时候该保枪、什么时候该强起，用清晰的判断流程帮助队伍统一购买。",
      "pts": [
        "先看双方经济，再决定是否全起。",
        "强起要统一，单人强起不划算。",
        "每局结束后立即沟通下回合买法。"
      ],
      "min": 8,
      "lv": "入门",
      "h": 44
    },
    {
      "id": "a3",
      "tag": "道具",
      "title": "闪光道具的 5 个通用思路",
      "sum": "无论使用哪位特工，闪光的“时机、角度、配合”才是关键。",
      "pts": [
        "先喊话再闪，让队友同步出点。",
        "用墙角弹闪缩短暴露时间。",
        "闪光之后立即行动，别浪费时间。"
      ],
      "min": 7,
      "lv": "进阶",
      "h": 200
    },
    {
      "id": "a4",
      "tag": "地图",
      "title": "隐世修所：三点进攻的默认打法",
      "sum": "用中路信息决定主攻点，避免三点平均站位造成人数劣势。",
      "pts": [
        "先中路信息，再转点。",
        "用烟分割长廊视野。",
        "注意守方回防时间。"
      ],
      "min": 10,
      "lv": "进阶",
      "h": 358
    },
    {
      "id": "a5",
      "tag": "枪法",
      "title": "准星放置与预瞄：爆头率提升的基础训练",
      "sum": "好枪法的第一步不是反应速度，而是准星一直在“对的位置”。",
      "pts": [
        "准星高度保持在头线。",
        "拐角前先预瞄角度再出点。",
        "每天 10 分钟固定训练即可。"
      ],
      "min": 9,
      "lv": "入门",
      "h": 28
    },
    {
      "id": "a6",
      "tag": "进阶",
      "title": "控场位如何选烟点：封视野的逻辑",
      "sum": "把烟放在“能决定对枪结果”的位置，而不是“看起来最保险”的位置。",
      "pts": [
        "优先封掉对手的关键架点。",
        "考虑烟雾持续时间与队友的进场时机。",
        "准备备用方案，防止烟被反打。"
      ],
      "min": 11,
      "lv": "进阶",
      "h": 230
    },
    {
      "id": "a7",
      "tag": "进阶",
      "title": "残局信息处理：听声辨位与时间管理",
      "sum": "残局不是“拼手速”，而是对信息和时间的管理。",
      "pts": [
        "利用脚步声判断敌人数量与位置。",
        "注意倒计时，避免被动。",
        "保持冷静，不要一次交完所有技能。"
      ],
      "min": 8,
      "lv": "高阶",
      "h": 172
    },
    {
      "id": "a8",
      "tag": "进阶",
      "title": "阵容搭配：四类职责怎么配",
      "sum": "决斗、先锋、控场、哨卫各司其职，合理的搭配比单个强势特工更重要。",
      "pts": [
        "至少有 1 名控场提供烟幕。",
        "先锋负责信息，决斗负责破点。",
        "哨卫在防守时发挥作用更大。"
      ],
      "min": 9,
      "lv": "高阶",
      "h": 268
    }
  ],
  "hero": [
    {
      "k": [
        "无畏契约手游",
        "瓦研社"
      ],
      "l1": "读懂对局",
      "l2": "赢在战术",
      "p": "特工技能、道具教学、地图解析，一站学懂《无畏契约》手游。",
      "a": [
        "agents",
        "开始学习"
      ],
      "b": [
        "maps",
        "浏览地图"
      ],
      "art": "<div class=\"lay\" data-d=\".4\"><i class=\"glow\"></i></div><div class=\"lay\" data-d=\"1\"><i class=\"sh a\"></i></div><div class=\"lay\" data-d=\"1.8\"><i class=\"sh b\"></i></div><div class=\"lay\" data-d=\".7\"><i class=\"sh c\"></i></div>"
    },
    {
      "k": [
        "无畏契约手游",
        "地图解析"
      ],
      "l1": "地图解析",
      "l2": "点位全收录",
      "p": "<span class=\"kws\"><i>攻防思路</i><i>关键点位</i><i>推荐阵容</i></span>打开地图，直接上手。",
      "a": [
        "maps",
        "查看地图"
      ],
      "b": [
        "tactics",
        "皮肤排名"
      ],
      "art": "<div class=\"lay\" data-d=\".4\"><i class=\"glow\"></i></div>"
    },
    {
      "k": [
        "无畏契约手游",
        "道具实验室"
      ],
      "l1": "道具与技能",
      "l2": "教学实验室",
      "p": "闪光、烟雾、封锁到信息技能，从原理到实战讲透。",
      "a": [
        "items",
        "进入实验室"
      ],
      "b": [
        "agents",
        "特工图鉴"
      ],
      "art": "<div class=\"lay\" data-d=\".4\"><i class=\"glow\"></i></div>"
    }
  ]
};
