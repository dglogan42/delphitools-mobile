import { useMemo, useState } from 'react'
import { Check, Copy, Download, ExternalLink } from 'lucide-react'
import { AppHeader } from '../components/AppHeader'
import { downloadText } from '../lib/download'
import {
  SOURCE_POST,
  buildZhSkillsMarkdown,
  stageLabels,
  zhSkillPipeline,
  zhSkills,
  type SkillStage,
} from '../data/zhSkills'

export function ZhSkills() {
  const [stage, setStage] = useState<SkillStage | 'all'>('all')
  const [copied, setCopied] = useState(false)
  const [status, setStatus] = useState('')

  const list = useMemo(() => {
    if (stage === 'all') return zhSkills
    return zhSkills.filter((s) => s.stage === stage)
  }, [stage])

  const copyAll = async () => {
    const md = buildZhSkillsMarkdown()
    try {
      await navigator.clipboard.writeText(md)
      setCopied(true)
      setStatus('Copied full list as Markdown')
      window.setTimeout(() => setCopied(false), 1600)
    } catch {
      setStatus('Clipboard blocked — use Export')
    }
  }

  return (
    <div className="page">
      <AppHeader
        title="中文 Skills ×10"
        subtitle="内容流水线 · 老白推荐"
        backTo="/"
      />

      <div className="mb-3 rounded-2xl border border-green-pale bg-green-glow px-3 py-2.5 text-xs text-green">
        中文内容创作者必装清单 — 写作 / 去AI味 / 配图 / 二次分发。
        <a
          href={SOURCE_POST}
          target="_blank"
          rel="noreferrer"
          className="ml-1 font-semibold underline"
        >
          @laobaishare 原文
        </a>
      </div>

      <div className="mb-3 flex gap-2 overflow-x-auto scrollbar-none pb-1">
        <button
          type="button"
          onClick={() => setStage('all')}
          className={[
            'shrink-0 rounded-full px-3 py-1.5 text-xs font-semibold',
            stage === 'all' ? 'bg-green text-white' : 'bg-cream-dark text-ink-muted',
          ].join(' ')}
        >
          全部
        </button>
        {zhSkillPipeline.map((s) => (
          <button
            key={s}
            type="button"
            onClick={() => setStage(s)}
            className={[
              'shrink-0 rounded-full px-3 py-1.5 text-xs font-semibold',
              stage === s ? 'bg-green text-white' : 'bg-cream-dark text-ink-muted',
            ].join(' ')}
          >
            {stageLabels[s]}
          </button>
        ))}
      </div>

      <div className="mb-4 flex gap-2 overflow-x-auto scrollbar-none text-[0.65rem] text-ink-faint">
        {zhSkillPipeline.map((s, i) => (
          <span key={s} className="flex shrink-0 items-center gap-1">
            {i > 0 ? <span>→</span> : null}
            <span className="chip chip-muted">{stageLabels[s]}</span>
          </span>
        ))}
      </div>

      <div className="mb-4 space-y-2">
        {list.map((s, idx) => (
          <a
            key={s.id}
            href={s.url}
            target="_blank"
            rel="noreferrer"
            className="card block p-3.5 transition-transform active:scale-[0.99]"
          >
            <div className="flex items-start justify-between gap-2">
              <div>
                <div className="text-sm font-semibold">
                  <span className="text-ink-faint">{idx + 1}｜</span>
                  {s.name}
                </div>
                <span className="chip mt-1">{stageLabels[s.stage]}</span>
              </div>
              <ExternalLink className="size-4 shrink-0 text-green" />
            </div>
            <p className="mt-2 text-xs leading-relaxed text-ink-muted">
              {s.blurb}
            </p>
            {s.tip ? (
              <p className="mt-2 text-[0.7rem] leading-relaxed text-green">
                Tip: {s.tip}
              </p>
            ) : null}
            <p className="mt-2 truncate font-mono text-[0.65rem] text-ink-faint">
              {s.url}
            </p>
          </a>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-2">
        <button type="button" className="btn btn-primary" onClick={copyAll}>
          {copied ? <Check className="size-4" /> : <Copy className="size-4" />}
          {copied ? 'Copied' : 'Copy MD'}
        </button>
        <button
          type="button"
          className="btn btn-ghost"
          onClick={() => {
            downloadText(
              'zh-content-skills-10.md',
              buildZhSkillsMarkdown(),
              'text/markdown',
            )
            setStatus('Downloaded zh-content-skills-10.md')
          }}
        >
          <Download className="size-4" /> Export
        </button>
      </div>
      {status ? (
        <p className="mt-2 text-center text-xs text-ink-faint">{status}</p>
      ) : null}
    </div>
  )
}
