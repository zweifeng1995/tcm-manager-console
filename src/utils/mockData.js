/**
 * 模拟数据文件
 * 包含药材、药方等测试数据
 */

// 药性常量
export const PROPERTIES = ['热', '寒', '升', '降', '散', '收', '补', '泻', '润', '燥'];

// 药材模拟数据
export const mockHerbs = [
  {
    id: 1,
    name: '人参',
    category1: '补虚药',
    category2: '补气药',
    weight: 8,
    nature: '甘、微苦，微温',
    meridian: '脾、肺、心经',
    efficacy: '大补元气，复脉固脱，补脾益肺，生津养血，安神益智',
    clinical: '体虚欲脱，肢冷脉微，脾虚食少，肺虚喘咳，津伤口渴',
    properties: {
      '热': 3, '寒': 1, '升': 4, '降': 2, '散': 2, '收': 5, '补': 9, '泻': 1, '润': 3, '燥': 2
    }
  },
  {
    id: 2,
    name: '黄芪',
    category1: '补虚药',
    category2: '补气药',
    weight: 7,
    nature: '甘，微温',
    meridian: '脾、肺经',
    efficacy: '补气升阳，固表止汗，利水消肿，生津养血',
    clinical: '气虚乏力，食少便溏，中气下陷，表虚自汗',
    properties: {
      '热': 2, '寒': 1, '升': 5, '降': 2, '散': 3, '收': 4, '补': 8, '泻': 2, '润': 3, '燥': 2
    }
  },
  {
    id: 3,
    name: '当归',
    category1: '补虚药',
    category2: '补血药',
    weight: 6,
    nature: '甘、辛，温',
    meridian: '肝、心、脾经',
    efficacy: '补血活血，调经止痛，润肠通便',
    clinical: '血虚萎黄，眩晕心悸，月经不调，经闭痛经',
    properties: {
      '热': 3, '寒': 1, '升': 2, '降': 3, '散': 4, '收': 3, '补': 7, '泻': 2, '润': 5, '燥': 2
    }
  },
  {
    id: 4,
    name: '黄连',
    category1: '清热药',
    category2: '清热燥湿药',
    weight: 9,
    nature: '苦，寒',
    meridian: '心、脾、胃、肝、胆、大肠经',
    efficacy: '清热燥湿，泻火解毒',
    clinical: '湿热痞满，呕吐吞酸，泻痢，黄疸，高热神昏',
    properties: {
      '热': 1, '寒': 9, '升': 1, '降': 8, '散': 2, '收': 3, '补': 1, '泻': 9, '润': 1, '燥': 8
    }
  },
  {
    id: 5,
    name: '枸杞子',
    category1: '补虚药',
    category2: '补阴药',
    weight: 5,
    nature: '甘，平',
    meridian: '肝、肾经',
    efficacy: '滋补肝肾，益精明目',
    clinical: '虚劳精亏，腰膝酸痛，眩晕耳鸣，阳萎遗精',
    properties: {
      '热': 2, '寒': 2, '升': 2, '降': 3, '散': 2, '收': 4, '补': 7, '泻': 1, '润': 6, '燥': 1
    }
  },
  // 更多药材数据...
  {
    id: 6,
    name: '白术',
    category1: '补虚药',
    category2: '补气药',
    weight: 5,
    nature: '甘、苦，温',
    meridian: '脾、胃经',
    efficacy: '健脾益气，燥湿利水，止汗，安胎',
    clinical: '脾虚食少，腹胀泄泻，痰饮眩悸，水肿，自汗',
    properties: {
      '热': 3, '寒': 1, '升': 3, '降': 2, '散': 2, '收': 5, '补': 6, '泻': 2, '润': 2, '燥': 6
    }
  },
  {
    id: 7,
    name: '甘草',
    category1: '补虚药',
    category2: '补气药',
    weight: 4,
    nature: '甘，平',
    meridian: '心、肺、脾、胃经',
    efficacy: '补脾益气，清热解毒，祛痰止咳，缓急止痛，调和诸药',
    clinical: '脾胃虚弱，倦怠乏力，心悸气短，咳嗽痰多',
    properties: {
      '热': 2, '寒': 2, '升': 2, '降': 3, '散': 2, '收': 4, '补': 5, '泻': 2, '润': 4, '燥': 2
    }
  },
  {
    id: 8,
    name: '金银花',
    category1: '清热药',
    category2: '清热解毒药',
    weight: 6,
    nature: '甘，寒',
    meridian: '肺、心、胃经',
    efficacy: '清热解毒，疏散风热',
    clinical: '痈肿疔疮，喉痹，丹毒，热毒血痢，风热感冒',
    properties: {
      '热': 1, '寒': 8, '升': 3, '降': 4, '散': 5, '收': 2, '补': 1, '泻': 7, '润': 3, '燥': 2
    }
  },
  {
    id: 9,
    name: '连翘',
    category1: '清热药',
    category2: '清热解毒药',
    weight: 5,
    nature: '苦，微寒',
    meridian: '肺、心、小肠经',
    efficacy: '清热解毒，消肿散结，疏散风热',
    clinical: '痈疽，瘰疬，乳痈，丹毒，风热感冒',
    properties: {
      '热': 1, '寒': 7, '升': 3, '降': 4, '散': 6, '收': 2, '补': 1, '泻': 6, '润': 2, '燥': 3
    }
  },
  {
    id: 10,
    name: '板蓝根',
    category1: '清热药',
    category2: '清热解毒药',
    weight: 5,
    nature: '苦，寒',
    meridian: '心、胃经',
    efficacy: '清热解毒，凉血利咽',
    clinical: '温疫时毒，发热咽痛，温毒发斑，烂喉丹痧',
    properties: {
      '热': 1, '寒': 8, '升': 2, '降': 5, '散': 4, '收': 3, '补': 1, '泻': 7, '润': 2, '燥': 4
    }
  },
  {
    id: 11,
    name: '蒲公英',
    category1: '清热药',
    category2: '清热解毒药',
    weight: 4,
    nature: '苦、甘，寒',
    meridian: '肝、胃经',
    efficacy: '清热解毒，消肿散结，利尿通淋',
    clinical: '疔疮肿毒，乳痈，瘰疬，目赤，咽痛，湿热黄疸',
    properties: {
      '热': 1, '寒': 7, '升': 2, '降': 5, '散': 6, '收': 2, '补': 1, '泻': 6, '润': 3, '燥': 3
    }
  },
  {
    id: 12,
    name: '黄芩',
    category1: '清热药',
    category2: '清热燥湿药',
    weight: 7,
    nature: '苦，寒',
    meridian: '肺、胆、脾、大肠、小肠经',
    efficacy: '清热燥湿，泻火解毒，止血，安胎',
    clinical: '湿温，暑湿，胸闷呕恶，湿热痞满，泻痢，黄疸',
    properties: {
      '热': 1, '寒': 8, '升': 2, '降': 7, '散': 3, '收': 4, '补': 1, '泻': 8, '润': 2, '燥': 7
    }
  },
  {
    id: 13,
    name: '黄柏',
    category1: '清热药',
    category2: '清热燥湿药',
    weight: 6,
    nature: '苦，寒',
    meridian: '肾、膀胱经',
    efficacy: '清热燥湿，泻火除蒸，解毒疗疮',
    clinical: '湿热泻痢，黄疸，带下，热淋，脚气，骨蒸劳热',
    properties: {
      '热': 1, '寒': 8, '升': 1, '降': 6, '散': 2, '收': 4, '补': 1, '泻': 7, '润': 2, '燥': 7
    }
  },
  {
    id: 14,
    name: '栀子',
    category1: '清热药',
    category2: '清热泻火药',
    weight: 5,
    nature: '苦，寒',
    meridian: '心、肺、三焦经',
    efficacy: '泻火除烦，清热利湿，凉血解毒',
    clinical: '热病心烦，湿热黄疸，淋证涩痛，血热吐衄',
    properties: {
      '热': 1, '寒': 7, '升': 2, '降': 6, '散': 4, '收': 3, '补': 1, '泻': 7, '润': 3, '燥': 4
    }
  },
  {
    id: 15,
    name: '知母',
    category1: '清热药',
    category2: '清热泻火药',
    weight: 5,
    nature: '苦、甘，寒',
    meridian: '肺、胃、肾经',
    efficacy: '清热泻火，滋阴润燥',
    clinical: '外感热病，高热烦渴，肺热燥咳，骨蒸潮热',
    properties: {
      '热': 1, '寒': 7, '升': 2, '降': 5, '散': 3, '收': 4, '补': 3, '泻': 6, '润': 6, '燥': 3
    }
  },
  {
    id: 16,
    name: '生地',
    category1: '清热药',
    category2: '清热凉血药',
    weight: 5,
    nature: '甘、苦，寒',
    meridian: '心、肝、肾经',
    efficacy: '清热凉血，养阴生津',
    clinical: '热入营血，温毒发斑，吐血衄血，热病伤阴',
    properties: {
      '热': 1, '寒': 7, '升': 2, '降': 5, '散': 2, '收': 5, '补': 4, '泻': 5, '润': 7, '燥': 2
    }
  },
  {
    id: 17,
    name: '玄参',
    category1: '清热药',
    category2: '清热凉血药',
    weight: 5,
    nature: '甘、苦、咸，微寒',
    meridian: '肺、胃、肾经',
    efficacy: '清热凉血，滋阴降火，解毒散结',
    clinical: '热入营血，温毒发斑，热病伤阴，目赤咽痛',
    properties: {
      '热': 1, '寒': 6, '升': 2, '降': 5, '散': 3, '收': 4, '补': 4, '泻': 5, '润': 6, '燥': 3
    }
  },
  {
    id: 18,
    name: '牡丹皮',
    category1: '清热药',
    category2: '清热凉血药',
    weight: 5,
    nature: '苦、辛，微寒',
    meridian: '心、肝、肾经',
    efficacy: '清热凉血，活血化瘀',
    clinical: '热入营血，温毒发斑，吐血衄血，痈肿疮毒',
    properties: {
      '热': 2, '寒': 6, '升': 3, '降': 4, '散': 5, '收': 3, '补': 2, '泻': 6, '润': 3, '燥': 4
    }
  },
  {
    id: 19,
    name: '赤芍',
    category1: '清热药',
    category2: '清热凉血药',
    weight: 5,
    nature: '苦，微寒',
    meridian: '肝经',
    efficacy: '清热凉血，散瘀止痛',
    clinical: '热入营血，温毒发斑，吐血衄血，目赤肿痛',
    properties: {
      '热': 2, '寒': 6, '升': 3, '降': 4, '散': 5, '收': 3, '补': 2, '泻': 6, '润': 3, '燥': 4
    }
  },
  {
    id: 20,
    name: '紫草',
    category1: '清热药',
    category2: '清热凉血药',
    weight: 4,
    nature: '甘、咸，寒',
    meridian: '心、肝经',
    efficacy: '清热凉血，活血解毒，透疹消斑',
    clinical: '血热毒盛，斑疹紫黑，麻疹不透，疮疡',
    properties: {
      '热': 1, '寒': 7, '升': 3, '降': 4, '散': 5, '收': 2, '补': 1, '泻': 6, '润': 4, '燥': 3
    }
  },
  {
    id: 21,
    name: '青蒿',
    category1: '清热药',
    category2: '清虚热药',
    weight: 4,
    nature: '苦、辛，寒',
    meridian: '肝、胆经',
    efficacy: '清虚热，除骨蒸，解暑热，截疟',
    clinical: '温邪伤阴，夜热早凉，阴虚发热，骨蒸劳热',
    properties: {
      '热': 2, '寒': 7, '升': 4, '降': 3, '散': 6, '收': 2, '补': 1, '泻': 5, '润': 3, '燥': 4
    }
  },
  {
    id: 22,
    name: '地骨皮',
    category1: '清热药',
    category2: '清虚热药',
    weight: 4,
    nature: '甘，寒',
    meridian: '肺、肝、肾经',
    efficacy: '凉血除蒸，清肺降火',
    clinical: '阴虚潮热，骨蒸盗汗，肺热咳嗽，咯血衄血',
    properties: {
      '热': 1, '寒': 7, '升': 2, '降': 5, '散': 3, '收': 4, '补': 3, '泻': 5, '润': 5, '燥': 3
    }
  },
  {
    id: 23,
    name: '银柴胡',
    category1: '清热药',
    category2: '清虚热药',
    weight: 4,
    nature: '甘，微寒',
    meridian: '肝、胃经',
    efficacy: '清虚热，除疳热',
    clinical: '阴虚发热，骨蒸劳热，小儿疳热',
    properties: {
      '热': 1, '寒': 6, '升': 2, '降': 4, '散': 3, '收': 4, '补': 3, '泻': 4, '润': 5, '燥': 3
    }
  },
  {
    id: 24,
    name: '大黄',
    category1: '泻下药',
    category2: '攻下药',
    weight: 8,
    nature: '苦，寒',
    meridian: '脾、胃、大肠、肝、心包经',
    efficacy: '泻下攻积，清热泻火，凉血解毒，逐瘀通经',
    clinical: '实热积滞便秘，血热吐衄，目赤咽肿，痈肿疔疮',
    properties: {
      '热': 1, '寒': 8, '升': 2, '降': 9, '散': 3, '收': 2, '补': 1, '泻': 9, '润': 2, '燥': 7
    }
  },
  {
    id: 25,
    name: '芒硝',
    category1: '泻下药',
    category2: '攻下药',
    weight: 7,
    nature: '咸、苦，寒',
    meridian: '胃、大肠经',
    efficacy: '泻下通便，润燥软坚，清火消肿',
    clinical: '实热积滞，腹满胀痛，大便燥结，肠痈肿痛',
    properties: {
      '热': 1, '寒': 8, '升': 1, '降': 9, '散': 2, '收': 2, '补': 1, '泻': 9, '润': 6, '燥': 4
    }
  },
  {
    id: 26,
    name: '番泻叶',
    category1: '泻下药',
    category2: '攻下药',
    weight: 5,
    nature: '甘、苦，寒',
    meridian: '大肠经',
    efficacy: '泻热行滞，通便，利水',
    clinical: '热结积滞，便秘腹痛，水肿胀满',
    properties: {
      '热': 1, '寒': 7, '升': 2, '降': 8, '散': 3, '收': 2, '补': 1, '泻': 8, '润': 4, '燥': 5
    }
  },
  {
    id: 27,
    name: '茯苓',
    category1: '利水渗湿药',
    category2: '利水消肿药',
    weight: 5,
    nature: '甘、淡，平',
    meridian: '心、肺、脾、肾经',
    efficacy: '利水渗湿，健脾，宁心',
    clinical: '水肿尿少，痰饮眩悸，脾虚食少，便溏泄泻',
    properties: {
      '热': 2, '寒': 2, '升': 2, '降': 4, '散': 2, '收': 5, '补': 4, '泻': 3, '润': 4, '燥': 3
    }
  },
  {
    id: 28,
    name: '泽泻',
    category1: '利水渗湿药',
    category2: '利水消肿药',
    weight: 4,
    nature: '甘、淡，寒',
    meridian: '肾、膀胱经',
    efficacy: '利水渗湿，泄热，化浊降脂',
    clinical: '小便不利，水肿胀满，泄泻尿少，痰饮眩晕',
    properties: {
      '热': 1, '寒': 6, '升': 2, '降': 5, '散': 2, '收': 3, '补': 2, '泻': 5, '润': 3, '燥': 4
    }
  },
  {
    id: 29,
    name: '车前子',
    category1: '利水渗湿药',
    category2: '利尿通淋药',
    weight: 4,
    nature: '甘，寒',
    meridian: '肝、肾、肺、小肠经',
    efficacy: '清热利尿通淋，渗湿止泻，明目，祛痰',
    clinical: '热淋涩痛，水肿胀满，暑湿泄泻，目赤肿痛',
    properties: {
      '热': 1, '寒': 6, '升': 2, '降': 6, '散': 3, '收': 3, '补': 2, '泻': 5, '润': 4, '燥': 3
    }
  },
  {
    id: 30,
    name: '滑石',
    category1: '利水渗湿药',
    category2: '利尿通淋药',
    weight: 4,
    nature: '甘、淡，寒',
    meridian: '膀胱、肺、胃经',
    efficacy: '利尿通淋，清热解毒，收湿敛疮',
    clinical: '热淋，石淋，尿热涩痛，暑湿烦渴，湿疮湿疹',
    properties: {
      '热': 1, '寒': 6, '升': 2, '降': 5, '散': 3, '收': 4, '补': 1, '泻': 5, '润': 5, '燥': 4
    }
  }
];

