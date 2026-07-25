import { useEffect, useMemo, useState } from 'react'
import {
  Check,
  Copy,
  Download,
  ExternalLink,
  ImagePlus,
  RefreshCw,
  Upload,
} from 'lucide-react'
import { AppHeader } from '../components/AppHeader'
import { downloadText } from '../lib/download'
import {
  buildCharacterSheetJson,
  buildCharacterSheetPrompt,
  buildInkTwinJson,
  buildInkTwinProse,
  buildInkTwinShort,
  buildPhoneCandidJson,
  buildPhoneCandidProse,
  buildPhoneCandidZh,
  POV_HOTEL_VIDEO,
  buildMvJson,
  buildMvProse,
  buildRefSetJson,
  buildRefSetProse,
  buildCharDanceEn,
  buildCharDanceJson,
  buildCharDanceZh,
  buildEditorialJson,
  buildEditorialProse,
  buildTtGrowthJson,
  buildTtGrowthPlaybook,
  buildTtGrowthVideoPrompt,
  defaultTtGrowth,
  buildFreeAssetJson,
  buildFreeAssetProse,
  defaultFreeAssetFields,
  freeAssetBase,
  freeAssetPoses,
  buildBlenderMcpBrief,
  buildBlenderMcpFixPrompt,
  buildBlenderMcpJson,
  defaultBlenderMcp,
  buildBizPathJson,
  buildBizPathPlaybook,
  buildBizPathStagePrompt,
  defaultBizPath,
  buildCharDailyJson,
  buildCharDailyPlaybook,
  buildCharDailyStoryboard,
  buildCharDailyVideoPrompt,
  charDailyScenarios,
  defaultCharDaily,
  buildViduQ3Json,
  buildViduQ3Playbook,
  buildViduQ3StillPrompt,
  buildViduQ3VideoPrompt,
  defaultViduQ3,
  viduQ3Scenarios,
  buildCafePosterJson,
  buildCafePosterPlaybook,
  buildCafePosterPrompt,
  cafePosterVariants,
  defaultCafePoster,
  buildMoodWardrobeFixPrompt,
  buildMoodWardrobeJson,
  buildMoodWardrobePrompt,
  defaultMoodWardrobe,
  moodWardrobeBottomPresets,
  buildVibe3dSiteAvatarPrompt,
  buildVibe3dSiteJson,
  buildVibe3dSitePlaybook,
  buildVibe3dSiteScaffoldPrompt,
  defaultVibe3dSite,
  buildProductAdJson,
  buildProductAdListingCopy,
  buildProductAdPlaybook,
  buildProductAdStillPrompt,
  buildProductAdVideoPrompt,
  defaultProductAd,
  buildSunoMvJson,
  buildSunoMvPlaybook,
  buildSunoMvSongPrompt,
  buildSunoMvVideoPrompt,
  defaultSunoMv,
  buildParkSwingJson,
  buildParkSwingPlaybook,
  buildParkSwingStillPrompt,
  buildParkSwingVideoPrompt,
  defaultParkSwing,
  parkSwingCaptionPresets,
  buildScoutCosJson,
  buildScoutCosPlaybook,
  buildScoutCosStillPrompt,
  buildScoutCosVideoPrompt,
  defaultScoutCos,
  scoutCosStages,
  buildFmcgAdJson,
  buildFmcgAdPlaybook,
  buildFmcgAdPrompt,
  defaultFmcgAd,
  buildAgentTeamJson,
  buildAgentTeamPlaybook,
  buildAgentTeamProvisionPrompt,
  buildAgentTeamStandupPrompt,
  defaultAgentRoles,
  defaultAgentTeam,
  buildShortFilmJson,
  buildShortFilmProse,
  buildShortFilmStoryboard,
  defaultCharDance,
  defaultShortFilm,
  charDanceTimeline,
  editorialScenarios,
  buildVlogFull,
  buildVlogJson,
  buildVlogProse,
  buildVlogSoundDesign,
  buildVlogVoiceover,
  defaultCharacterSheet,
  defaultRefSet,
  inkTwinPoses,
  mvScenarios,
  phoneCandidScenarios,
  refVariations,
  vlogScenarios,
  type CharacterSheetFields,
  type InkTwinMode,
  type MvScenario,
  type PhoneCandidScenario,
  type PoseRoll,
  type RefSetFields,
  type CharDanceFields,
  type EditorialScenario,
  type ShortFilmFields,
  type BlenderMcpFields,
  type BizPathFields,
  type CharDailyFields,
  type CharDailyScenario,
  type FreeAssetFields,
  type TtGrowthFields,
  type CafePosterFields,
  type CafePosterVariant,
  type MoodWardrobeFields,
  type ProductAdFields,
  type ParkSwingFields,
  type AgentRole,
  type AgentTeamFields,
  type FmcgAdFields,
  type ScoutCosFields,
  type SunoMvFields,
  type Vibe3dSiteFields,
  type ViduQ3Fields,
  type ViduQ3Scenario,
  type VlogScenario,
} from '../data/promptPacks'
import {
  PROMPTCARD_CHROME,
  PROMPTCARD_WEB,
  analyzeImageFile,
  buildReverseAnalysisChecklist,
  buildReverseJson,
  buildReverseProseEn,
  buildReverseProseEs,
  buildReverseProseZh,
  defaultReverseFields,
  PROMPTCARD_POST_ES,
  type ImageStats,
  type ReverseFields,
} from '../lib/imagePrompt'

type PackId =
  | 'vlog'
  | 'mv'
  | 'reverse'
  | 'phone-candid'
  | 'ink-twin'
  | 'character-sheet'
  | 'ref-set'
  | 'short-film'
  | 'char-dance'
  | 'editorial'
  | 'tt-growth'
  | 'free-asset'
  | 'blender-mcp'
  | 'biz-path'
  | 'char-daily'
  | 'vidu-q3'
  | 'cafe-poster'
  | 'mood-wardrobe'
  | 'vibe-3d-site'
  | 'product-ad'
  | 'suno-mv'
  | 'park-swing'
  | 'scout-cos'
  | 'fmcg-ad'
  | 'agent-team'
type LangView = 'en' | 'zh' | 'json' | 'vo' | 'sfx' | 'full'
type BizStage = 'validation' | 'foundations' | 'customers'

