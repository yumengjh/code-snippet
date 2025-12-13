const enterpriseMenuData = [
  {
    id: 'products',
    label: '产品',
    subItems: [
      {
        id: 'p1',
        title: '云计算',
        description: '弹性可扩展的云服务',
      },
      {
        id: 'p2',
        title: '人工智能',
        description: 'AI 模型与算法平台',
      },
      {
        id: 'p3',
        title: '数据库',
        description: '高性能分布式数据库',
      },
      {
        id: 'p4',
        title: '企业应用',
        description: '办公、协作及管理工具',
      },
    ],
  },
  {
    id: 'solutions',
    label: '解决方案',
    subItems: [
      {
        id: 's1',
        title: '企业数字化',
        description: '一站式数字化转型方案',
      },
      {
        id: 's2',
        title: '智能制造',
        description: '工业互联网整体解决方案',
      },
      {
        id: 's3',
        title: '金融科技',
        description: '安全合规的金融云服务',
      },
      {
        id: 's4',
        title: '智慧城市',
        description: '城市级智能管理平台',
      },
    ],
  },
  {
    id: 'ecosystem',
    label: '生态',
    subItems: [
      {
        id: 'e1',
        title: '开发者社区',
        description: '技术交流与资源共享',
      },
      {
        id: 'e2',
        title: '合作伙伴',
        description: '共建生态合作计划',
      },
      {
        id: 'e3',
        title: '创新实验室',
        description: '探索前沿技术与应用',
      },
    ],
  },
  {
    id: 'support',
    label: '支持',
    subItems: [
      {
        id: 'sp1',
        title: '文档中心',
        description: '完整的技术文档',
      },
      {
        id: 'sp2',
        title: '帮助中心',
        description: '常见问题解答',
      },
      {
        id: 'sp3',
        title: '技术支持',
        description: '7x24 小时在线服务',
      },
      {
        id: 'sp4',
        title: '培训认证',
        description: '专业技能培训课程',
      },
      {
        id: 'sp5',
        title: '服务状态',
        description: '实时系统状态监控',
      },
    ],
  }, {
    id: 'support',
    label: '支持',
    subItems: [
      {
        id: 'sp1',
        title: '文档中心',
        description: '完整的技术文档',
      },
      {
        id: 'sp2',
        title: '帮助中心',
        description: '常见问题解答',
      },
      {
        id: 'sp3',
        title: '技术支持',
        description: '7x24 小时在线服务',
      },
      {
        id: 'sp4',
        title: '培训认证',
        description: '专业技能培训课程',
      },
      {
        id: 'sp5',
        title: '服务状态',
        description: '实时系统状态监控',
      },
    ],
  }, {
    id: 'support',
    label: '支持',
    subItems: [
      {
        id: 'sp1',
        title: '文档中心',
        description: '完整的技术文档',
      },
      {
        id: 'sp2',
        title: '帮助中心',
        description: '常见问题解答',
      },
      {
        id: 'sp3',
        title: '技术支持',
        description: '7x24 小时在线服务',
      },
      {
        id: 'sp4',
        title: '培训认证',
        description: '专业技能培训课程',
      },
      {
        id: 'sp5',
        title: '服务状态',
        description: '实时系统状态监控',
      },
    ],
  },
];



import HoverDropdownNav from "./HoverDropdownNav";
export default function Header() {
  return <div>
          <HoverDropdownNav menuItems={enterpriseMenuData } />
  </div>;
}