// 药方模拟数据
export const mockPrescriptions = [
  {
    id: 1,
    name: '四君子汤',
    description: '益气健脾的基础方，主治脾胃气虚证',
    efficacy: '益气健脾',
    indications: '面色萎白，语声低微，气短乏力，食少便溏',
    usage: '水煎服，每日1剂，分2次温服',
    herbs: [
      { herbId: 1, name: '人参', dosage: 10, weight: 8 },
      { herbId: 6, name: '白术', dosage: 9, weight: 5 },
      { herbId: 7, name: '茯苓', dosage: 9, weight: 5 },
      { herbId: 7, name: '甘草', dosage: 6, weight: 4 }
    ]
  },
  {
    id: 2,
    name: '六味地黄丸',
    description: '滋补肾阴的经典方剂',
    efficacy: '滋阴补肾',
    indications: '肾阴亏损，头晕耳鸣，腰膝酸软，骨蒸潮热',
    usage: '蜜丸，每次9克，每日2次',
    herbs: [
      { herbId: 3, name: '熟地黄', dosage: 24, weight: 8 },
      { herbId: 8, name: '山茱萸', dosage: 12, weight: 6 },
      { herbId: 9, name: '山药', dosage: 12, weight: 5 },
      { herbId: 10, name: '泽泻', dosage: 9, weight: 4 },
      { herbId: 11, name: '牡丹皮', dosage: 9, weight: 5 },
      { herbId: 7, name: '茯苓', dosage: 9, weight: 5 }
    ]
  },
  {
    id: 3,
    name: '桂枝汤',
    description: '解肌发表，调和营卫',
    efficacy: '解肌发表，调和营卫',
    indications: '外感风寒，头痛发热，汗出恶风',
    usage: '水煎服，服后饮热稀粥，以助药力',
    herbs: [
      { herbId: 12, name: '桂枝', dosage: 9, weight: 6 },
      { herbId: 5, name: '芍药', dosage: 9, weight: 5 },
      { herbId: 7, name: '甘草', dosage: 6, weight: 4 },
      { herbId: 13, name: '生姜', dosage: 9, weight: 4 },
      { herbId: 14, name: '大枣', dosage: 12, weight: 4 }
    ]
  },
  {
    id: 4,
    name: '逍遥散',
    description: '疏肝解郁，健脾养血',
    efficacy: '疏肝解郁，健脾养血',
    indications: '肝郁血虚脾弱证，两胁作痛，头痛目眩，口燥咽干',
    usage: '散剂，每次6-9克，每日2次',
    herbs: [
      { herbId: 15, name: '柴胡', dosage: 9, weight: 6 },
      { herbId: 3, name: '当归', dosage: 9, weight: 5 },
      { herbId: 5, name: '白芍', dosage: 9, weight: 5 },
      { herbId: 6, name: '白术', dosage: 9, weight: 5 },
      { herbId: 7, name: '茯苓', dosage: 9, weight: 5 },
      { herbId: 7, name: '甘草', dosage: 5, weight: 4 }
    ]
  }
];

