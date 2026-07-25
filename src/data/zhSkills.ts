/**
 * 中文内容创作者 10 skills — curated from @laobaishare
 * https://x.com/laobaishare/status/2080494332528976233
 */

export type SkillStage =
  | 'write'
  | 'research'
  | 'humanize'
  | 'topic'
  | 'visual'
  | 'distribute'

export interface ZhSkill {
  id: string
  name: string
  blurb: string
  stage: SkillStage
  url: string
  tip?: string
}

export const stageLabels: Record<SkillStage, string> = {
  topic: '选题',
  research: '调研',
  write: '写作',
  humanize: '去AI味',
  visual: '配图包装',
  distribute: '二次分发',
}

export const zhSkills: ZhSkill[] = [
  {
    id: 'humanizer-zh',
    name: 'Humanizer-zh',
    blurb:
      '中文「去 AI 味」：抓空话、套话、三段式、过度排比等机器腔，改得像人写的（归藏汉化版）。',
    stage: 'humanize',
    url: 'https://github.com/op7418/Humanizer-zh',
    tip: '更稳用法：先让它标出「哪几句像 AI」并给理由，改不改自己定，避免排比被误杀。',
  },
  {
    id: 'dbskill',
    name: 'dbskill',
    blurb: '内容选题诊断器：商业表达、抠 hook、拆爆款、想小红书标题。',
    stage: 'topic',
    url: 'https://github.com/dontbesilent2025/dbskill',
  },
  {
    id: 'content-research-writer',
    name: 'content-research-writer',
    blurb:
      '选题 → 找资料 → 提纲 → 初稿一条流；公众号、长文、Newsletter。',
    stage: 'write',
    url: 'https://github.com/openakita/openakita',
    tip: '路径：repo 内 skills/content-research-writer',
  },
  {
    id: 'notebooklm-skill',
    name: 'notebooklm-skill',
    blurb:
      'NotebookLM 先查资料，Claude 再动笔；基于资料库写，少胡编；深度文 / 行研。',
    stage: 'research',
    url: 'https://github.com/claude-world/notebooklm-skill',
  },
  {
    id: 'khazix-skills',
    name: 'khazix-skills',
    blurb: '卡兹克写作合集：AI 热点分析、万字长文、深度观点。',
    stage: 'write',
    url: 'https://github.com/KKKKhazix/khazix-skills',
  },
  {
    id: 'ian-xiaohei',
    name: 'ian-xiaohei-illustrations',
    blurb: '正文配图：把观点、流程、情绪画成「小黑」手绘插图。',
    stage: 'visual',
    url: 'https://github.com/helloianneo/ian-xiaohei-illustrations',
  },
  {
    id: 'guizang-social-card',
    name: 'guizang-social-card-skill',
    blurb: '长文切成小红书图文 + 公众号封面，一篇拆多张能发的卡。',
    stage: 'distribute',
    url: 'https://github.com/op7418/guizang-social-card-skill',
  },
  {
    id: 'baoyu-skills',
    name: 'baoyu-skills',
    blurb: '宝玉视觉工具箱：封面、信息图、结构图、图解，专管文章包装。',
    stage: 'visual',
    url: 'https://github.com/jimliu/baoyu-skills',
  },
  {
    id: 'guizang-ppt',
    name: 'guizang-ppt-skill',
    blurb: '文章观点 → PPT / 演讲图 / 头图 / 小红书封面，二次分发。',
    stage: 'distribute',
    url: 'https://github.com/op7418/guizang-ppt-skill',
  },
  {
    id: 'html-anything',
    name: 'html-anything',
    blurb:
      'Markdown / 文案 → 好看 HTML 页面、海报、卡片、PNG；杂志风 / 知识卡。',
    stage: 'visual',
    url: 'https://github.com/clockless-org/html-anything',
  },
]

/** Pipeline order for Chinese content workflow */
export const zhSkillPipeline: SkillStage[] = [
  'topic',
  'research',
  'write',
  'humanize',
  'visual',
  'distribute',
]

export const SOURCE_POST =
  'https://x.com/laobaishare/status/2080494332528976233'

export function buildZhSkillsMarkdown(): string {
  const lines = [
    '# 中文内容创作者 · 10 Skills',
    '',
    `来源: ${SOURCE_POST}`,
    '',
    ...zhSkills.map(
      (s, i) =>
        `${i + 1}. **${s.name}** (${stageLabels[s.stage]})\n   ${s.blurb}\n   ${s.url}${s.tip ? `\n   Tip: ${s.tip}` : ''}`,
    ),
    '',
    '## 推荐流水线',
    '选题 → 调研 → 写作 → 去AI味 → 配图包装 → 二次分发',
  ]
  return lines.join('\n')
}
