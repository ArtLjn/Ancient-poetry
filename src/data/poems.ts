import type { Poem } from '@/types';

export const defaultPoems: Poem[] = [
  {
    id: '1',
    title: '春夏秋冬',
    author: '识字1',
    dynasty: '',
    content: [
      '春风 夏雨 秋霜 冬雪',
      '春风吹 夏雨落 秋霜降 冬雪飘',
      '青草 红花 游鱼 飞鸟',
      '池草青 山花红 鱼出水 鸟入林'
    ],
    createdAt: Date.now(),
    isFavorite: false,
  },
  {
    id: '2',
    title: '姓氏歌',
    author: '识字2',
    dynasty: '',
    content: [
      '你姓什么？我姓李。',
      '什么李？木子李。',
      '他姓什么？他姓张。',
      '什么张？弓长张。',
      '古月胡，口天吴，',
      '双人徐，言午许。',
      '中国姓氏有很多，',
      '赵、钱、孙、李，',
      '周、吴、郑、王，',
      '诸葛、东方，',
      '上官、欧阳……'
    ],
    createdAt: Date.now() - 1000,
    isFavorite: false,
  },
  {
    id: '3',
    title: '春晓',
    author: '孟浩然',
    dynasty: '唐',
    content: [
      '春眠不觉晓，',
      '处处闻啼鸟。',
      '夜来风雨声，',
      '花落知多少。'
    ],
    createdAt: Date.now() - 2000,
    isFavorite: false,
  },
  {
    id: '4',
    title: '寻隐者不遇',
    author: '贾岛',
    dynasty: '唐',
    content: [
      '松下问童子，',
      '言师采药去。',
      '只在此山中，',
      '云深不知处。'
    ],
    createdAt: Date.now() - 3000,
    isFavorite: false,
  },
  {
    id: '5',
    title: '赠汪伦',
    author: '李白',
    dynasty: '唐',
    content: [
      '李白乘舟将欲行，',
      '忽闻岸上踏歌声。',
      '桃花潭水深千尺，',
      '不及汪伦送我情。'
    ],
    createdAt: Date.now() - 4000,
    isFavorite: false,
  },
  {
    id: '6',
    title: '静夜思',
    author: '李白',
    dynasty: '唐',
    content: [
      '床前明月光，',
      '疑是地上霜。',
      '举头望明月，',
      '低头思故乡。'
    ],
    createdAt: Date.now() - 5000,
    isFavorite: false,
  },
  {
    id: '7',
    title: '古对今',
    author: '',
    dynasty: '',
    content: [
      '古对今，圆对方。',
      '严寒对酷暑，春暖对秋凉。',
      '晨对暮，雪对霜。',
      '和风对细雨，朝霞对夕阳。',
      '桃对李，柳对杨。',
      '莺歌对燕舞，鸟语对花香。'
    ],
    createdAt: Date.now() - 6000,
    isFavorite: false,
  },
  {
    id: '8',
    title: '人之初',
    author: '',
    dynasty: '',
    content: [
      '人之初，性本善。',
      '性相近，习相远。',
      '苟不教，性乃迁。',
      '教之道，贵以专。',
      '子不学，非所宜。',
      '幼不学，老何为？',
      '玉不琢，不成器。',
      '人不学，不知义。'
    ],
    createdAt: Date.now() - 7000,
    isFavorite: false,
  },
  {
    id: '9',
    title: '池上',
    author: '白居易',
    dynasty: '唐',
    content: [
      '小娃撑小艇，',
      '偷采白莲回。',
      '不解藏踪迹，',
      '浮萍一道开。'
    ],
    createdAt: Date.now() - 8000,
    isFavorite: false,
  },
  {
    id: '10',
    title: '小池',
    author: '杨万里',
    dynasty: '宋',
    content: [
      '泉眼无声惜细流，',
      '树阴照水爱晴柔。',
      '小荷才露尖尖角，',
      '早有蜻蜓立上头。'
    ],
    createdAt: Date.now() - 9000,
    isFavorite: false,
  },
  {
    id: '11',
    title: '荷叶圆圆',
    author: '',
    dynasty: '',
    content: [
      '荷叶圆圆的，绿绿的。',
      '小水珠说："荷叶是我的摇篮。" 小水珠躺在荷叶上，眨着亮晶晶的眼睛。',
      '小蜻蜓说："荷叶是我的停机坪。" 小蜻蜓立在荷叶上，展开透明的翅膀。',
      '小青蛙说："荷叶是我的歌台。" 小青蛙蹲在荷叶上，呱呱地放声歌唱。',
      '小鱼儿说："荷叶是我的凉伞。" 小鱼儿在荷叶下笑嘻嘻地游来游去，捧起一朵朵很美很美的水花。'
    ],
    createdAt: Date.now() - 10000,
    isFavorite: false,
  },
  {
    id: '12',
    title: '画鸡',
    author: '唐寅',
    dynasty: '明',
    content: [
      '头上红冠不用裁，',
      '满身雪白走将来。',
      '平生不敢轻言语，',
      '一叫千门万户开。'
    ],
    createdAt: Date.now() - 11000,
    isFavorite: false,
  },
];