// 通知模拟数据
export const mockNotifications = [
  {
    id: 1,
    type: 'success',
    icon: '✅',
    title: '系统更新完成',
    content: '中医管理系统已更新到最新版本 v2.1.0',
    time: '2026-02-19 10:30',
    unread: true
  },
  {
    id: 2,
    type: 'info',
    icon: '📢',
    title: '新药材添加',
    content: '用户"管理员"添加了新药材"金银花"',
    time: '2026-02-19 09:15',
    unread: true
  },
  {
    id: 3,
    type: 'warning',
    icon: '⚠️',
    title: '药方修改提醒',
    content: '药方"四君子汤"被用户"李医生"修改',
    time: '2026-02-18 16:45',
    unread: true
  },
  {
    id: 4,
    type: 'info',
    icon: '📚',
    title: '中医知识更新',
    content: '新增10篇中医经典文献可供查阅',
    time: '2026-02-18 14:20',
    unread: false
  },
  {
    id: 5,
    type: 'success',
    icon: '🎉',
    title: '系统备份完成',
    content: '系统数据已自动备份到云端',
    time: '2026-02-18 03:00',
    unread: false
  }
];

// 用户模拟数据
export const mockUsers = [
  {
    id: 1,
    username: 'admin',
    name: '管理员',
    role: '系统管理员',
    email: 'admin@tcm.com',
    lastLogin: '2026-02-19 14:30'
  }
];

// 导出所有数据
export default {
  mockHerbs,
  mockPrescriptions,
  mockNotifications,
  mockUsers,
  PROPERTIES
};