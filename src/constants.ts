import { Home, ThumbsUp, FileText, Headphones } from 'lucide-react';

export interface Article {
  id: string;
  title: string;
  publishTime: string;
  price: number;
  type: '3D' | 'P3';
  history: {
    period: string;
    content: string;
    result: string;
    isCorrect: boolean;
  }[];
}

export const MOCK_ARTICLES: Article[] = [
  {
    id: '1',
    title: '第2026045期 发彩高手 3D推荐：就看一注七码复式，跟就来',
    publishTime: '1周前',
    price: 38,
    type: '3D',
    history: [
      { period: '2026036', content: '七码复式一注【0345789】', result: '开762', isCorrect: false },
      { period: '2026037', content: '七码复式一注【0234689】', result: '开420', isCorrect: true },
      { period: '2026038', content: '七码复式一注【0134579】', result: '开467', isCorrect: false },
      { period: '2026039', content: '七码复式一注【0234568】', result: '开450', isCorrect: true },
      { period: '2026040', content: '七码复式一注【2345678】', result: '开425', isCorrect: true },
    ]
  },
  {
    id: '2',
    title: '第2026045期 河北阿福 3D推荐两组四码复式，总得中一组吧',
    publishTime: '1周前',
    price: 58,
    type: '3D',
    history: []
  },
  {
    id: '3',
    title: '第2026045期 幸运大神 推荐2组3D五码复式，大家一起中奖，挣票子，嘿嘿',
    publishTime: '1周前',
    price: 58,
    type: '3D',
    history: []
  },
  {
    id: '4',
    title: '第2026045期 彩界小柔 每日精选3D六码复式一注，各位看官请多多光顾，绝对不亏哦',
    publishTime: '1周前',
    price: 58,
    type: '3D',
    history: []
  },
  {
    id: '5',
    title: '第2026045期 好彩头 3D精选组选号码推荐，专业缩水',
    publishTime: '1周前',
    price: 38,
    type: '3D',
    history: []
  }
];

export const NAV_ITEMS = [
  { id: 'home', label: '首页', icon: Home },
  { id: 'recommend', label: '推荐', icon: ThumbsUp },
  { id: 'purchased', label: '已购文章', icon: FileText },
  { id: 'service', label: '客服', icon: Headphones },
];