export function PromptPack() {
  const [pack, setPack] = useState<PackId>('agent-team')
  const [format, setFormat] = useState<'4:5' | '9:16'>('9:16')
  const [wall, setWall] = useState('clean minimal cream wall')
  const [pose, setPose] = useState<PoseRoll>(inkTwinPoses[0])
  const [inkMode, setInkMode] = useState<InkTwinMode>('still-chaos')
  const [inkUseRef, setInkUseRef] = useState(true)
  const [inkOutfit, setInkOutfit] = useState(
    'fashionable oversized shirt, cargo pants, and sneakers',
  )
  const [sheet, setSheet] = useState<CharacterSheetFields>(defaultCharacterSheet)
  const [view, setView] = useState<LangView>('full')
  const [copied, setCopied] = useState(false)
  const [status, setStatus] = useState('')

  // reverse
  const [preview, setPreview] = useState<string | null>(null)
  const [stats, setStats] = useState<ImageStats | null>(null)
  const [fields, setFields] = useState<ReverseFields>(defaultReverseFields)
  const [analyzing, setAnalyzing] = useState(false)

  // phone candid
  const [scenario, setScenario] = useState<PhoneCandidScenario>(
    phoneCandidScenarios[0],
  )
  const [camera, setCamera] = useState<
    'iphone-front' | 'iphone-rear' | 'android'
  >('iphone-front')
  const [subject, setSubject] = useState(
    '年轻成年东亚女性，自然真实身材比例，真实皮肤质感',
  )
  const [phoneGrain, setPhoneGrain] = useState(0.85)
  const [includeSignature, setIncludeSignature] = useState(true)
  const [signature, setSignature] = useState('DeepBlue')

  // vlog
  const [vlog, setVlog] = useState<VlogScenario>(vlogScenarios[0])
  const [vlogSubject, setVlogSubject] = useState(
    'young woman lifestyle creator, natural makeup, casual everyday outfit',
  )
  const [durationSec, setDurationSec] = useState(15)
  const [noMusic, setNoMusic] = useState(true)
  const [modelHint, setModelHint] = useState(
    'Optimized for Seedance 2.0 / BudgetPixel-style video models.',
  )

  // ref set (90s editorial 3-up)
  const [refSet, setRefSet] = useState<RefSetFields>(defaultRefSet)

  // music video
  const [mv, setMv] = useState<MvScenario>(mvScenarios[0])
  const [mvSubject, setMvSubject] = useState(
    'young woman performer, strong stage presence, precise dance lines, go-go energy',
  )
  const [mvDuration, setMvDuration] = useState(15)
  const [mvModel, setMvModel] = useState(
    'Seedance 2.0 / Kling / Runway-style video model',
  )

  const [shortFilm, setShortFilm] =
    useState<ShortFilmFields>(defaultShortFilm)

  const [charDance, setCharDance] =
    useState<CharDanceFields>(defaultCharDance)

  const [editorial, setEditorial] = useState<EditorialScenario>(
    editorialScenarios.find((s) => s.id === 'balcony-skyline') ??
      editorialScenarios[1],
  )
  const [edSubject, setEdSubject] = useState(
    'beautiful young adult East Asian woman',
  )
  const [edUseRef, setEdUseRef] = useState(true)

  const [tt, setTt] = useState<TtGrowthFields>(defaultTtGrowth)

  const [freeF, setFreeF] = useState<FreeAssetFields>(defaultFreeAssetFields)
  const [freePose, setFreePose] = useState(freeAssetPoses[0])

  const [blend, setBlend] = useState<BlenderMcpFields>(defaultBlenderMcp)
  const [blendIssue, setBlendIssue] = useState(
    'camera clips through trees; city materials look plastic; scale of towers is off',
  )

  const [biz, setBiz] = useState<BizPathFields>(defaultBizPath)
  const [bizStage, setBizStage] = useState<BizStage>('validation')

  const [charDaily, setCharDaily] =
    useState<CharDailyFields>(defaultCharDaily)
  const [dailyScene, setDailyScene] = useState<CharDailyScenario>(
    charDailyScenarios[0],
  )

  const [vidu, setVidu] = useState<ViduQ3Fields>(defaultViduQ3)
  const [viduScene, setViduScene] = useState<ViduQ3Scenario>(
    viduQ3Scenarios[0],
  )

  const [cafe, setCafe] = useState<CafePosterFields>(defaultCafePoster)
  const [cafeVar, setCafeVar] = useState<CafePosterVariant>(
    cafePosterVariants[0],
  )

  const [moodW, setMoodW] = useState<MoodWardrobeFields>(defaultMoodWardrobe)
  const [moodIssue, setMoodIssue] = useState(
    'scalloped lace hem uneven; midriff gap too large; bag floating off hip; sock lace cuffs different heights',
  )

  const [vibe3d, setVibe3d] = useState<Vibe3dSiteFields>(defaultVibe3dSite)

  const [productAd, setProductAd] = useState<ProductAdFields>(defaultProductAd)

  const [sunoMv, setSunoMv] = useState<SunoMvFields>(defaultSunoMv)

  const [parkSwing, setParkSwing] =
    useState<ParkSwingFields>(defaultParkSwing)

  const [scoutCos, setScoutCos] = useState<ScoutCosFields>(defaultScoutCos)

  const [fmcg, setFmcg] = useState<FmcgAdFields>(defaultFmcgAd)

  const [agentTeam, setAgentTeam] =
    useState<AgentTeamFields>(defaultAgentTeam)
  const [agentRoles] = useState<AgentRole[]>(defaultAgentRoles)

  useEffect(() => {
    return () => {
      if (preview) URL.revokeObjectURL(preview)
    }
  }, [preview])

  const phoneOpts = useMemo(
    () => ({
      scenario,
      format,
      camera,
      subject,
      signature,
      includeSignature,
      phoneGrain,
    }),
    [
      scenario,
      format,
      camera,
      subject,
      signature,
      includeSignature,
      phoneGrain,
    ],
  )

  const vlogOpts = useMemo(
    () => ({
      scenario: vlog,
      durationSec,
      subject: vlogSubject,
      aspect: format,
      noMusic,
      modelHint,
    }),
    [vlog, durationSec, vlogSubject, format, noMusic, modelHint],
  )

  const mvOpts = useMemo(
    () => ({
      scenario: mv,
      durationSec: mvDuration,
      aspect: format,
      subject: mvSubject,
      modelHint: mvModel,
    }),
    [mv, mvDuration, format, mvSubject, mvModel],
  )

  const output = useMemo(() => {
    if (pack === 'agent-team') {
      if (view === 'json')
        return JSON.stringify(
          buildAgentTeamJson(agentTeam, agentRoles),
          null,
          2,
        )
      if (view === 'vo' || view === 'sfx')
        return buildAgentTeamStandupPrompt(agentTeam, agentRoles)
      if (view === 'full' || view === 'zh')
        return buildAgentTeamProvisionPrompt(agentTeam, agentRoles)
      return buildAgentTeamPlaybook(agentTeam, agentRoles)
    }
    if (pack === 'fmcg-ad') {
      if (view === 'json')
        return JSON.stringify(buildFmcgAdJson(fmcg), null, 2)
      if (view === 'full' || view === 'zh' || view === 'vo' || view === 'sfx')
        return buildFmcgAdPrompt(fmcg)
      return buildFmcgAdPlaybook(fmcg)
    }
    if (pack === 'scout-cos') {
      if (view === 'json')
        return JSON.stringify(buildScoutCosJson(scoutCos), null, 2)
      if (view === 'vo' || view === 'sfx')
        return buildScoutCosStillPrompt(scoutCos)
      if (view === 'full' || view === 'zh')
        return buildScoutCosVideoPrompt(scoutCos)
      return buildScoutCosPlaybook(scoutCos)
    }
    if (pack === 'park-swing') {
      if (view === 'json')
        return JSON.stringify(buildParkSwingJson(parkSwing), null, 2)
      if (view === 'vo' || view === 'sfx')
        return buildParkSwingStillPrompt(parkSwing)
      if (view === 'full' || view === 'zh')
        return buildParkSwingVideoPrompt(parkSwing)
      return buildParkSwingPlaybook(parkSwing)
    }
    if (pack === 'suno-mv') {
      if (view === 'json')
        return JSON.stringify(buildSunoMvJson(sunoMv), null, 2)
      if (view === 'vo' || view === 'sfx')
        return buildSunoMvVideoPrompt(sunoMv)
      if (view === 'full' || view === 'zh')
        return buildSunoMvSongPrompt(sunoMv)
      return buildSunoMvPlaybook(sunoMv)
    }
    if (pack === 'product-ad') {
      if (view === 'json')
        return JSON.stringify(buildProductAdJson(productAd), null, 2)
      if (view === 'vo') return buildProductAdVideoPrompt(productAd)
      if (view === 'sfx' || view === 'zh')
        return buildProductAdListingCopy(productAd)
      if (view === 'full') return buildProductAdStillPrompt(productAd)
      return buildProductAdPlaybook(productAd)
    }
    if (pack === 'vibe-3d-site') {
      if (view === 'json')
        return JSON.stringify(buildVibe3dSiteJson(vibe3d), null, 2)
      if (view === 'vo' || view === 'sfx')
        return buildVibe3dSiteAvatarPrompt(vibe3d)
      if (view === 'full' || view === 'zh')
        return buildVibe3dSiteScaffoldPrompt(vibe3d)
      return buildVibe3dSitePlaybook(vibe3d)
    }
    if (pack === 'mood-wardrobe') {
      if (view === 'json')
        return JSON.stringify(buildMoodWardrobeJson(moodW, moodIssue), null, 2)
      if (view === 'full' || view === 'vo' || view === 'sfx')
        return buildMoodWardrobeFixPrompt(moodW, moodIssue)
      return buildMoodWardrobePrompt(moodW)
    }
    if (pack === 'cafe-poster') {
      if (view === 'json')
        return JSON.stringify(buildCafePosterJson(cafe, cafeVar), null, 2)
      if (view === 'full' || view === 'zh' || view === 'vo' || view === 'sfx')
        return buildCafePosterPrompt(cafe, cafeVar)
      return buildCafePosterPlaybook(cafe, cafeVar)
    }
    if (pack === 'vidu-q3') {
      if (view === 'json')
        return JSON.stringify(buildViduQ3Json(vidu, viduScene), null, 2)
      if (view === 'vo' || view === 'sfx')
        return buildViduQ3StillPrompt(vidu, viduScene)
      if (view === 'full' || view === 'zh')
        return buildViduQ3VideoPrompt(vidu, viduScene)
      return buildViduQ3Playbook(vidu, viduScene)
    }
    if (pack === 'char-daily') {
      if (view === 'json')
        return JSON.stringify(
          buildCharDailyJson(charDaily, dailyScene),
          null,
          2,
        )
      if (view === 'vo' || view === 'sfx')
        return buildCharDailyStoryboard(charDaily, dailyScene)
      if (view === 'full' || view === 'zh')
        return buildCharDailyVideoPrompt(charDaily, dailyScene)
      return buildCharDailyPlaybook(charDaily, dailyScene)
    }
    if (pack === 'biz-path') {
      if (view === 'json')
        return JSON.stringify(buildBizPathJson(biz, bizStage), null, 2)
      if (view === 'vo' || view === 'sfx' || view === 'full')
        return buildBizPathStagePrompt(biz, bizStage)
      return buildBizPathPlaybook(biz)
    }
    if (pack === 'blender-mcp') {
      if (view === 'json')
        return JSON.stringify(buildBlenderMcpJson(blend, blendIssue), null, 2)
      if (view === 'vo' || view === 'sfx' || view === 'full')
        return buildBlenderMcpFixPrompt(blend, blendIssue)
      return buildBlenderMcpBrief(blend)
    }
    if (pack === 'free-asset') {
      if (view === 'json')
        return JSON.stringify(
          buildFreeAssetJson(
            freePose.id,
            freePose.label,
            freePose.pose,
            freeF,
          ),
          null,
          2,
        )
      return buildFreeAssetProse(freePose.label, freePose.pose, freeF)
    }
    if (pack === 'tt-growth') {
      if (view === 'json')
        return JSON.stringify(buildTtGrowthJson(tt), null, 2)
      if (view === 'vo' || view === 'sfx' || view === 'full')
        return buildTtGrowthVideoPrompt(tt)
      return buildTtGrowthPlaybook(tt)
    }
    if (pack === 'editorial') {
      if (view === 'json')
        return JSON.stringify(
          buildEditorialJson(editorial, edSubject, edUseRef),
          null,
          2,
        )
      if (view === 'zh' || view === 'vo')
        return `${editorial.caption}\n\n${buildEditorialProse(editorial, edSubject, edUseRef)}`
      return buildEditorialProse(editorial, edSubject, edUseRef)
    }
    if (pack === 'char-dance') {
      if (view === 'json')
        return JSON.stringify(buildCharDanceJson(charDance), null, 2)
      if (view === 'zh') return buildCharDanceZh(charDance)
      if (view === 'vo' || view === 'sfx')
        return charDanceTimeline
          .map((x) => `${x.t} | ${x.cam}\n${x.action}`)
          .join('\n\n')
      return buildCharDanceEn(charDance)
    }
    if (pack === 'short-film') {
      if (view === 'json')
        return JSON.stringify(buildShortFilmJson(shortFilm), null, 2)
      if (view === 'vo' || view === 'sfx' || view === 'zh')
        return buildShortFilmStoryboard(shortFilm)
      return buildShortFilmProse(shortFilm)
    }
    if (pack === 'mv') {
      if (view === 'json') return JSON.stringify(buildMvJson(mvOpts), null, 2)
      if (view === 'zh')
        return `${mv.title}\n\n${mv.conceptZh}\n\n${buildMvProse(mvOpts)}`
      return buildMvProse(mvOpts)
    }
    if (pack === 'ref-set') {
      if (view === 'json')
        return JSON.stringify(buildRefSetJson(refSet), null, 2)
      return buildRefSetProse(refSet)
    }
    if (pack === 'vlog') {
      if (view === 'json') return JSON.stringify(buildVlogJson(vlogOpts), null, 2)
      if (view === 'vo') return buildVlogVoiceover(vlogOpts)
      if (view === 'sfx') return buildVlogSoundDesign(vlogOpts)
      if (view === 'en') return buildVlogProse(vlogOpts)
      return buildVlogFull(vlogOpts)
    }
    if (pack === 'reverse') {
      if (view === 'json')
        return JSON.stringify(buildReverseJson(stats, fields), null, 2)
      if (view === 'zh') return buildReverseProseZh(stats, fields)
      if (view === 'vo' || view === 'sfx')
        return buildReverseAnalysisChecklist(stats)
      if (view === 'full') return buildReverseProseEs(stats, fields)
      return buildReverseProseEn(stats, fields)
    }
    if (pack === 'phone-candid') {
      if (view === 'json')
        return JSON.stringify(buildPhoneCandidJson(phoneOpts), null, 2)
      if (view === 'zh') return buildPhoneCandidZh(phoneOpts)
      return buildPhoneCandidProse(phoneOpts)
    }
    if (pack === 'ink-twin') {
      const inkOpts = {
        format,
        pose,
        wall,
        mode: inkMode,
        useReference: inkUseRef,
        outfitNote: inkOutfit,
      }
      if (view === 'json')
        return JSON.stringify(buildInkTwinJson(inkOpts), null, 2)
      if (view === 'zh' || view === 'vo' || view === 'sfx')
        return buildInkTwinShort(inkOpts)
      return buildInkTwinProse(inkOpts)
    }
    if (view === 'json')
      return JSON.stringify(buildCharacterSheetJson(sheet), null, 2)
    return buildCharacterSheetPrompt(sheet)
  }, [
    pack,
    view,
    format,
    pose,
    wall,
    sheet,
    stats,
    fields,
    phoneOpts,
    vlogOpts,
    inkMode,
    inkUseRef,
    inkOutfit,
    refSet,
    mvOpts,
    mv,
    shortFilm,
    charDance,
    editorial,
    edSubject,
    edUseRef,
    tt,
    freeF,
    freePose,
    blend,
    blendIssue,
    biz,
    bizStage,
    charDaily,
    dailyScene,
    vidu,
    viduScene,
    cafe,
    cafeVar,
    moodW,
    moodIssue,
    vibe3d,
    productAd,
    sunoMv,
    parkSwing,
    scoutCos,
    fmcg,
    agentTeam,
    agentRoles,
  ])

  const onFile = async (file: File | null) => {
    if (!file) return
    if (!file.type.startsWith('image/')) {
      setStatus('Please upload an image file')
      return
    }
    setAnalyzing(true)
    setStatus('Analyzing palette & geometry…')
    try {
      if (preview) URL.revokeObjectURL(preview)
      const { stats: s, previewUrl } = await analyzeImageFile(file)
      setStats(s)
      setPreview(previewUrl)
      setFields((f) => ({
        ...f,
        lighting:
          f.lighting ||
          (s.brightness === 'dark'
            ? 'low-key dramatic light'
            : s.brightness === 'bright'
              ? 'bright high-key light'
              : 'soft even daylight'),
      }))
      setStatus(
        `Analyzed ${s.width}×${s.height} · ${s.aspect} · ${s.palette.length} colors`,
      )
    } catch {
      setStatus('Could not read image')
    } finally {
      setAnalyzing(false)
    }
  }

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(output)
      setCopied(true)
      setStatus('Copied to clipboard')
      window.setTimeout(() => setCopied(false), 1600)
    } catch {
      setStatus('Clipboard blocked — use Export instead')
    }
  }

  const exportFile = () => {
    const ext = view === 'json' ? 'json' : 'md'
    const name =
      pack === 'agent-team'
        ? `agent-team-roster.${ext}`
        : pack === 'fmcg-ad'
        ? `fmcg-ad-${fmcg.productName.replace(/\s+/g, '-').toLowerCase() || 'product'}.${ext}`
        : pack === 'scout-cos'
        ? `scout-cos-${scoutCos.stage}-${scoutCos.durationSec}s.${ext}`
        : pack === 'park-swing'
        ? `park-swing-${parkSwing.captionMode}-${parkSwing.durationSec}s.${ext}`
        : pack === 'suno-mv'
        ? `suno-mv-${sunoMv.trackTitle.replace(/\s+/g, '-').toLowerCase() || 'track'}.${ext}`
        : pack === 'product-ad'
        ? `product-ad-${productAd.productName.slice(0, 32).replace(/\s+/g, '-').toLowerCase() || 'item'}.${ext}`
        : pack === 'vibe-3d-site'
        ? `vibe-3d-portfolio-${vibe3d.name.replace(/\s+/g, '-').toLowerCase() || 'site'}.${ext}`
        : pack === 'mood-wardrobe'
        ? `mood-wardrobe-dark-girly-preppy.${ext}`
        : pack === 'cafe-poster'
        ? `cafe-poster-${cafeVar.id}.${ext}`
        : pack === 'vidu-q3'
        ? `vidu-q3-${viduScene.id}-${vidu.durationSec}s.${ext}`
        : pack === 'char-daily'
        ? `char-daily-${dailyScene.id}-${charDaily.durationSec}s.${ext}`
        : pack === 'biz-path'
        ? `biz-path-${view === 'json' ? 'all' : view === 'full' || view === 'vo' || view === 'sfx' ? bizStage : 'playbook'}.${ext}`
        : pack === 'blender-mcp'
        ? `blender-mcp-${view === 'full' || view === 'vo' ? 'fix' : 'brief'}.${ext}`
        : pack === 'free-asset'
          ? `free-asset-${freePose.id}.${ext}`
          : pack === 'tt-growth'
          ? `tiktok-virtual-model-blueprint.${ext}`
          : pack === 'editorial'
          ? `editorial-${editorial.id}.${ext}`
          : pack === 'char-dance'
          ? `char-dance-seedance-15s.${ext}`
          : pack === 'short-film'
          ? `short-film-${shortFilm.title.replace(/\s+/g, '-').toLowerCase() || 'untitled'}.${ext}`
          : pack === 'mv'
          ? `mv-${mv.id}-${mvDuration}s.${ext}`
          : pack === 'ref-set'
            ? `ref-set-90s-editorial.${ext}`
              : pack === 'vlog'
              ? `vlog-${vlog.id}-${durationSec}s-${format.replace(':', 'x')}.${ext}`
              : pack === 'reverse'
                ? `image-to-prompt-${stats?.aspect?.replace(':', 'x') || 'card'}.${ext}`
                : pack === 'phone-candid'
                  ? `phone-candid-${scenario.id}-${format.replace(':', 'x')}.${ext}`
                  : pack === 'ink-twin'
                    ? `ink-twin-${format.replace(':', 'x')}-${pose.id}.${ext}`
                    : `character-sheet-${sheet.name.replace(/\s+/g, '-').toLowerCase() || 'role'}.${ext}`
    downloadText(
      name,
      output,
      view === 'json' ? 'application/json' : 'text/markdown',
    )
    setStatus(`Downloaded ${name}`)
  }

  const rollPose = () => {
    const next =
      inkTwinPoses[Math.floor(Math.random() * inkTwinPoses.length)]
    setPose(next)
    setStatus(`Pose roll → ${next.label}`)
  }

  const showLangTabs =
    pack === 'reverse' ||
    pack === 'phone-candid' ||
    pack === 'mv' ||
    pack === 'char-dance'
  const showVlogTabs = pack === 'vlog'

  return (
    <div className="page page-full">
      <AppHeader
        title="Prompt Pack"
        subtitle="Agent Team · FMCG · Scout Cos · Park Swing · Suno · Product · Vibe 3D · Mood · Café · Vidu · 日常"
        backTo="/"
      />

      <div className="mb-3 flex gap-1 overflow-x-auto rounded-2xl bg-cream-dark p-1 scrollbar-none">
        {(
          [
            ['agent-team', 'Agent Team'],
            ['fmcg-ad', 'FMCG Ad'],
            ['scout-cos', 'Scout Cos'],
            ['park-swing', 'Park Swing'],
            ['suno-mv', 'Suno MV'],
            ['product-ad', 'Product Ad'],
            ['vibe-3d-site', 'Vibe 3D站'],
            ['mood-wardrobe', 'Mood衣装'],
            ['cafe-poster', 'Café Poster'],
            ['vidu-q3', 'Vidu Q3'],
            ['char-daily', '日常シリーズ'],
            ['biz-path', 'Biz Path'],
            ['blender-mcp', 'Blender MCP'],
            ['free-asset', 'Free 素材'],
            ['tt-growth', 'TikTok 1M'],
            ['editorial', '社论大片'],
            ['char-dance', '角色舞15s'],
            ['short-film', '短編カット'],
            ['mv', 'MV Dance'],
            ['ref-set', '90s Ref×3'],
            ['vlog', 'Vlog 15s'],
            ['phone-candid', '情景再现'],
            ['reverse', 'Image→Prompt'],
            ['ink-twin', 'Ink Twin'],
            ['character-sheet', '角色卡'],
          ] as const
        ).map(([id, label]) => (
          <button
            key={id}
            type="button"
            onClick={() => {
              setPack(id)
              setView(
                id === 'vlog'
                  ? 'full'
                  : id === 'phone-candid' || id === 'mv' || id === 'char-dance'
                    ? 'zh'
                    : 'en',
              )
            }}
            className={[
              'shrink-0 rounded-xl px-3 py-2 text-[0.7rem] font-semibold sm:text-sm',
              pack === id ? 'bg-card text-green shadow-sm' : 'text-ink-muted',
            ].join(' ')}
          >
            {label}
          </button>
        ))}
      </div>

      {pack === 'agent-team' ? (
        <section className="card mb-3 space-y-3 p-3">
          <p className="text-[0.7rem] leading-relaxed text-ink-faint">
            Design a personal multi-agent team — humans + agents. Thesis from{' '}
            <a
              className="text-green underline"
              href="https://x.com/xhawkCEO/status/2074796055724781927"
              target="_blank"
              rel="noreferrer"
            >
              @xhawkCEO
            </a>
            : “The future is a team of agents for every person.” Offline kit —
            not affiliated with XHawk.
          </p>

          {(
            [
              ['humanRole', 'Human role'],
              ['domain', 'Domain'],
              ['northStar', 'North star'],
              ['constraints', 'Hard constraints'],
              ['stack', 'Runtime stack'],
              ['communication', 'Communication'],
              ['modelHint', 'Model routing'],
              ['extra', 'Extra'],
            ] as const
          ).map(([key, label]) => (
            <label key={key} className="block text-xs text-ink-muted">
              {label}
              <textarea
                className="input mt-1 min-h-12"
                value={agentTeam[key]}
                onChange={(e) =>
                  setAgentTeam((s) => ({ ...s, [key]: e.target.value }))
                }
              />
            </label>
          ))}

          <div className="rounded-xl border border-border bg-cream-dark/40 p-3">
            <p className="mb-2 text-xs font-semibold text-ink-muted">
              Default roster ({agentRoles.length})
            </p>
            <ul className="space-y-1.5 text-[0.7rem] leading-snug text-ink-faint">
              {agentRoles.map((r) => (
                <li key={r.id}>
                  <span className="font-semibold text-ink-muted">
                    {r.name}
                  </span>{' '}
                  — {r.title}: {r.mission}
                </li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}

      {pack === 'fmcg-ad' ? (
        <section className="card mb-3 space-y-3 p-3">
          <p className="text-[0.7rem] leading-relaxed text-ink-faint">
            Premium FMCG / packaged-goods campaign still: hero package (~50%),
            serving bowl, ingredients, abstract brand-matched BG, optional
            headlines + up to 3 benefit icons. Fill every slot, copy Full
            prompt into GPT Image / Flux.
          </p>

          <div className="flex flex-wrap gap-3 text-xs text-ink-muted">
            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={fmcg.useProductRef}
                onChange={(e) =>
                  setFmcg((s) => ({ ...s, useProductRef: e.target.checked }))
                }
              />
              Preserve product pack shot if uploaded
            </label>
            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={fmcg.useBackgroundRef}
                onChange={(e) =>
                  setFmcg((s) => ({
                    ...s,
                    useBackgroundRef: e.target.checked,
                  }))
                }
              />
              Adapt from background reference
            </label>
          </div>

          {(
            [
              ['brandName', 'Brand name'],
              ['productName', 'Product name'],
              ['productCategory', 'Product category'],
              ['packageType', 'Package type'],
              ['flavor', 'Flavor'],
              ['heroIngredient', 'Hero ingredient'],
              ['supportingIngredients', 'Supporting ingredients'],
              ['servingBowl', 'Serving bowl'],
              ['productBenefits', 'Benefits (· separated, max 3 used)'],
              ['primaryHeadline', 'Primary headline'],
              ['secondaryLine', 'Secondary line'],
              ['brandColors', 'Brand colors'],
              ['imageRatio', 'Image ratio'],
              ['modelHint', 'Model'],
              ['extra', 'Extra'],
            ] as const
          ).map(([key, label]) => (
            <label key={key} className="block text-xs text-ink-muted">
              {label}
              <textarea
                className="input mt-1 min-h-12"
                value={fmcg[key]}
                onChange={(e) =>
                  setFmcg((s) => ({ ...s, [key]: e.target.value }))
                }
              />
            </label>
          ))}
        </section>
      ) : null}

      {pack === 'scout-cos' ? (
        <section className="card mb-3 space-y-3 p-3">
          <p className="text-[0.7rem] leading-relaxed text-ink-faint">
            Cool-girl scout cosplay progression (Grok Imagine-style). Workflow
            from{' '}
            <a
              className="text-green underline"
              href="https://x.com/KOa5p/status/2080636742328304044"
              target="_blank"
              rel="noreferrer"
            >
              @KOa5p
            </a>{' '}
            (uniform → blades → wires). <strong>Original designs only</strong> —
            no official franchise logos/characters.
          </p>

          <div>
            <p className="mb-1.5 text-xs text-ink-muted">Stage</p>
            <div className="flex flex-wrap gap-1">
              {scoutCosStages.map((s) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() =>
                    setScoutCos((prev) => ({ ...prev, stage: s.id }))
                  }
                  className={[
                    'btn btn-sm',
                    scoutCos.stage === s.id ? 'btn-primary' : 'btn-outline',
                  ].join(' ')}
                >
                  {s.labelJa}
                </button>
              ))}
            </div>
            <p className="mt-2 text-[0.65rem] leading-relaxed text-ink-faint">
              {scoutCosStages.find((s) => s.id === scoutCos.stage)?.focus}
            </p>
          </div>

          {(
            [
              ['characterName', 'Character OC'],
              ['look', 'Look lock'],
              ['ageNote', 'Age / safety'],
              ['uniform', 'Uniform (original)'],
              ['blades', 'Blades props'],
              ['wireGear', 'Wire / maneuver props'],
              ['pose', 'Pose'],
              ['setting', 'Setting'],
              ['aspect', 'Aspect'],
              ['modelHint', 'Model stack'],
              ['extra', 'Extra'],
            ] as const
          ).map(([key, label]) => (
            <label key={key} className="block text-xs text-ink-muted">
              {label}
              <textarea
                className={[
                  'input mt-1',
                  ['uniform', 'blades', 'wireGear'].includes(key)
                    ? 'min-h-20'
                    : 'min-h-12',
                ].join(' ')}
                value={scoutCos[key]}
                onChange={(e) =>
                  setScoutCos((s) => ({ ...s, [key]: e.target.value }))
                }
              />
            </label>
          ))}

          <label className="block text-xs text-ink-muted">
            Duration (sec)
            <input
              type="number"
              min={6}
              max={20}
              className="input mt-1"
              value={scoutCos.durationSec}
              onChange={(e) =>
                setScoutCos((s) => ({
                  ...s,
                  durationSec: Number(e.target.value) || 10,
                }))
              }
            />
          </label>
        </section>
      ) : null}

      {pack === 'park-swing' ? (
        <section className="card mb-3 space-y-3 p-3">
          <p className="text-[0.7rem] leading-relaxed text-ink-faint">
            Outdoor park-swing lifestyle UGC (~11s vertical). Pattern from{' '}
            <a
              className="text-green underline"
              href="https://x.com/rooaasiiee/status/2080562941657804895"
              target="_blank"
              rel="noreferrer"
            >
              @rooaasiiee
            </a>
            — reframed to confident/playful captions, SFW public-park framing
            (cute eyes &amp; smile first).
          </p>

          <div>
            <p className="mb-1.5 text-xs text-ink-muted">Caption mode</p>
            <div className="flex flex-wrap gap-1">
              {parkSwingCaptionPresets.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() =>
                    setParkSwing((s) => ({
                      ...s,
                      captionMode: p.id,
                      caption: p.caption,
                    }))
                  }
                  className={[
                    'btn btn-sm',
                    parkSwing.captionMode === p.id
                      ? 'btn-primary'
                      : 'btn-outline',
                  ].join(' ')}
                >
                  {p.label}
                </button>
              ))}
            </div>
          </div>

          {(
            [
              ['subject', 'Subject'],
              ['bodyNote', 'Body note (natural)'],
              ['outfit', 'Outfit (SFW)'],
              ['setting', 'Setting'],
              ['action', 'Action'],
              ['expression', 'Expression'],
              ['caption', 'Caption'],
              ['camera', 'Camera'],
              ['aspect', 'Aspect'],
              ['modelHint', 'Model stack'],
              ['extra', 'Extra'],
            ] as const
          ).map(([key, label]) => (
            <label key={key} className="block text-xs text-ink-muted">
              {label}
              <textarea
                className="input mt-1 min-h-12"
                value={parkSwing[key]}
                onChange={(e) =>
                  setParkSwing((s) => ({ ...s, [key]: e.target.value }))
                }
              />
            </label>
          ))}

          <label className="block text-xs text-ink-muted">
            Duration (sec)
            <input
              type="number"
              min={6}
              max={30}
              className="input mt-1"
              value={parkSwing.durationSec}
              onChange={(e) =>
                setParkSwing((s) => ({
                  ...s,
                  durationSec: Number(e.target.value) || 11,
                }))
              }
            />
          </label>
        </section>
      ) : null}

      {pack === 'suno-mv' ? (
        <section className="card mb-3 space-y-3 p-3">
          <p className="text-[0.7rem] leading-relaxed text-ink-faint">
            AI artist pipeline: <strong>Suno</strong> track → locked OC stills →
            short MV (~11s). Inspired by{' '}
            <a
              className="text-green underline"
              href="https://x.com/Mugi_Records/status/2080683885382500630"
              target="_blank"
              rel="noreferrer"
            >
              @Mugi_Records
            </a>{' '}
            (Suno + image/video). Use original music &amp; your OC only.
          </p>

          {(
            [
              ['artistName', 'Artist OC name'],
              ['trackTitle', 'Track title'],
              ['genre', 'Genre'],
              ['mood', 'Mood'],
              ['bpmNote', 'Tempo / feel'],
              ['vocal', 'Vocal'],
              ['lyricsHook', 'Chorus hook'],
              ['sunoStyle', 'Suno style tags'],
              ['character', 'Character lock'],
              ['ageNote', 'Age / safety'],
              ['visualStyle', 'Visual style'],
              ['setting', 'Setting'],
              ['aspect', 'Aspect'],
              ['modelHint', 'Tool stack'],
              ['extra', 'Extra'],
            ] as const
          ).map(([key, label]) => (
            <label key={key} className="block text-xs text-ink-muted">
              {label}
              <textarea
                className="input mt-1 min-h-12"
                value={sunoMv[key]}
                onChange={(e) =>
                  setSunoMv((s) => ({ ...s, [key]: e.target.value }))
                }
              />
            </label>
          ))}

          <label className="block text-xs text-ink-muted">
            Clip duration (sec)
            <input
              type="number"
              min={6}
              max={60}
              className="input mt-1"
              value={sunoMv.durationSec}
              onChange={(e) =>
                setSunoMv((s) => ({
                  ...s,
                  durationSec: Number(e.target.value) || 11,
                }))
              }
            />
          </label>
        </section>
      ) : null}

      {pack === 'product-ad' ? (
        <section className="card mb-3 space-y-3 p-3">
          <p className="text-[0.7rem] leading-relaxed text-ink-faint">
            Craft-commerce product ads (still + UGC video + listing). Default
            template from{' '}
            <a
              className="text-green underline"
              href="https://x.com/EverydayLivinco/status/2077684117651816877"
              target="_blank"
              rel="noreferrer"
            >
              @EverydayLivinco
            </a>{' '}
            wood page holder — swap fields for any gift/home SKU.
          </p>

          {(
            [
              ['productName', 'Product name'],
              ['productType', 'Product type'],
              ['materials', 'Materials / finish'],
              ['heroBenefit', 'Hero benefit'],
              ['painPoints', 'Pain points'],
              ['personalization', 'Personalization'],
              ['audience', 'Audience'],
              ['shopUrl', 'Shop URL'],
              ['priceNote', 'Price / offer note'],
              ['aspect', 'Aspect'],
              ['modelHint', 'Model stack'],
              ['extra', 'Extra'],
            ] as const
          ).map(([key, label]) => (
            <label key={key} className="block text-xs text-ink-muted">
              {label}
              <textarea
                className="input mt-1 min-h-12"
                value={productAd[key]}
                onChange={(e) =>
                  setProductAd((s) => ({ ...s, [key]: e.target.value }))
                }
              />
            </label>
          ))}

          <label className="block text-xs text-ink-muted">
            Video duration (sec)
            <input
              type="number"
              min={6}
              max={60}
              className="input mt-1"
              value={productAd.durationSec}
              onChange={(e) =>
                setProductAd((s) => ({
                  ...s,
                  durationSec: Number(e.target.value) || 15,
                }))
              }
            />
          </label>
        </section>
      ) : null}

      {pack === 'vibe-3d-site' ? (
        <section className="card mb-3 space-y-3 p-3">
          <p className="text-[0.7rem] leading-relaxed text-ink-faint">
            Vibe Coding → interactive 3D mini-me portfolio / resume. Inspired by{' '}
            <a
              className="text-green underline"
              href="https://x.com/SenZh4/status/2080294458739036606"
              target="_blank"
              rel="noreferrer"
            >
              @SenZh4
            </a>{' '}
            (photo→3D avatar + site; optional beginner generator). Hooks into
            Models / VRM / Blender MCP in this app.
          </p>

          {(
            [
              ['name', 'Name'],
              ['role', 'Role'],
              ['oneLiner', 'One-liner'],
              ['skills', 'Skills'],
              ['projects', 'Projects (one per line)'],
              ['tone', 'Tone'],
              ['avatarSource', 'Avatar pipeline'],
              ['techPrefs', 'Tech stack'],
              ['interactions', 'Interactions'],
              ['deploy', 'Deploy'],
              ['modelHint', 'Agent / model stack'],
              ['extra', 'Extra'],
            ] as const
          ).map(([key, label]) => (
            <label key={key} className="block text-xs text-ink-muted">
              {label}
              <textarea
                className={[
                  'input mt-1',
                  key === 'projects' ? 'min-h-24' : 'min-h-12',
                ].join(' ')}
                value={vibe3d[key]}
                onChange={(e) =>
                  setVibe3d((s) => ({ ...s, [key]: e.target.value }))
                }
              />
            </label>
          ))}
        </section>
      ) : null}

      {pack === 'mood-wardrobe' ? (
        <section className="card mb-3 space-y-3 p-3">
          <p className="text-[0.7rem] leading-relaxed text-ink-faint">
            【ダークガーリー×プレッピー】 modular wardrobe for ChatGPT Images —
            swap Top / Bottom / Legwear / Footwear / Bag / Accessories. From{' '}
            <a
              className="text-green underline"
              href="https://x.com/MoodLock_JP/status/2080487099283980691"
              target="_blank"
              rel="noreferrer"
            >
              @MoodLock_JP
            </a>
            . Fix pass keeps face / hair / BG locked.
          </p>

          <div>
            <p className="mb-1.5 text-xs text-ink-muted">Quick-swap Bottom</p>
            <div className="flex flex-wrap gap-1">
              {moodWardrobeBottomPresets.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() =>
                    setMoodW((s) => ({ ...s, bottom: p.text }))
                  }
                  className="btn btn-sm btn-outline"
                >
                  {p.label}
                </button>
              ))}
            </div>
          </div>

          {(
            [
              ['styleTag', 'Style tag'],
              ['subject', 'Subject'],
              ['pose', 'Pose'],
              ['hairMakeup', 'Hair & beauty'],
              ['setting', 'Setting'],
              ['lighting', 'Lighting'],
              ['camera', 'Camera'],
              ['top', 'Top'],
              ['bottom', 'Bottom'],
              ['legwear', 'Legwear'],
              ['footwear', 'Footwear'],
              ['bag', 'Bag'],
              ['accessories', 'Accessories'],
              ['keepLock', 'Keep-lock rules'],
              ['modelHint', 'Model'],
              ['extra', 'Extra'],
            ] as const
          ).map(([key, label]) => (
            <label key={key} className="block text-xs text-ink-muted">
              {label}
              <textarea
                className={[
                  'input mt-1',
                  ['top', 'bottom', 'legwear', 'footwear', 'bag', 'accessories'].includes(
                    key,
                  )
                    ? 'min-h-24'
                    : 'min-h-12',
                ].join(' ')}
                value={moodW[key]}
                onChange={(e) =>
                  setMoodW((s) => ({ ...s, [key]: e.target.value }))
                }
              />
            </label>
          ))}

          <label className="block text-xs text-ink-muted">
            Fix iteration issue
            <textarea
              className="input mt-1 min-h-14"
              value={moodIssue}
              onChange={(e) => setMoodIssue(e.target.value)}
            />
          </label>
        </section>
      ) : null}

      {pack === 'cafe-poster' ? (
        <section className="card mb-3 space-y-3 p-3">
          <p className="text-[0.7rem] leading-relaxed text-ink-faint">
            Premium 1:1 Korean/Japanese café promo poster (GPT Image 2). From{' '}
            <a
              className="text-green underline"
              href="https://x.com/SimplyAnnisa/status/2080648358914658503"
              target="_blank"
              rel="noreferrer"
            >
              @SimplyAnnisa
            </a>
            — hero drink + sticker cutout + elegant type; no price tags / Order
            Now / QR spam.
          </p>

          <div>
            <p className="mb-1.5 text-xs text-ink-muted">Drink variant</p>
            <div className="flex flex-wrap gap-1">
              {cafePosterVariants.map((v) => (
                <button
                  key={v.id}
                  type="button"
                  onClick={() => setCafeVar(v)}
                  className={[
                    'btn btn-sm',
                    cafeVar.id === v.id ? 'btn-primary' : 'btn-outline',
                  ].join(' ')}
                >
                  {v.label}
                </button>
              ))}
            </div>
            <p className="mt-2 text-[0.65rem] leading-relaxed text-ink-faint">
              {cafeVar.largeWord} / {cafeVar.scriptWord} · {cafeVar.colors}
            </p>
          </div>

          <label className="block text-xs text-ink-muted">
            Product name override (optional)
            <input
              className="input mt-1"
              value={cafe.productName}
              placeholder={cafeVar.drinkName}
              onChange={(e) =>
                setCafe((s) => ({ ...s, productName: e.target.value }))
              }
            />
          </label>

          <label className="flex items-center gap-2 text-xs text-ink-muted">
            <input
              type="checkbox"
              checked={cafe.useUploadedProduct}
              onChange={(e) =>
                setCafe((s) => ({
                  ...s,
                  useUploadedProduct: e.target.checked,
                }))
              }
            />
            Prefer uploaded product image when provided
          </label>

          {(
            [
              ['canvas', 'Canvas'],
              ['modelHint', 'Model'],
              ['extra', 'Extra notes'],
            ] as const
          ).map(([key, label]) => (
            <label key={key} className="block text-xs text-ink-muted">
              {label}
              <textarea
                className="input mt-1 min-h-12"
                value={cafe[key]}
                onChange={(e) =>
                  setCafe((s) => ({ ...s, [key]: e.target.value }))
                }
              />
            </label>
          ))}
        </section>
      ) : null}

      {pack === 'vidu-q3' ? (
        <section className="card mb-3 space-y-3 p-3">
          <p className="text-[0.7rem] leading-relaxed text-ink-faint">
            Morning / social shorts on{' '}
            <strong>Vidu Q3</strong> (I2V + native audio). Inspired by{' '}
            <a
              className="text-green underline"
              href="https://x.com/keshiAIart/status/2080776412429246758"
              target="_blank"
              rel="noreferrer"
            >
              @keshiAIart
            </a>{' '}
            「おはようっ！ Vidu Q3」— stills via Niji/MJ, motion on Q3. Your OC
            only.
          </p>

          <div>
            <p className="mb-1.5 text-xs text-ink-muted">Scene template</p>
            <div className="flex flex-wrap gap-1">
              {viduQ3Scenarios.map((s) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setViduScene(s)}
                  className={[
                    'btn btn-sm',
                    viduScene.id === s.id ? 'btn-primary' : 'btn-outline',
                  ].join(' ')}
                >
                  {s.labelJa}
                </button>
              ))}
            </div>
            <p className="mt-2 text-[0.65rem] leading-relaxed text-ink-faint">
              Caption: {viduScene.caption} · {viduScene.action}
            </p>
          </div>

          {(
            [
              ['subject', 'Subject'],
              ['look', 'Look'],
              ['ageNote', 'Age / safety'],
              ['aspect', 'Aspect'],
              ['stillStack', 'Still stack'],
              ['modelHint', 'Video model'],
              ['constraints', 'Constraints'],
              ['extra', 'Extra'],
            ] as const
          ).map(([key, label]) => (
            <label key={key} className="block text-xs text-ink-muted">
              {label}
              <textarea
                className="input mt-1 min-h-12"
                value={vidu[key]}
                onChange={(e) =>
                  setVidu((s) => ({ ...s, [key]: e.target.value }))
                }
              />
            </label>
          ))}

          <label className="block text-xs text-ink-muted">
            Duration (sec)
            <input
              type="number"
              min={4}
              max={16}
              className="input mt-1"
              value={vidu.durationSec}
              onChange={(e) =>
                setVidu((s) => ({
                  ...s,
                  durationSec: Number(e.target.value) || 10,
                }))
              }
            />
          </label>
        </section>
      ) : null}

      {pack === 'char-daily' ? (
        <section className="card mb-3 space-y-3 p-3">
          <p className="text-[0.7rem] leading-relaxed text-ink-faint">
            CapCut AI + Seedance 2.0 mini character daily-life series. Method
            inspired by{' '}
            <a
              className="text-green underline"
              href="https://x.com/luci_ole/status/2080492573580484770"
              target="_blank"
              rel="noreferrer"
            >
              @luci_ole
            </a>{' '}
            #○○ちゃんの日常 — use <strong>your</strong> OC only; do not copy
            their character.
          </p>

          <div>
            <p className="mb-1.5 text-xs text-ink-muted">Episode template</p>
            <div className="flex flex-wrap gap-1">
              {charDailyScenarios.map((s) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setDailyScene(s)}
                  className={[
                    'btn btn-sm',
                    dailyScene.id === s.id ? 'btn-primary' : 'btn-outline',
                  ].join(' ')}
                >
                  {s.labelJa}
                </button>
              ))}
            </div>
            <p className="mt-2 text-[0.65rem] leading-relaxed text-ink-faint">
              {dailyScene.hook} · Twist: {dailyScene.twist}
            </p>
          </div>

          {(
            [
              ['seriesName', 'Series name'],
              ['seriesTag', 'Hashtags / end card'],
              ['characterName', 'Character name'],
              ['look', 'Look lock'],
              ['ageNote', 'Age / safety note'],
              ['artStyle', 'Art style'],
              ['aspect', 'Aspect'],
              ['modelHint', 'Tool stack'],
              ['audioNote', 'Audio'],
              ['extra', 'Extra notes'],
            ] as const
          ).map(([key, label]) => (
            <label key={key} className="block text-xs text-ink-muted">
              {label}
              <textarea
                className="input mt-1 min-h-12"
                value={charDaily[key]}
                onChange={(e) =>
                  setCharDaily((s) => ({ ...s, [key]: e.target.value }))
                }
              />
            </label>
          ))}

          <label className="block text-xs text-ink-muted">
            Duration (sec)
            <input
              type="number"
              min={8}
              max={120}
              className="input mt-1"
              value={charDaily.durationSec}
              onChange={(e) =>
                setCharDaily((s) => ({
                  ...s,
                  durationSec: Number(e.target.value) || 60,
                }))
              }
            />
          </label>
        </section>
      ) : null}

      {pack === 'biz-path' ? (
        <section className="card mb-3 space-y-3 p-3">
          <p className="text-[0.7rem] leading-relaxed text-ink-faint">
            Guided idea → validation → brand → first customers. Inspired by{' '}
            <a
              className="text-green underline"
              href="https://x.com/DraperChat/status/2080188625464221782"
              target="_blank"
              rel="noreferrer"
            >
              @DraperChat
            </a>{' '}
            /{' '}
            <a
              className="text-green underline"
              href="https://draper.chat/"
              target="_blank"
              rel="noreferrer"
            >
              draper.chat
            </a>
            . Offline prompts for any LLM — not affiliated with the paid product.
          </p>

          {(
            [
              ['idea', 'Idea seed'],
              ['origin', 'Origin / why you'],
              ['productType', 'Product type'],
              ['customerGuess', 'Customer guess'],
              ['founderStrengths', 'Founder strengths'],
              ['hoursPerWeek', 'Hours / week'],
              ['monthlyBudget', 'Monthly budget'],
              ['constraints', 'Constraints'],
              ['modelHint', 'Model / mode'],
            ] as const
          ).map(([key, label]) => (
            <label key={key} className="block text-xs text-ink-muted">
              {label}
              <textarea
                className="input mt-1 min-h-12"
                value={biz[key]}
                onChange={(e) =>
                  setBiz((s) => ({ ...s, [key]: e.target.value }))
                }
              />
            </label>
          ))}

          <div>
            <p className="mb-1.5 text-xs text-ink-muted">Active stage (for Stage prompt)</p>
            <div className="flex flex-wrap gap-1">
              {(
                [
                  ['validation', '01 Validation'],
                  ['foundations', '02 Foundations'],
                  ['customers', '03 Customers'],
                ] as const
              ).map(([id, label]) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => setBizStage(id)}
                  className={[
                    'btn btn-sm',
                    bizStage === id ? 'btn-primary' : 'btn-outline',
                  ].join(' ')}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {pack === 'blender-mcp' ? (
        <section className="card mb-3 space-y-3 p-3">
          <p className="text-[0.7rem] leading-relaxed text-ink-faint">
            Text → editable Blender world via MCP (e.g. Kimi K3). Build, render,
            inspect, edit — keep .blend, not a dead video. Idea popularized in{' '}
            <a
              className="text-green underline"
              href="https://x.com/irinatoxi/status/2080572572530254311"
              target="_blank"
              rel="noreferrer"
            >
              @irinatoxi
            </a>
            . Note: some viral clips were later attributed to human 3D artists —
            verify demos.
          </p>

          {(
            [
              ['world', 'World'],
              ['terrain', 'Terrain'],
              ['buildings', 'Buildings / assets'],
              ['lighting', 'Lighting'],
              ['materials', 'Materials'],
              ['camera', 'Camera path'],
              ['animation', 'Animation'],
              ['constraints', 'Hard constraints'],
              ['style', 'Style'],
              ['modelHint', 'Agent / model'],
            ] as const
          ).map(([key, label]) => (
            <label key={key} className="block text-xs text-ink-muted">
              {label}
              <textarea
                className="input mt-1 min-h-12"
                value={blend[key]}
                onChange={(e) =>
                  setBlend((s) => ({ ...s, [key]: e.target.value }))
                }
              />
            </label>
          ))}

          <label className="block text-xs text-ink-muted">
            Iteration issue (for Fix prompt)
            <textarea
              className="input mt-1 min-h-14"
              value={blendIssue}
              onChange={(e) => setBlendIssue(e.target.value)}
            />
          </label>
        </section>
      ) : null}

      {pack === 'free-asset' ? (
        <section className="card mb-3 space-y-3 p-3">
          <p className="text-[0.7rem] leading-relaxed text-ink-faint">
            Free material creature remix (Sora2 feel). Released by{' '}
            <a
              className="text-green underline"
              href={freeAssetBase.sourcePost}
              target="_blank"
              rel="noreferrer"
            >
              @luci_ole
            </a>{' '}
            with permission from original creator @__Melne_Yomi__. Credit them
            on derivatives.
          </p>

          <div className="overflow-hidden rounded-2xl border border-border bg-cream-dark/30">
            <img
              src="/luci-free-ref.jpg"
              alt="Free material white snow owl biped reference"
              className="mx-auto max-h-56 object-contain"
            />
            <p className="px-3 py-2 text-center text-[0.65rem] text-ink-faint">
              {freeAssetBase.name} · free material ref
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {freeAssetPoses.map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => setFreePose(p)}
                className={[
                  'btn btn-sm',
                  freePose.id === p.id ? 'btn-primary' : 'btn-outline',
                ].join(' ')}
              >
                {p.label}
              </button>
            ))}
          </div>

          {(
            [
              ['setting', 'Setting'],
              ['lighting', 'Lighting'],
              ['camera', 'Camera'],
              ['action', 'Action extra'],
              ['extra', 'Extra notes'],
              ['credit', 'Credit line'],
            ] as const
          ).map(([key, label]) => (
            <label key={key} className="block text-xs text-ink-muted">
              {label}
              <input
                className="input mt-1"
                value={freeF[key]}
                onChange={(e) =>
                  setFreeF((s) => ({ ...s, [key]: e.target.value }))
                }
              />
            </label>
          ))}
        </section>
      ) : null}

      {pack === 'tt-growth' ? (
        <section className="card mb-3 space-y-3 p-3">
          <p className="text-[0.7rem] leading-relaxed text-ink-faint">
            Virtual model + trending dances + volume posting. Breakout views are
            variance + trend fit — not a promise. Use with{' '}
            <strong>角色卡</strong> → <strong>角色舞15s</strong> for identity lock.
          </p>

          <div className="rounded-xl border border-green-pale bg-green-glow p-3 text-[0.7rem] leading-relaxed text-green">
            Story pattern: 3×/day for ~1 week → most clips &lt;1k → one hit can
            go multi-million. Algorithm tests buckets; trends carry distribution.
          </div>

          {(
            [
              ['modelName', 'Model name / series tag'],
              ['look', 'Locked look (Asian features etc.)'],
              ['ageNote', 'Age note (adult fictional only)'],
              ['vibe', 'Vibe'],
              ['danceNote', 'Dance (update from FYP)'],
              ['trackNote', 'Trending sound (update weekly)'],
              ['modelHint', 'Video model stack'],
            ] as const
          ).map(([key, label]) => (
            <label key={key} className="block text-xs text-ink-muted">
              {label}
              {key === 'look' || key === 'danceNote' || key === 'trackNote' ? (
                <textarea
                  className="input mt-1 min-h-14"
                  value={tt[key]}
                  onChange={(e) =>
                    setTt((s) => ({ ...s, [key]: e.target.value }))
                  }
                />
              ) : (
                <input
                  className="input mt-1"
                  value={tt[key] as string}
                  onChange={(e) =>
                    setTt((s) => ({ ...s, [key]: e.target.value }))
                  }
                />
              )}
            </label>
          ))}

          <label className="block text-xs text-ink-muted">
            Posts per day: {tt.postsPerDay}
            <input
              type="range"
              min={1}
              max={5}
              value={tt.postsPerDay}
              onChange={(e) =>
                setTt((s) => ({ ...s, postsPerDay: Number(e.target.value) }))
              }
              className="mt-1 w-full accent-green"
            />
          </label>

          <div className="flex flex-wrap gap-2">
            {[10, 15, 20].map((d) => (
              <button
                key={d}
                type="button"
                onClick={() => setTt((s) => ({ ...s, durationSec: d }))}
                className={[
                  'btn btn-sm',
                  tt.durationSec === d ? 'btn-primary' : 'btn-outline',
                ].join(' ')}
              >
                {d}s
              </button>
            ))}
          </div>
        </section>
      ) : null}

      {pack === 'editorial' ? (
        <section className="card mb-3 space-y-3 p-3">
          <p className="text-[0.7rem] leading-relaxed text-ink-faint">
            GPT luxury fashion editorial — Vogue / bridal campaign stills.
            Inspired by{' '}
            <a
              className="text-green underline"
              href="https://x.com/YUKIMASTERAI/status/2080643512933233086"
              target="_blank"
              rel="noreferrer"
            >
              @YUKIMASTERAI
            </a>
            .
          </p>

          <div className="flex flex-wrap gap-2">
            {editorialScenarios.map((s) => (
              <button
                key={s.id}
                type="button"
                onClick={() => setEditorial(s)}
                className={[
                  'btn btn-sm',
                  editorial.id === s.id ? 'btn-primary' : 'btn-outline',
                ].join(' ')}
              >
                {s.labelZh}
              </button>
            ))}
          </div>

          <div className="rounded-xl bg-cream-dark/40 p-3 text-[0.75rem] italic text-ink-muted">
            {editorial.caption}
          </div>

          <label className="flex items-center justify-between text-sm">
            Lock face from reference image
            <input
              type="checkbox"
              checked={edUseRef}
              onChange={(e) => setEdUseRef(e.target.checked)}
              className="size-4 accent-green"
            />
          </label>

          {!edUseRef ? (
            <label className="block text-xs text-ink-muted">
              Subject description
              <input
                className="input mt-1"
                value={edSubject}
                onChange={(e) => setEdSubject(e.target.value)}
              />
            </label>
          ) : (
            <p className="text-[0.7rem] text-ink-faint">
              Attach a face/reference image in GPT Image / your generator.
            </p>
          )}
        </section>
      ) : null}

      {pack === 'char-dance' ? (
        <section className="card mb-3 space-y-3 p-3">
          <p className="text-[0.7rem] leading-relaxed text-ink-faint">
            Seedance-2 · 三图锁定角色 + 15s 可爱多机位舞蹈号。Inspired by{' '}
            <a
              className="text-green underline"
              href="https://x.com/leo_xiaolei/status/2080494157752091053"
              target="_blank"
              rel="noreferrer"
            >
              @leo_xiaolei
            </a>
            . 生成时附上图1/2/3 参考。
          </p>

          <div className="rounded-xl bg-cream-dark/50 p-3 text-[0.7rem] text-ink-muted">
            <div className="mb-1 font-semibold text-ink">Timeline (15s)</div>
            <ol className="list-decimal space-y-1 pl-4">
              {charDanceTimeline.map((x) => (
                <li key={x.t}>
                  <span className="font-semibold text-green">{x.t}</span>{' '}
                  {x.cam}
                </li>
              ))}
            </ol>
          </div>

          {(
            [
              ['identityLock', 'Identity lock (3 refs)'],
              ['artStyle', 'Art style'],
              ['background', 'Background'],
              ['music', 'Music'],
              ['modelHint', 'Model'],
            ] as const
          ).map(([key, label]) => (
            <label key={key} className="block text-xs text-ink-muted">
              {label}
              <textarea
                className="input mt-1 min-h-14"
                value={charDance[key]}
                onChange={(e) =>
                  setCharDance((s) => ({ ...s, [key]: e.target.value }))
                }
              />
            </label>
          ))}
        </section>
      ) : null}

      {pack === 'short-film' ? (
        <section className="card mb-3 space-y-3 p-3">
          <p className="text-[0.7rem] leading-relaxed text-ink-faint">
            短編ほぼ完成・直したいカットが何度やっても上手くいかない — repair
            workflow. Inspired by{' '}
            <a
              className="text-green underline"
              href="https://x.com/rokurouta_1326/status/2080610192203620855"
              target="_blank"
              rel="noreferrer"
            >
              @rokurouta_1326
            </a>{' '}
            (WFAIA contest note).
          </p>

          {(
            [
              ['title', 'Title'],
              ['logline', 'Logline'],
              ['genre', 'Genre'],
              ['contest', 'Contest (e.g. WFAIA)'],
              ['stuckCut', 'Stuck cut / 直したいカット'],
              ['goalOfCut', 'What “fixed” means'],
              ['prevShot', 'Previous shot'],
              ['nextShot', 'Next shot'],
              ['constraint', 'Hard locks (face/wardrobe/grade)'],
              ['modelHint', 'Model hint'],
            ] as const
          ).map(([key, label]) => (
            <label key={key} className="block text-xs text-ink-muted">
              {label}
              {key === 'logline' ||
              key === 'stuckCut' ||
              key === 'goalOfCut' ||
              key === 'prevShot' ||
              key === 'nextShot' ||
              key === 'constraint' ? (
                <textarea
                  className="input mt-1 min-h-14"
                  value={shortFilm[key]}
                  onChange={(e) =>
                    setShortFilm((s) => ({ ...s, [key]: e.target.value }))
                  }
                />
              ) : (
                <input
                  className="input mt-1"
                  value={shortFilm[key]}
                  onChange={(e) =>
                    setShortFilm((s) => ({ ...s, [key]: e.target.value }))
                  }
                />
              )}
            </label>
          ))}

          <div className="flex flex-wrap gap-2">
            {(['16:9', '9:16', '2.39:1'] as const).map((a) => (
              <button
                key={a}
                type="button"
                onClick={() => setShortFilm((s) => ({ ...s, aspect: a }))}
                className={[
                  'btn btn-sm',
                  shortFilm.aspect === a ? 'btn-primary' : 'btn-outline',
                ].join(' ')}
              >
                {a}
              </button>
            ))}
            {[15, 30, 60].map((d) => (
              <button
                key={d}
                type="button"
                onClick={() =>
                  setShortFilm((s) => ({ ...s, durationSec: d }))
                }
                className={[
                  'btn btn-sm',
                  shortFilm.durationSec === d ? 'btn-primary' : 'btn-outline',
                ].join(' ')}
              >
                {d}s
              </button>
            ))}
          </div>
        </section>
      ) : null}

      {pack === 'mv' ? (
        <section className="card mb-3 space-y-3 p-3">
          <p className="text-[0.7rem] leading-relaxed text-ink-faint">
            AI music-video performance clips — one set piece, one beat, full
            dance energy. Inspired by{' '}
            <a
              className="text-green underline"
              href="https://x.com/Ajianzakka/status/2080512406669902264"
              target="_blank"
              rel="noreferrer"
            >
              @Ajianzakka Pink Box Fever
            </a>
            .
          </p>

          <div className="flex flex-wrap gap-2">
            {mvScenarios.map((s) => (
              <button
                key={s.id}
                type="button"
                onClick={() => setMv(s)}
                className={[
                  'btn btn-sm',
                  mv.id === s.id ? 'btn-primary' : 'btn-outline',
                ].join(' ')}
              >
                {s.labelZh}
              </button>
            ))}
          </div>

          <div className="rounded-xl bg-cream-dark/50 p-3 text-[0.75rem]">
            <div className="font-semibold text-ink">{mv.title}</div>
            <p className="mt-1 text-ink-muted">{mv.concept}</p>
            <p className="mt-1 text-ink-faint">{mv.conceptZh}</p>
            <div className="mt-2 flex flex-wrap gap-1">
              {mv.tags.map((t) => (
                <span key={t} className="chip chip-muted">
                  #{t}
                </span>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            {(['9:16', '4:5'] as const).map((f) => (
              <button
                key={f}
                type="button"
                onClick={() => setFormat(f)}
                className={[
                  'btn btn-sm',
                  format === f ? 'btn-primary' : 'btn-outline',
                ].join(' ')}
              >
                {f}
              </button>
            ))}
            {[10, 15, 20].map((d) => (
              <button
                key={d}
                type="button"
                onClick={() => setMvDuration(d)}
                className={[
                  'btn btn-sm',
                  mvDuration === d ? 'btn-primary' : 'btn-outline',
                ].join(' ')}
              >
                {d}s
              </button>
            ))}
          </div>

          <label className="block text-xs text-ink-muted">
            Performer / subject
            <textarea
              className="input mt-1 min-h-14"
              value={mvSubject}
              onChange={(e) => setMvSubject(e.target.value)}
            />
          </label>
          <label className="block text-xs text-ink-muted">
            Model hint
            <input
              className="input mt-1"
              value={mvModel}
              onChange={(e) => setMvModel(e.target.value)}
            />
          </label>
        </section>
      ) : null}

      {pack === 'ref-set' ? (
        <section className="card mb-3 space-y-3 p-3">
          <p className="text-[0.7rem] leading-relaxed text-ink-faint">
            Multi-variation identity lock — same face ratio across 3 editorial
            setups. Inspired by{' '}
            <a
              className="text-green underline"
              href="https://x.com/kingofdairyque/status/2080616541792714804"
              target="_blank"
              rel="noreferrer"
            >
              @kingofdairyque
            </a>{' '}
            (Nano Banana 2 / Pollo AI).
          </p>

          <div className="rounded-xl bg-cream-dark/50 p-3 text-[0.7rem] text-ink-muted">
            <div className="mb-1 font-semibold text-ink">3 variations</div>
            <ol className="list-decimal space-y-1.5 pl-4">
              {refVariations.map((v) => (
                <li key={v.id}>
                  <span className="font-semibold text-green">{v.label}</span>
                  <span className="block text-ink-faint">
                    {v.lighting.split(',')[0]} · {v.background}
                  </span>
                </li>
              ))}
            </ol>
          </div>

          {(
            [
              ['ageLook', 'Age / look'],
              ['skin', 'Skin'],
              ['face', 'Face (identity lock)'],
              ['body', 'Body'],
              ['height', 'Height note'],
              ['hair', 'Hair'],
              ['makeup', 'Makeup'],
              ['outfit', 'Outfit'],
              ['aesthetic', 'Aesthetic'],
              ['modelHint', 'Model hint'],
            ] as const
          ).map(([key, label]) => (
            <label key={key} className="block text-xs text-ink-muted">
              {label}
              {key === 'face' ||
              key === 'hair' ||
              key === 'outfit' ||
              key === 'aesthetic' ? (
                <textarea
                  className="input mt-1 min-h-14"
                  value={refSet[key]}
                  onChange={(e) =>
                    setRefSet((s) => ({ ...s, [key]: e.target.value }))
                  }
                />
              ) : (
                <input
                  className="input mt-1"
                  value={refSet[key]}
                  onChange={(e) =>
                    setRefSet((s) => ({ ...s, [key]: e.target.value }))
                  }
                />
              )}
            </label>
          ))}
        </section>
      ) : null}

      {pack === 'vlog' ? (
        <section className="card mb-3 space-y-3 p-3">
          <p className="text-[0.7rem] leading-relaxed text-ink-faint">
            Vertical handheld smartphone vlog pack — beat sheet + VO + SFX.
            Vlogs — grocery · hike · ocean · talent ·{' '}
            <a
              className="text-green underline"
              href="https://x.com/PadawanLATE/status/2080504145195450498"
              target="_blank"
              rel="noreferrer"
            >
              cat-ear train
            </a>
            .
          </p>

          <div className="flex flex-wrap gap-2">
            {vlogScenarios.map((s) => (
              <button
                key={s.id}
                type="button"
                onClick={() => setVlog(s)}
                className={[
                  'btn btn-sm',
                  vlog.id === s.id ? 'btn-primary' : 'btn-outline',
                ].join(' ')}
              >
                {s.label}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap gap-2">
            {(['9:16', '4:5'] as const).map((f) => (
              <button
                key={f}
                type="button"
                onClick={() => setFormat(f)}
                className={[
                  'btn btn-sm',
                  format === f ? 'btn-primary' : 'btn-outline',
                ].join(' ')}
              >
                {f}
              </button>
            ))}
            {[10, 15, 20].map((d) => (
              <button
                key={d}
                type="button"
                onClick={() => setDurationSec(d)}
                className={[
                  'btn btn-sm',
                  durationSec === d ? 'btn-primary' : 'btn-outline',
                ].join(' ')}
              >
                {d}s
              </button>
            ))}
          </div>

          <label className="block text-xs text-ink-muted">
            Subject / creator look
            <textarea
              className="input mt-1 min-h-14"
              value={vlogSubject}
              onChange={(e) => setVlogSubject(e.target.value)}
            />
          </label>

          <label className="block text-xs text-ink-muted">
            Model hint
            <input
              className="input mt-1"
              value={modelHint}
              onChange={(e) => setModelHint(e.target.value)}
            />
          </label>

          <label className="flex items-center justify-between text-sm">
            No background music
            <input
              type="checkbox"
              checked={noMusic}
              onChange={(e) => setNoMusic(e.target.checked)}
              className="size-4 accent-green"
            />
          </label>

          <div className="rounded-xl bg-cream-dark/50 p-3 text-[0.7rem] text-ink-muted">
            <div className="mb-1 font-semibold text-ink">Beat sheet</div>
            <ol className="list-decimal space-y-1 pl-4">
              {vlog.beats.map((b) => (
                <li key={b.time}>
                  <span className="font-semibold text-green">{b.time}</span>{' '}
                  {b.action}
                </li>
              ))}
            </ol>
          </div>
        </section>
      ) : null}

      {pack === 'phone-candid' ? (
        <section className="card mb-3 space-y-3 p-3">
          <p className="text-[0.7rem] leading-relaxed text-ink-faint">
            <strong>对话聊天式情景再现生图法</strong> — 真实手机随手拍质感（噪点、手抖模糊、不完美构图）。
            Candid — DeepBlue · talent ·{' '}
            <a
              className="text-green underline"
              href="https://x.com/PadawanLATE/status/2080504145195450498"
              target="_blank"
              rel="noreferrer"
            >
              夏服制服×猫耳
            </a>
            .
          </p>

          <div>
            <div className="mb-1.5 text-xs font-semibold text-ink-muted">
              Scenario 情景
            </div>
            <div className="flex flex-wrap gap-2">
              {phoneCandidScenarios.map((s) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setScenario(s)}
                  className={[
                    'btn btn-sm',
                    scenario.id === s.id ? 'btn-primary' : 'btn-outline',
                  ].join(' ')}
                >
                  {s.labelZh}
                </button>
              ))}
            </div>
          </div>

          <div>
            <div className="mb-1.5 text-xs font-semibold text-ink-muted">
              Format
            </div>
            <div className="flex gap-2">
              {(['9:16', '4:5'] as const).map((f) => (
                <button
                  key={f}
                  type="button"
                  onClick={() => setFormat(f)}
                  className={[
                    'btn btn-sm',
                    format === f ? 'btn-primary' : 'btn-outline',
                  ].join(' ')}
                >
                  {f}
                </button>
              ))}
            </div>
          </div>

          <div>
            <div className="mb-1.5 text-xs font-semibold text-ink-muted">
              Camera
            </div>
            <div className="flex flex-wrap gap-2">
              {(
                [
                  ['iphone-front', 'iPhone 前摄'],
                  ['iphone-rear', 'iPhone 后置'],
                  ['android', 'Android'],
                ] as const
              ).map(([id, label]) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => setCamera(id)}
                  className={[
                    'btn btn-sm',
                    camera === id ? 'btn-primary' : 'btn-outline',
                  ].join(' ')}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          <label className="block text-xs text-ink-muted">
            Phone grain / 手机真实感 ({Math.round(phoneGrain * 100)}%)
            <input
              type="range"
              min={0}
              max={1}
              step={0.05}
              value={phoneGrain}
              onChange={(e) => setPhoneGrain(Number(e.target.value))}
              className="mt-1 w-full accent-green"
            />
          </label>

          <label className="block text-xs text-ink-muted">
            Subject 主体
            <textarea
              className="input mt-1 min-h-16"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
            />
          </label>

          <label className="flex items-center justify-between text-sm">
            <span>左下艺术签名</span>
            <input
              type="checkbox"
              checked={includeSignature}
              onChange={(e) => setIncludeSignature(e.target.checked)}
              className="size-4 accent-green"
            />
          </label>
          {includeSignature ? (
            <label className="block text-xs text-ink-muted">
              Signature text
              <input
                className="input mt-1"
                value={signature}
                onChange={(e) => setSignature(e.target.value)}
              />
            </label>
          ) : null}

          {scenario.id === 'pov-hotel-lap' ? (
            <div className="rounded-xl border border-border bg-cream-dark/40 p-3 text-[0.7rem] leading-relaxed text-ink-muted">
              <p className="font-semibold text-ink">動画フォローアップ</p>
              <p className="mt-1 font-mono text-[0.65rem] text-ink">
                {POV_HOTEL_VIDEO}
              </p>
              <p className="mt-2 text-ink-faint">
                画像生成後に i2v へ。spicy フラグ不要（投稿者注）。実在人物の改変・公開は禁止。
              </p>
              <button
                type="button"
                className="btn btn-sm btn-ghost mt-2"
                onClick={async () => {
                  try {
                    await navigator.clipboard.writeText(POV_HOTEL_VIDEO)
                    setStatus('Video prompt copied')
                  } catch {
                    setStatus('Copy failed')
                  }
                }}
              >
                Copy video prompt
              </button>
            </div>
          ) : null}
        </section>
      ) : null}

      {pack === 'reverse' ? (
        <section className="card mb-3 space-y-3 p-3">
          <p className="text-[0.7rem] leading-relaxed text-ink-faint">
            Ingeniería inversa de cualquier imagen → prompt detallado. Writeup:{' '}
            <a
              className="text-green underline"
              href={PROMPTCARD_POST_ES}
              target="_blank"
              rel="noreferrer"
            >
              @IA_Quijote
            </a>
            . Extensión real (visión completa): PromptCard; aquí: local palette +
            plantilla estructurada.
          </p>
          <div className="flex flex-wrap gap-2 text-[0.7rem]">
            <a
              href={PROMPTCARD_CHROME}
              target="_blank"
              rel="noreferrer"
              className="chip inline-flex items-center gap-1"
            >
              Chrome extension <ExternalLink className="size-3" />
            </a>
            <a
              href={PROMPTCARD_WEB}
              target="_blank"
              rel="noreferrer"
              className="chip chip-muted inline-flex items-center gap-1"
            >
              promptcard.net <ExternalLink className="size-3" />
            </a>
          </div>
          <div className="flex flex-wrap gap-1.5 text-[0.65rem]">
            {[
              'Estilo visual',
              'Composición',
              'Iluminación',
              'Colores',
              'Materiales',
              'Ambiente',
              'Sujeto',
            ].map((d) => (
              <span key={d} className="chip chip-muted">
                {d}
              </span>
            ))}
          </div>
          <label className="flex cursor-pointer flex-col items-center gap-2 rounded-2xl border border-dashed border-border bg-cream-dark/40 px-4 py-6 text-center">
            <input
              type="file"
              accept="image/*"
              className="hidden"
              onChange={(e) => onFile(e.target.files?.[0] ?? null)}
            />
            {preview ? (
              <img
                src={preview}
                alt="Upload preview"
                className="max-h-48 rounded-xl object-contain"
              />
            ) : (
              <>
                <ImagePlus className="size-8 text-green" />
                <span className="text-sm font-semibold">
                  {analyzing ? 'Analyzing…' : 'Upload image to reverse'}
                </span>
              </>
            )}
            <span className="btn btn-sm btn-ghost mt-1">
              <Upload className="size-3.5" /> Choose file
            </span>
          </label>
          {stats ? (
            <div className="flex gap-1.5">
              {stats.palette.map((c) => (
                <div
                  key={c}
                  title={c}
                  className="h-8 flex-1 rounded-lg border border-border"
                  style={{ background: c }}
                />
              ))}
            </div>
          ) : null}
          <div className="grid gap-2">
            {(
              [
                ['subject', 'Subject'],
                ['composition', 'Composition'],
                ['style', 'Style'],
                ['lighting', 'Lighting'],
                ['mood', 'Mood'],
              ] as const
            ).map(([key, label]) => (
              <label key={key} className="block text-xs text-ink-muted">
                {label}
                <input
                  className="input mt-1"
                  value={fields[key]}
                  onChange={(e) =>
                    setFields((f) => ({ ...f, [key]: e.target.value }))
                  }
                />
              </label>
            ))}
          </div>
        </section>
      ) : null}

      {pack === 'ink-twin' ? (
        <section className="card mb-3 space-y-3 p-3">
          <p className="text-[0.7rem] leading-relaxed text-ink-faint">
            GPT Image 2 <strong>doodle-shadow</strong> —{' '}
            <a
              className="text-green underline"
              href="https://x.com/oggii_0/status/2080696019176817146"
              target="_blank"
              rel="noreferrer"
            >
              @oggii_0
            </a>{' '}
            still+chaos ·{' '}
            <a
              className="text-green underline"
              href="https://x.com/Ciri_ai/status/2080580411487600862"
              target="_blank"
              rel="noreferrer"
            >
              @Ciri_ai
            </a>{' '}
            both-play. Attach a character reference when generating.
          </p>

          <div>
            <div className="mb-1.5 text-xs font-semibold text-ink-muted">
              Mode
            </div>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setInkMode('still-chaos')}
                className={[
                  'btn btn-sm',
                  inkMode === 'still-chaos' ? 'btn-primary' : 'btn-outline',
                ].join(' ')}
              >
                Still + wild shadow
              </button>
              <button
                type="button"
                onClick={() => setInkMode('both-play')}
                className={[
                  'btn btn-sm',
                  inkMode === 'both-play' ? 'btn-primary' : 'btn-outline',
                ].join(' ')}
              >
                Both play along
              </button>
            </div>
            <p className="mt-1 text-[0.65rem] text-ink-faint">
              {inkMode === 'still-chaos'
                ? 'She stands still & confused; only the doodle goes wild (Oogie).'
                : 'Both share a pose idea — real subtle, doodle chaotic (Ciri).'}
            </p>
          </div>

          <div className="flex gap-2">
            {(['9:16', '4:5'] as const).map((f) => (
              <button
                key={f}
                type="button"
                onClick={() => setFormat(f)}
                className={[
                  'btn btn-sm',
                  format === f ? 'btn-primary' : 'btn-outline',
                ].join(' ')}
              >
                {f}
              </button>
            ))}
          </div>

          <label className="flex items-center justify-between text-sm">
            Lock to uploaded reference
            <input
              type="checkbox"
              checked={inkUseRef}
              onChange={(e) => setInkUseRef(e.target.checked)}
              className="size-4 accent-green"
            />
          </label>

          {!inkUseRef || inkMode === 'still-chaos' ? (
            <label className="block text-xs text-ink-muted">
              Outfit note (if no ref / trendy default)
              <input
                className="input mt-1"
                value={inkOutfit}
                onChange={(e) => setInkOutfit(e.target.value)}
              />
            </label>
          ) : null}

          <div className="mb-1.5 flex items-center justify-between">
            <span className="text-xs font-semibold text-ink-muted">
              Shadow pose ({pose.label})
            </span>
            <button type="button" className="btn btn-sm btn-ghost" onClick={rollPose}>
              <RefreshCw className="size-3.5" /> Roll
            </button>
          </div>
          <div className="flex max-h-36 flex-wrap gap-2 overflow-y-auto">
            {inkTwinPoses.map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => setPose(p)}
                className={[
                  'btn btn-sm',
                  pose.id === p.id ? 'btn-primary' : 'btn-outline',
                ].join(' ')}
              >
                {p.label}
              </button>
            ))}
          </div>
          <label className="block text-xs text-ink-muted">
            Wall
            <select
              className="input mt-1"
              value={wall}
              onChange={(e) => setWall(e.target.value)}
            >
              <option value="clean minimal cream wall">
                Cream studio wall
              </option>
              <option value="simple clean white indoor studio wall">
                White studio wall
              </option>
              <option value="pale gray minimal room corner wall">
                Pale gray room corner
              </option>
            </select>
          </label>
        </section>
      ) : null}

      {pack === 'character-sheet' ? (
        <section className="card mb-3 grid grid-cols-1 gap-2 p-3">
          {(
            [
              ['name', 'Name'],
              ['role', 'Role'],
              ['age', 'Age'],
              ['style', 'Style'],
              ['personality', 'Personality'],
              ['theme', 'Theme'],
            ] as const
          ).map(([key, label]) => (
            <label key={key} className="block text-xs text-ink-muted">
              {label}
              <input
                className="input mt-1"
                value={sheet[key]}
                onChange={(e) =>
                  setSheet((s) => ({ ...s, [key]: e.target.value }))
                }
              />
            </label>
          ))}
          <label className="block text-xs text-ink-muted">
            Description
            <textarea
              className="input mt-1 min-h-20"
              value={sheet.description}
              onChange={(e) =>
                setSheet((s) => ({ ...s, description: e.target.value }))
              }
            />
          </label>
        </section>
      ) : null}

      <div className="mb-2 flex flex-wrap gap-2">
        {showVlogTabs ? (
          <>
            {(
              [
                ['full', 'Full pack'],
                ['en', 'Video only'],
                ['vo', 'Voiceover'],
                ['sfx', 'SFX'],
                ['json', 'JSON'],
              ] as const
            ).map(([id, label]) => (
              <button
                key={id}
                type="button"
                onClick={() => setView(id)}
                className={[
                  'btn btn-sm',
                  view === id ? 'btn-primary' : 'btn-outline',
                ].join(' ')}
              >
                {label}
              </button>
            ))}
          </>
        ) : pack === 'char-dance' ? (
          <>
            <button
              type="button"
              onClick={() => setView('zh')}
              className={[
                'btn btn-sm',
                view === 'zh' ? 'btn-primary' : 'btn-outline',
              ].join(' ')}
            >
              中文
            </button>
            <button
              type="button"
              onClick={() => setView('en')}
              className={[
                'btn btn-sm',
                view === 'en' ? 'btn-primary' : 'btn-outline',
              ].join(' ')}
            >
              English
            </button>
            <button
              type="button"
              onClick={() => setView('vo')}
              className={[
                'btn btn-sm',
                view === 'vo' || view === 'sfx' ? 'btn-primary' : 'btn-outline',
              ].join(' ')}
            >
              Timeline
            </button>
            <button
              type="button"
              onClick={() => setView('json')}
              className={[
                'btn btn-sm',
                view === 'json' ? 'btn-primary' : 'btn-outline',
              ].join(' ')}
            >
              JSON
            </button>
          </>
        ) : pack === 'reverse' ? (
          <>
            <button
              type="button"
              onClick={() => setView('en')}
              className={[
                'btn btn-sm',
                view === 'en' ? 'btn-primary' : 'btn-outline',
              ].join(' ')}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => setView('full')}
              className={[
                'btn btn-sm',
                view === 'full' ? 'btn-primary' : 'btn-outline',
              ].join(' ')}
            >
              ES
            </button>
            <button
              type="button"
              onClick={() => setView('zh')}
              className={[
                'btn btn-sm',
                view === 'zh' ? 'btn-primary' : 'btn-outline',
              ].join(' ')}
            >
              中文
            </button>
            <button
              type="button"
              onClick={() => setView('vo')}
              className={[
                'btn btn-sm',
                view === 'vo' || view === 'sfx' ? 'btn-primary' : 'btn-outline',
              ].join(' ')}
            >
              Checklist
            </button>
            <button
              type="button"
              onClick={() => setView('json')}
              className={[
                'btn btn-sm',
                view === 'json' ? 'btn-primary' : 'btn-outline',
              ].join(' ')}
            >
              JSON
            </button>
          </>
        ) : showLangTabs ? (
          <>
            <button
              type="button"
              onClick={() => setView('zh')}
              className={['btn btn-sm', view === 'zh' ? 'btn-primary' : 'btn-outline'].join(' ')}
            >
              中文
            </button>
            <button
              type="button"
              onClick={() => setView('en')}
              className={['btn btn-sm', view === 'en' ? 'btn-primary' : 'btn-outline'].join(' ')}
            >
              English
            </button>
            <button
              type="button"
              onClick={() => setView('json')}
              className={['btn btn-sm', view === 'json' ? 'btn-primary' : 'btn-outline'].join(' ')}
            >
              JSON
            </button>
          </>
        ) : pack === 'agent-team' ? (
          <>
            <button
              type="button"
              onClick={() => setView('en')}
              className={[
                'btn btn-sm',
                view === 'en' ? 'btn-primary' : 'btn-outline',
              ].join(' ')}
            >
              Playbook
            </button>
            <button
              type="button"
              onClick={() => setView('full')}
              className={[
                'btn btn-sm',
                view === 'full' || view === 'zh' ? 'btn-primary' : 'btn-outline',
              ].join(' ')}
            >
              Provision
            </button>
            <button
              type="button"
              onClick={() => setView('vo')}
              className={[
                'btn btn-sm',
                view === 'vo' || view === 'sfx' ? 'btn-primary' : 'btn-outline',
              ].join(' ')}
            >
              Standup
            </button>
            <button
              type="button"
              onClick={() => setView('json')}
              className={[
                'btn btn-sm',
                view === 'json' ? 'btn-primary' : 'btn-outline',
              ].join(' ')}
            >
              JSON
            </button>
          </>
        ) : pack === 'fmcg-ad' ? (
          <>
            <button
              type="button"
              onClick={() => setView('en')}
              className={[
                'btn btn-sm',
                view === 'en' ? 'btn-primary' : 'btn-outline',
              ].join(' ')}
            >
              Playbook
            </button>
            <button
              type="button"
              onClick={() => setView('full')}
              className={[
                'btn btn-sm',
                view === 'full' ||
                view === 'zh' ||
                view === 'vo' ||
                view === 'sfx'
                  ? 'btn-primary'
                  : 'btn-outline',
              ].join(' ')}
            >
              Full prompt
            </button>
            <button
              type="button"
              onClick={() => setView('json')}
              className={[
                'btn btn-sm',
                view === 'json' ? 'btn-primary' : 'btn-outline',
              ].join(' ')}
            >
              JSON
            </button>
          </>
        ) : pack === 'scout-cos' ? (
          <>
            <button
              type="button"
              onClick={() => setView('en')}
              className={[
                'btn btn-sm',
                view === 'en' ? 'btn-primary' : 'btn-outline',
              ].join(' ')}
            >
              Playbook
            </button>
            <button
              type="button"
              onClick={() => setView('vo')}
              className={[
                'btn btn-sm',
                view === 'vo' || view === 'sfx' ? 'btn-primary' : 'btn-outline',
              ].join(' ')}
            >
              Still prompt
            </button>
            <button
              type="button"
              onClick={() => setView('full')}
              className={[
                'btn btn-sm',
                view === 'full' || view === 'zh' ? 'btn-primary' : 'btn-outline',
              ].join(' ')}
            >
              Video prompt
            </button>
            <button
              type="button"
              onClick={() => setView('json')}
              className={[
                'btn btn-sm',
                view === 'json' ? 'btn-primary' : 'btn-outline',
              ].join(' ')}
            >
              JSON
            </button>
          </>
        ) : pack === 'park-swing' ? (
          <>
            <button
              type="button"
              onClick={() => setView('en')}
              className={[
                'btn btn-sm',
                view === 'en' ? 'btn-primary' : 'btn-outline',
              ].join(' ')}
            >
              Playbook
            </button>
            <button
              type="button"
              onClick={() => setView('full')}
              className={[
                'btn btn-sm',
                view === 'full' || view === 'zh' ? 'btn-primary' : 'btn-outline',
              ].join(' ')}
            >
              Video prompt
            </button>
            <button
              type="button"
              onClick={() => setView('vo')}
              className={[
                'btn btn-sm',
                view === 'vo' || view === 'sfx' ? 'btn-primary' : 'btn-outline',
              ].join(' ')}
            >
              Still prompt
            </button>
            <button
              type="button"
              onClick={() => setView('json')}
              className={[
                'btn btn-sm',
                view === 'json' ? 'btn-primary' : 'btn-outline',
              ].join(' ')}
            >
              JSON
            </button>
          </>
        ) : pack === 'suno-mv' ? (
          <>
            <button
              type="button"
              onClick={() => setView('en')}
              className={[
                'btn btn-sm',
                view === 'en' ? 'btn-primary' : 'btn-outline',
              ].join(' ')}
            >
              Playbook
            </button>
            <button
              type="button"
              onClick={() => setView('full')}
              className={[
                'btn btn-sm',
                view === 'full' || view === 'zh' ? 'btn-primary' : 'btn-outline',
              ].join(' ')}
            >
              Suno prompt
            </button>
            <button
              type="button"
              onClick={() => setView('vo')}
              className={[
                'btn btn-sm',
                view === 'vo' || view === 'sfx' ? 'btn-primary' : 'btn-outline',
              ].join(' ')}
            >
              MV prompt
            </button>
            <button
              type="button"
              onClick={() => setView('json')}
              className={[
                'btn btn-sm',
                view === 'json' ? 'btn-primary' : 'btn-outline',
              ].join(' ')}
            >
              JSON
            </button>
          </>
        ) : pack === 'product-ad' ? (
          <>
            <button
              type="button"
              onClick={() => setView('en')}
              className={[
                'btn btn-sm',
                view === 'en' ? 'btn-primary' : 'btn-outline',
              ].join(' ')}
            >
              Playbook
            </button>
            <button
              type="button"
              onClick={() => setView('full')}
              className={[
                'btn btn-sm',
                view === 'full' ? 'btn-primary' : 'btn-outline',
              ].join(' ')}
            >
              Still prompt
            </button>
            <button
              type="button"
              onClick={() => setView('vo')}
              className={[
                'btn btn-sm',
                view === 'vo' ? 'btn-primary' : 'btn-outline',
              ].join(' ')}
            >
              Video prompt
            </button>
            <button
              type="button"
              onClick={() => setView('sfx')}
              className={[
                'btn btn-sm',
                view === 'sfx' || view === 'zh' ? 'btn-primary' : 'btn-outline',
              ].join(' ')}
            >
              Listing copy
            </button>
            <button
              type="button"
              onClick={() => setView('json')}
              className={[
                'btn btn-sm',
                view === 'json' ? 'btn-primary' : 'btn-outline',
              ].join(' ')}
            >
              JSON
            </button>
          </>
        ) : pack === 'vibe-3d-site' ? (
          <>
            <button
              type="button"
              onClick={() => setView('en')}
              className={[
                'btn btn-sm',
                view === 'en' ? 'btn-primary' : 'btn-outline',
              ].join(' ')}
            >
              Playbook
            </button>
            <button
              type="button"
              onClick={() => setView('full')}
              className={[
                'btn btn-sm',
                view === 'full' || view === 'zh' ? 'btn-primary' : 'btn-outline',
              ].join(' ')}
            >
              Scaffold prompt
            </button>
            <button
              type="button"
              onClick={() => setView('vo')}
              className={[
                'btn btn-sm',
                view === 'vo' || view === 'sfx' ? 'btn-primary' : 'btn-outline',
              ].join(' ')}
            >
              Avatar prompt
            </button>
            <button
              type="button"
              onClick={() => setView('json')}
              className={[
                'btn btn-sm',
                view === 'json' ? 'btn-primary' : 'btn-outline',
              ].join(' ')}
            >
              JSON
            </button>
          </>
        ) : pack === 'mood-wardrobe' ? (
          <>
            <button
              type="button"
              onClick={() => setView('en')}
              className={[
                'btn btn-sm',
                view === 'en' || view === 'zh' ? 'btn-primary' : 'btn-outline',
              ].join(' ')}
            >
              Full wardrobe
            </button>
            <button
              type="button"
              onClick={() => setView('full')}
              className={[
                'btn btn-sm',
                view === 'full' || view === 'vo' || view === 'sfx'
                  ? 'btn-primary'
                  : 'btn-outline',
              ].join(' ')}
            >
              Fix iteration
            </button>
            <button
              type="button"
              onClick={() => setView('json')}
              className={[
                'btn btn-sm',
                view === 'json' ? 'btn-primary' : 'btn-outline',
              ].join(' ')}
            >
              JSON
            </button>
          </>
        ) : pack === 'cafe-poster' ? (
          <>
            <button
              type="button"
              onClick={() => setView('en')}
              className={[
                'btn btn-sm',
                view === 'en' ? 'btn-primary' : 'btn-outline',
              ].join(' ')}
            >
              Playbook
            </button>
            <button
              type="button"
              onClick={() => setView('full')}
              className={[
                'btn btn-sm',
                view === 'full' ||
                view === 'zh' ||
                view === 'vo' ||
                view === 'sfx'
                  ? 'btn-primary'
                  : 'btn-outline',
              ].join(' ')}
            >
              Full prompt
            </button>
            <button
              type="button"
              onClick={() => setView('json')}
              className={[
                'btn btn-sm',
                view === 'json' ? 'btn-primary' : 'btn-outline',
              ].join(' ')}
            >
              JSON
            </button>
          </>
        ) : pack === 'vidu-q3' ? (
          <>
            <button
              type="button"
              onClick={() => setView('en')}
              className={[
                'btn btn-sm',
                view === 'en' ? 'btn-primary' : 'btn-outline',
              ].join(' ')}
            >
              Playbook
            </button>
            <button
              type="button"
              onClick={() => setView('full')}
              className={[
                'btn btn-sm',
                view === 'full' || view === 'zh' ? 'btn-primary' : 'btn-outline',
              ].join(' ')}
            >
              Video prompt
            </button>
            <button
              type="button"
              onClick={() => setView('vo')}
              className={[
                'btn btn-sm',
                view === 'vo' || view === 'sfx' ? 'btn-primary' : 'btn-outline',
              ].join(' ')}
            >
              Still prompt
            </button>
            <button
              type="button"
              onClick={() => setView('json')}
              className={[
                'btn btn-sm',
                view === 'json' ? 'btn-primary' : 'btn-outline',
              ].join(' ')}
            >
              JSON
            </button>
          </>
        ) : pack === 'char-daily' ? (
          <>
            <button
              type="button"
              onClick={() => setView('en')}
              className={[
                'btn btn-sm',
                view === 'en' ? 'btn-primary' : 'btn-outline',
              ].join(' ')}
            >
              Playbook
            </button>
            <button
              type="button"
              onClick={() => setView('full')}
              className={[
                'btn btn-sm',
                view === 'full' || view === 'zh' ? 'btn-primary' : 'btn-outline',
              ].join(' ')}
            >
              Video prompt
            </button>
            <button
              type="button"
              onClick={() => setView('vo')}
              className={[
                'btn btn-sm',
                view === 'vo' || view === 'sfx' ? 'btn-primary' : 'btn-outline',
              ].join(' ')}
            >
              Storyboard
            </button>
            <button
              type="button"
              onClick={() => setView('json')}
              className={[
                'btn btn-sm',
                view === 'json' ? 'btn-primary' : 'btn-outline',
              ].join(' ')}
            >
              JSON
            </button>
          </>
        ) : pack === 'biz-path' ? (
          <>
            <button
              type="button"
              onClick={() => setView('en')}
              className={[
                'btn btn-sm',
                view === 'en' ? 'btn-primary' : 'btn-outline',
              ].join(' ')}
            >
              Playbook
            </button>
            <button
              type="button"
              onClick={() => setView('full')}
              className={[
                'btn btn-sm',
                view === 'full' || view === 'vo' || view === 'sfx'
                  ? 'btn-primary'
                  : 'btn-outline',
              ].join(' ')}
            >
              Stage prompt
            </button>
            <button
              type="button"
              onClick={() => setView('json')}
              className={[
                'btn btn-sm',
                view === 'json' ? 'btn-primary' : 'btn-outline',
              ].join(' ')}
            >
              JSON
            </button>
          </>
        ) : pack === 'blender-mcp' ? (
          <>
            <button
              type="button"
              onClick={() => setView('en')}
              className={[
                'btn btn-sm',
                view === 'en' ? 'btn-primary' : 'btn-outline',
              ].join(' ')}
            >
              Scene brief
            </button>
            <button
              type="button"
              onClick={() => setView('full')}
              className={[
                'btn btn-sm',
                view === 'full' || view === 'vo' || view === 'sfx'
                  ? 'btn-primary'
                  : 'btn-outline',
              ].join(' ')}
            >
              Fix iteration
            </button>
            <button
              type="button"
              onClick={() => setView('json')}
              className={[
                'btn btn-sm',
                view === 'json' ? 'btn-primary' : 'btn-outline',
              ].join(' ')}
            >
              JSON
            </button>
          </>
        ) : pack === 'free-asset' ? (
          <>
            <button
              type="button"
              onClick={() => setView('en')}
              className={[
                'btn btn-sm',
                view === 'en' ? 'btn-primary' : 'btn-outline',
              ].join(' ')}
            >
              Prompt
            </button>
            <button
              type="button"
              onClick={() => setView('json')}
              className={[
                'btn btn-sm',
                view === 'json' ? 'btn-primary' : 'btn-outline',
              ].join(' ')}
            >
              JSON
            </button>
          </>
        ) : pack === 'tt-growth' ? (
          <>
            <button
              type="button"
              onClick={() => setView('en')}
              className={[
                'btn btn-sm',
                view === 'en' ? 'btn-primary' : 'btn-outline',
              ].join(' ')}
            >
              Playbook
            </button>
            <button
              type="button"
              onClick={() => setView('full')}
              className={[
                'btn btn-sm',
                view === 'full' || view === 'vo' || view === 'sfx'
                  ? 'btn-primary'
                  : 'btn-outline',
              ].join(' ')}
            >
              Video prompt
            </button>
            <button
              type="button"
              onClick={() => setView('json')}
              className={[
                'btn btn-sm',
                view === 'json' ? 'btn-primary' : 'btn-outline',
              ].join(' ')}
            >
              JSON
            </button>
          </>
        ) : pack === 'editorial' ? (
          <>
            <button
              type="button"
              onClick={() => setView('en')}
              className={[
                'btn btn-sm',
                view === 'en' ? 'btn-primary' : 'btn-outline',
              ].join(' ')}
            >
              Prompt
            </button>
            <button
              type="button"
              onClick={() => setView('zh')}
              className={[
                'btn btn-sm',
                view === 'zh' || view === 'vo' ? 'btn-primary' : 'btn-outline',
              ].join(' ')}
            >
              + Caption
            </button>
            <button
              type="button"
              onClick={() => setView('json')}
              className={[
                'btn btn-sm',
                view === 'json' ? 'btn-primary' : 'btn-outline',
              ].join(' ')}
            >
              JSON
            </button>
          </>
        ) : pack === 'short-film' ? (
          <>
            <button
              type="button"
              onClick={() => setView('en')}
              className={[
                'btn btn-sm',
                view === 'en' || view === 'full' ? 'btn-primary' : 'btn-outline',
              ].join(' ')}
            >
              Repair prompt
            </button>
            <button
              type="button"
              onClick={() => setView('zh')}
              className={[
                'btn btn-sm',
                view === 'zh' || view === 'vo' ? 'btn-primary' : 'btn-outline',
              ].join(' ')}
            >
              Storyboard
            </button>
            <button
              type="button"
              onClick={() => setView('json')}
              className={[
                'btn btn-sm',
                view === 'json' ? 'btn-primary' : 'btn-outline',
              ].join(' ')}
            >
              JSON
            </button>
          </>
        ) : pack === 'ink-twin' ? (
          <>
            <button
              type="button"
              onClick={() => setView('en')}
              className={[
                'btn btn-sm',
                view === 'en' || view === 'full' ? 'btn-primary' : 'btn-outline',
              ].join(' ')}
            >
              Full prose
            </button>
            <button
              type="button"
              onClick={() => setView('zh')}
              className={[
                'btn btn-sm',
                view === 'zh' || view === 'vo' ? 'btn-primary' : 'btn-outline',
              ].join(' ')}
            >
              Short
            </button>
            <button
              type="button"
              onClick={() => setView('json')}
              className={['btn btn-sm', view === 'json' ? 'btn-primary' : 'btn-outline'].join(' ')}
            >
              JSON
            </button>
          </>
        ) : (
          <>
            <button
              type="button"
              onClick={() => setView('en')}
              className={[
                'btn btn-sm',
                view !== 'json' ? 'btn-primary' : 'btn-outline',
              ].join(' ')}
            >
              Prose
            </button>
            <button
              type="button"
              onClick={() => setView('json')}
              className={['btn btn-sm', view === 'json' ? 'btn-primary' : 'btn-outline'].join(' ')}
            >
              JSON
            </button>
          </>
        )}
      </div>

      <pre className="card mb-3 max-h-72 overflow-auto whitespace-pre-wrap break-words p-3 font-mono text-[0.7rem] leading-relaxed text-ink">
        {output}
      </pre>

      <div className="grid grid-cols-2 gap-2">
        <button type="button" className="btn btn-primary" onClick={copy}>
          {copied ? <Check className="size-4" /> : <Copy className="size-4" />}
          {copied ? 'Copied' : 'Copy'}
        </button>
        <button type="button" className="btn btn-ghost" onClick={exportFile}>
          <Download className="size-4" /> Export
        </button>
      </div>
      {status ? (
        <p className="mt-2 text-center text-xs text-ink-faint">{status}</p>
      ) : null}
    </div>
  )
}
