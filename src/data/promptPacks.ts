export type PackId =
  | 'ink-twin'
  | 'character-sheet'
  | 'phone-candid'
  | 'vlog'
  | 'ref-set'
  | 'mv'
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

/** Text → editable Blender scene (MCP / agent loop) */
export interface BlenderMcpFields {
  world: string
  terrain: string
  buildings: string
  lighting: string
  materials: string
  camera: string
  animation: string
  constraints: string
  style: string
  modelHint: string
}

export const defaultBlenderMcp: BlenderMcpFields = {
  world:
    'coastal city at golden hour, lived-in and believable, not plastic sci-fi default',
  terrain:
    'rolling cliffs into sea, roads following contour, parks and waterfront path',
  buildings:
    'mixed mid-rise residential + a few glass towers, believable scale, variation in facade age',
  lighting:
    'HDRI sky + sun at low angle, warm bounce, soft shadows, volumetric haze light',
  materials:
    'PBR concrete, glass with real IOR, worn asphalt, metal railings, foliage with subsurface where needed',
  camera:
    'cinematic establishing → slow dolly along waterfront → gentle crane up; 35–50mm FOV, no clipping geometry',
  animation:
    'subtle traffic and people cycles, wind on trees, camera keyframes only where motivated',
  constraints:
    'use collections for City/Terrain/Assets/Lights/Cameras; name objects cleanly; no overlapping colliders; keep everything editable (no baked mystery meshes)',
  style: 'photoreal architectural viz, grounded, not oversaturated',
  modelHint: 'Kimi K3 (or any LLM) via Blender MCP — inspect → edit → re-render loop',
}

export function buildBlenderMcpBrief(f: BlenderMcpFields): string {
  return `BLENDER MCP SCENE BRIEF
(Text → editable .blend world — not a locked video file)

You are driving Blender through MCP / Python. Build a fully editable scene.

WORLD: ${f.world}
TERRAIN: ${f.terrain}
BUILDINGS / ASSETS: ${f.buildings}
LIGHTING: ${f.lighting}
MATERIALS: ${f.materials}
CAMERA: ${f.camera}
ANIMATION: ${f.animation}
STYLE: ${f.style}

HARD RULES:
${f.constraints}
- Prefer procedural modifiers + instances over uneditable megameshes
- Keep materials as node groups you can tweak
- After first render, INSPECT: fix camera clipping, scale errors, plastic materials, light leaks
- Edit the existing scene and re-render — do not restart from zero unless asked

Agent loop:
1) Create collections & basic blockout
2) Terrain + primary architecture
3) Materials + lighting
4) Camera + animation
5) Render preview
6) Self-critique against brief
7) Surgical edits (Python) → render again

Model: ${f.modelHint}

Taste note: “make it cinematic” is not a plan — use specific lens, time of day, and camera path above.`
}

export function buildBlenderMcpFixPrompt(
  f: BlenderMcpFields,
  issue: string,
): string {
  return `BLENDER MCP ITERATION (edit existing scene, do not rebuild)

Observed problem: ${issue || 'camera clips geometry / materials look plastic / scale is wrong'}

Keep the current objects, collections, and story of the scene.
Only change what is needed to fix the issue.

Still honor:
- World: ${f.world}
- Style: ${f.style}
- Materials goal: ${f.materials}
- Camera intent: ${f.camera}

Steps:
1) Identify offending objects/cameras/lights by name
2) Adjust transforms, clipping, lens, or material nodes
3) Re-render same camera for A/B comparison
4) Report what you changed in plain English

Model: ${f.modelHint}`
}

export function buildBlenderMcpJson(
  f: BlenderMcpFields,
  issue: string,
): Record<string, unknown> {
  return {
    method: 'text_to_editable_blender_via_mcp',
    credit:
      'workflow idea: LLM + Blender MCP (e.g. Kimi K3) — inspect/edit/re-render',
    disclaimer:
      'Viral demos may misattribute 3D shots. Always verify provenance. Editable Blender > opaque generated video.',
    fields: f,
    brief: buildBlenderMcpBrief(f),
    fix_prompt: buildBlenderMcpFixPrompt(f, issue),
    stack_notes: [
      'Blender + MCP server',
      'LLM with tool/Python access',
      'Docker/local GPU for renders optional',
      'Output stays .blend / USD / EXR — still editable',
    ],
  }
}

/**
 * Idea → side hustle → business path (inspired by Draper / @DraperChat).
 * Offline prompt kit — not the paid product; any LLM works.
 * Sequence: validation → foundations (brand + landing) → first customers.
 */
export interface BizPathFields {
  idea: string
  origin: string
  productType: string
  customerGuess: string
  founderStrengths: string
  hoursPerWeek: string
  monthlyBudget: string
  constraints: string
  modelHint: string
}

export const defaultBizPath: BizPathFields = {
  idea:
    'a tool that helps [who] do [painful job] faster without quitting their day job',
  origin:
    'I keep hitting this problem myself / friends ask me for help / I have a skill people already pay for',
  productType: 'app / digital product / physical goods / content-media (pick one)',
  customerGuess:
    'busy professionals who already pay for adjacent tools or freelancers',
  founderStrengths: 'writing, sales, video, coding, network (list real ones)',
  hoursPerWeek: '6–10 (evenings + weekends)',
  monthlyBudget: '$0–$100 until first paid signal',
  constraints:
    'keep full-time job; one-sitting modules (~1 hour); no vanity build before proof',
  modelHint: 'any strong LLM (Claude / GPT / Kimi / Grok) — research + critique mode',
}

export function buildBizPathPlaybook(f: BizPathFields): string {
  return `BIZ PATH — IDEA → SIDE HUSTLE → BUSINESS
(Guided sequence inspired by Draper / draper.chat · offline prompts for any LLM)

Goal: proof before quit-your-job risk. One person operating like ten — in short sessions.

INPUTS
- Idea seed: ${f.idea}
- Origin: ${f.origin}
- Product type: ${f.productType}
- Early customer guess: ${f.customerGuess}
- Founder strengths: ${f.founderStrengths}
- Time: ${f.hoursPerWeek}
- Budget: ${f.monthlyBudget}
- Constraints: ${f.constraints}

────────────────────────────────
01  VALIDATION (do this first)
Explore the origin of the idea. Interview yourself (or have the model interview you).
Surface hidden assumptions. Read the social internet (Reddit, X, forums, reviews).
Map existing solutions and gaps. Sketch how you could reach buyers.
If the idea is weak, say so — then pivot until something is viable.
Deliverables: assumption list, competitor map, ICP draft, go/no-go or pivot note.

02  FOUNDATIONS (only after a viable signal)
Turn the plan into a brand + landing page that announces you to the world.
Name, one-line promise, visual direction, waitlist/CTA.
Deliverables: brand brief, landing outline, waitlist copy.

03  PATH TO FIRST CUSTOMERS
Scope the minimum sellable version (not the dream product).
Live market testing → first sign-ups / paid yeses.
Evidence-based steps sized for evenings and weekends.
Deliverables: MVP scope, 30-day acquisition actions, first-10-customers math.

────────────────────────────────
OPERATING RULES
- Time is the real constraint: finish one module per sitting.
- Prefer proof over polish. No logo/site/name before one real conversation if possible.
- Design distribution before building for three months.
- Product types in scope: apps, physical goods, content/media — still need buyers.
- This kit is not financial or legal advice; verify claims yourself.

Model: ${f.modelHint}
Next: run Stage prompt for the step you are on (validation → foundations → customers).`
}

export function buildBizPathStagePrompt(
  f: BizPathFields,
  stage: 'validation' | 'foundations' | 'customers',
): string {
  const header = `BIZ PATH — STAGE: ${stage.toUpperCase()}
You are a rigorous but constructive co-founder advisor.
Keep answers actionable for someone with a day job (${f.hoursPerWeek}).
Budget: ${f.monthlyBudget}. Strengths: ${f.founderStrengths}.
Constraints: ${f.constraints}.

IDEA SEED: ${f.idea}
ORIGIN: ${f.origin}
PRODUCT TYPE: ${f.productType}
CUSTOMER GUESS: ${f.customerGuess}
`

  if (stage === 'validation') {
    return `${header}
TASK: Run a full validation interview + research plan. Be honest if the idea is weak.

1) Interview me with 12 sharp questions (origin, who hurts, willingness to pay, unfair advantage, distribution).
2) List the top 8 assumptions (label: critical / important / nice). For each: how to falsify in ≤7 days.
3) Map 5–8 existing solutions (direct + workaround). Note price, who they serve, what they miss.
4) Where these customers already hang out (search terms, communities, creators they trust).
5) Draft ICP: jobs-to-be-done, trigger events, budget owner, objections.
6) Verdict: GO / PIVOT / KILL with one paragraph of evidence standards.
7) If PIVOT: 3 sharper variants of the idea using the same strengths.

Output as markdown with clear headings. Do not invent fake survey stats — mark unknowns as UNKNOWN.
Model: ${f.modelHint}`
  }

  if (stage === 'foundations') {
    return `${header}
TASK: Only if validation said GO (or a chosen pivot). Build foundations — brand + landing.

1) Positioning: category, enemy (status quo), one-line promise, proof hook.
2) Name shortlist (8 options) with domain/social risk notes — mark placeholders if unknown.
3) Brand voice: 5 do / 5 don't; sample homepage H1 + subhead + CTA.
4) Visual direction: 3 reference brands + palette/mood words (no full design system yet).
5) Landing page outline (sections + copy bullets) optimized for waitlist or first sale.
6) Offer sketch: free diagnostic / lead magnet + paid wedge (price hypothesis).
7) Checklist of assets to ship in one weekend.

Keep it shippable in ${f.hoursPerWeek} time budget.
Model: ${f.modelHint}`
  }

  return `${header}
TASK: Path to first customers — minimum sellable product + acquisition loop.

1) Define the minimum sellable version (what is explicitly OUT of v1).
2) Live market tests you can run this week (outreach, content, waitlist ads, concierge).
3) Map zero → 10 paying (or strongly committed) customers:
   - primary + secondary channel scored on speed, cost, targeting, founder fit
   - daily actions, weekly targets
   - 10 pain-led content ideas
   - 5-message outreach sequence
   - simple call/script or DM close
   - tracking: prospects → replies → calls → conversions (conservative math)
4) 30-day calendar sized for evenings/weekends.
5) Kill criteria: what evidence means stop or pivot again.

Work backward from ten customers. No vanity metrics as success.
Model: ${f.modelHint}`
}

export function buildBizPathJson(
  f: BizPathFields,
  stage: 'validation' | 'foundations' | 'customers',
): Record<string, unknown> {
  return {
    method: 'idea_to_side_hustle_to_business_path',
    credit:
      'sequence inspired by Draper (draper.chat) / @DraperChat — offline open prompts, not the product',
    source_post: 'https://x.com/DraperChat/status/2080188625464221782',
    product: 'https://draper.chat/',
    disclaimer:
      'Not affiliated. Not a guarantee of product-market fit. Verify research; no legal/financial advice.',
    fields: f,
    stage,
    playbook: buildBizPathPlaybook(f),
    stage_prompt: buildBizPathStagePrompt(f, stage),
    sequence: [
      '01 validation — assumptions, market read, ICP, go/pivot/kill',
      '02 foundations — brand, landing, offer wedge',
      '03 first customers — min sellable + 30-day acquisition',
    ],
  }
}


/**
 * Personal multi-agent team design (humans + agents).
 * Inspired by @xhawkCEO “team of agents for every person” / multiplayer human-agent work.
 */
export interface AgentRole {
  id: string
  name: string
  title: string
  mission: string
  tools: string
  inputs: string
  outputs: string
  handoffTo: string
}

export interface AgentTeamFields {
  humanRole: string
  domain: string
  northStar: string
  constraints: string
  stack: string
  communication: string
  modelHint: string
  extra: string
}

export const defaultAgentTeam: AgentTeamFields = {
  humanRole: 'Founder / operator — final decisions, taste, relationships, risk',
  domain: 'shipping a software product + content + light ops',
  northStar: 'amplify human creativity, curiosity, and insight — agents do grind work',
  constraints:
    'no autonomous spend > $X; no public posts without human approve; no deleting prod without human; log every tool action',
  stack:
    'any multi-agent workspace (Cursor subagents, Claude teams, OpenClaw, XHawk-style multiplayer, custom MCP)',
  communication:
    'shared task board + short standups; agents message each other with structured JSON status; human is CEO not typist',
  modelHint: 'strong reasoning model for PM/plan; cheaper models for bulk; best model per task',
  extra: '',
}

export const defaultAgentRoles: AgentRole[] = [
  {
    id: 'pm',
    name: 'Monica',
    title: 'Product / Chief of Staff',
    mission: 'Break goals into tasks, prioritize, track blockers, ask human only for decisions',
    tools: 'task board, calendar, doc search',
    inputs: 'human goals, agent status updates',
    outputs: 'prioritized backlog, daily brief, decision requests',
    handoffTo: 'planner, eng, research',
  },
  {
    id: 'plan',
    name: 'Sheldon',
    title: 'Planning',
    mission: 'Turn approved goals into sequenced plans with risks and definition of done',
    tools: 'docs, diagrams, issue templates',
    inputs: 'PM brief',
    outputs: 'plan.md, task graph, acceptance criteria',
    handoffTo: 'eng, verify',
  },
  {
    id: 'research',
    name: 'Atlas',
    title: 'Research',
    mission: 'Gather sources, compare options, flag uncertainty — no fake citations',
    tools: 'web search, PDF/notes',
    inputs: 'research questions from PM/plan',
    outputs: 'sourced brief with confidence levels',
    handoffTo: 'pm, eng, docs',
  },
  {
    id: 'eng',
    name: 'Sam',
    title: 'Platform / Build',
    mission: 'Implement changes in code, write tests, open PRs, fix CI',
    tools: 'repo, terminal, CI, MCP',
    inputs: 'plan + acceptance criteria',
    outputs: 'PR links, run instructions, residual risks',
    handoffTo: 'verify, docs',
  },
  {
    id: 'verify',
    name: 'Vera',
    title: 'Verification',
    mission: 'Red-team outputs, run checks, catch regressions and policy violations',
    tools: 'tests, linters, browser checks',
    inputs: 'eng artifacts',
    outputs: 'pass/fail report, severity list',
    handoffTo: 'pm, eng',
  },
  {
    id: 'docs',
    name: 'Guru',
    title: 'Documentation',
    mission: 'Keep README, changelog, runbooks accurate after every ship',
    tools: 'markdown, repo',
    inputs: 'merged changes + verify report',
    outputs: 'updated docs, user-facing notes',
    handoffTo: 'pm',
  },
]

export function buildAgentTeamPlaybook(
  f: AgentTeamFields,
  roles: AgentRole[],
): string {
  return `PERSONAL AGENT TEAM — HUMANS + AGENTS
("The future is a team of agents for every person." — thesis from @xhawkCEO / multiplayer human-agent work.
Offline design kit — not affiliated with any vendor.)

────────────────────────────────
HUMAN (always in the loop)
${f.humanRole}
Domain: ${f.domain}
North star: ${f.northStar}
Constraints: ${f.constraints}
Comms: ${f.communication}
Stack: ${f.stack}

────────────────────────────────
ROSTER (${roles.length} agents)
${roles
  .map(
    (r, i) =>
      `${i + 1}. ${r.name} — ${r.title}
   Mission: ${r.mission}
   Tools: ${r.tools}
   In → Out: ${r.inputs} → ${r.outputs}
   Handoff: ${r.handoffTo}`,
  )
  .join('\n\n')}

────────────────────────────────
OPERATING LOOP
1) Human states outcome (not tasks)
2) PM agent decomposes + asks only high-leverage questions
3) Plan agent sequences; Research fills unknowns
4) Build agent ships in small PRs
5) Verify agent gates merge
6) Docs agent updates truth
7) Human reviews decisions, taste, external comms

────────────────────────────────
RULES THAT KEEP TEAMS SANE
- One owner agent per task (no silent double-work)
- Structured handoffs (goal, context links, DoD, deadline)
- Memory: decisions log + failed approaches
- Model routing: ${f.modelHint}
- Agents amplify creativity — they don’t replace judgment

${f.extra ? `Notes: ${f.extra}\n` : ''}`
}

export function buildAgentTeamProvisionPrompt(
  f: AgentTeamFields,
  roles: AgentRole[],
): string {
  return `You are provisioning a multi-agent team for one human operator.

HUMAN
Role: ${f.humanRole}
Domain: ${f.domain}
North star: ${f.northStar}
Hard constraints: ${f.constraints}
Communication style: ${f.communication}
Runtime stack: ${f.stack}

Create for EACH agent below:
1) System prompt (identity, tone, non-goals)
2) Tool allowlist
3) Input schema + output schema (markdown or JSON)
4) Escalation rules to human
5) Who they message when blocked

AGENTS
${roles
  .map(
    (r) =>
      `### ${r.name} (${r.title})
Mission: ${r.mission}
Tools: ${r.tools}
Inputs: ${r.inputs}
Outputs: ${r.outputs}
Handoff: ${r.handoffTo}`,
  )
  .join('\n\n')}

Also output:
- A sample “first week” mission board (10 tasks)
- A RACI-style map: Human vs each agent
- Failure modes + mitigations

Model routing preference: ${f.modelHint}
${f.extra ? `Extra: ${f.extra}` : ''}`.trim()
}

export function buildAgentTeamStandupPrompt(
  f: AgentTeamFields,
  roles: AgentRole[],
): string {
  return `Run a 10-minute multi-agent standup for this human-agent team.

Human: ${f.humanRole}
Domain: ${f.domain}
Constraints: ${f.constraints}

Agents present: ${roles.map((r) => r.name).join(', ')}

For each agent, report:
- Done since last standup
- Doing now
- Blockers (tag who can unblock)
- Risk to north star: ${f.northStar}

Then PM agent synthesizes:
1) Top 3 priorities today
2) One decision needed from human (only if required)
3) What to pause

Keep it terse. No fluff.
Stack: ${f.stack}`
}

export function buildAgentTeamJson(
  f: AgentTeamFields,
  roles: AgentRole[],
): Record<string, unknown> {
  return {
    method: 'personal_multi_agent_team_design',
    credit:
      'thesis inspired by @xhawkCEO — team of agents per person / humans+agents future of work',
    source_post: 'https://x.com/xhawkCEO/status/2074796055724781927',
    related: 'https://xhawk.ai/ (multiplayer human-agent work — not affiliated)',
    fields: f,
    roles,
    playbook: buildAgentTeamPlaybook(f, roles),
    provision_prompt: buildAgentTeamProvisionPrompt(f, roles),
    standup_prompt: buildAgentTeamStandupPrompt(f, roles),
  }
}


/**
 * Premium FMCG product campaign still (packaging hero + ingredients + bowl).
 * Structured template: brand / package / flavor / benefits / headlines.
 */
export interface FmcgAdFields {
  brandName: string
  productName: string
  productCategory: string
  packageType: string
  flavor: string
  heroIngredient: string
  supportingIngredients: string
  servingBowl: string
  productBenefits: string
  primaryHeadline: string
  secondaryLine: string
  brandColors: string
  imageRatio: string
  useProductRef: boolean
  useBackgroundRef: boolean
  modelHint: string
  extra: string
}

export const defaultFmcgAd: FmcgAdFields = {
  brandName: 'AURUM',
  productName: 'Morning Glow Granola',
  productCategory: 'breakfast cereal / granola',
  packageType: 'matte standup pouch with clear window and premium label panel',
  flavor: 'Honey Almond',
  heroIngredient: 'golden honey drizzle and whole roasted almonds',
  supportingIngredients: 'rolled oats, dried cranberries, pumpkin seeds, coconut flakes',
  servingBowl: 'ceramic breakfast bowl filled with granola and a splash of milk',
  productBenefits: 'High Fibre · No Artificial Flavours · Source of Protein',
  primaryHeadline: 'Start Bright',
  secondaryLine: 'Crafted for slow mornings',
  brandColors: 'warm honey gold, cream, soft oat beige, deep cocoa accent',
  imageRatio: '4:5',
  useProductRef: true,
  useBackgroundRef: false,
  modelHint: 'GPT Image / Flux / Midjourney — commercial product still',
  extra: '',
}

export function buildFmcgAdPrompt(f: FmcgAdFields): string {
  const benefits = f.productBenefits
    .split(/[·|,]/)
    .map((s) => s.trim())
    .filter(Boolean)
    .slice(0, 3)

  const productRef = f.useProductRef
    ? `If a product image is provided, preserve the packaging exactly, including shape, colors, branding, typography, graphics, flavor, and label details. Do not redesign or alter any supplied elements. If no reference image is provided, generate an original ${f.packageType} for ${f.productCategory}.`
    : `Generate an original ${f.packageType} for ${f.productCategory} matching brand colors and flavor cues — invent clean premium packaging consistent with ${f.brandName}.`

  const bgRef = f.useBackgroundRef
    ? `If a background reference is provided, preserve its design language while creating an original adaptive abstract background automatically color-matched to the product's brand, flavor, and ingredients. Use premium organic shapes, embossed layers, subtle gradients, and textures. Avoid real environments and unnecessary props.`
    : `Create an original adaptive abstract background automatically color-matched to brand colors (${f.brandColors}), flavor (${f.flavor}), and ingredients. Use premium organic shapes, embossed layers, subtle gradients, and textures. Avoid real environments and unnecessary props.`

  const headlines =
    f.primaryHeadline.trim() || f.secondaryLine.trim()
      ? `Display "${f.primaryHeadline || ''}" and "${f.secondaryLine || ''}" only if provided, and show up to three product benefits using minimalist premium icons: ${benefits.join(' · ') || '(none)'}.`
      : `Show up to three product benefits using minimalist premium icons: ${benefits.join(' · ') || '(none)'}. Omit large headlines if empty.`

  return `${f.brandName} • ${f.productName} • ${f.productCategory} • ${f.packageType} • ${f.flavor} • ${f.heroIngredient} • ${f.supportingIngredients} • ${f.servingBowl} • ${f.productBenefits} • ${f.primaryHeadline} • ${f.secondaryLine} • ${f.brandColors} • ${f.imageRatio}

Create a premium photorealistic FMCG advertisement for ${f.productName} by ${f.brandName} in ${f.imageRatio}. The result must resemble a high-budget commercial product campaign.

${productRef}

${bgRef}

Position the package as the hero object (~50% of the composition) with ${f.servingBowl} slightly in front. Feature ${f.heroIngredient} prominently and arrange ${f.supportingIngredients} naturally around the bowl. Scatter a small amount of product naturally in the foreground.

${headlines}

Use professional studio lighting, commercial product photography (50–70mm lens), moderate depth of field, authentic food textures, crisp highlights, natural shadows, and accurate typography.

Negative Prompt: No distorted packaging, altered branding, misspellings, duplicated ingredients, CGI look, illustrations, floating objects, excessive props, blur, watermarks, cropped products, poor lighting, incorrect perspective, or competitor branding.

Deliver an ultra-high-resolution, social-media and print-ready premium advertising campaign in ${f.imageRatio}.

Model: ${f.modelHint}
${f.extra ? `Extra: ${f.extra}` : ''}`.trim()
}

export function buildFmcgAdPlaybook(f: FmcgAdFields): string {
  return `FMCG AD CAMPAIGN — PACKAGED GOODS HERO
Fill slots → generate still → optional A/B on headline only.

Brand: ${f.brandName}
Product: ${f.productName} (${f.flavor})
Category: ${f.productCategory}
Package: ${f.packageType}
Ratio: ${f.imageRatio}
Colors: ${f.brandColors}

Composition recipe:
1) Package hero ~50% frame
2) Serving bowl slightly in front
3) Hero ingredient prominent + supporting ingredients natural
4) Light product scatter in foreground
5) Abstract brand-matched BG (no lifestyle set)
6) Max 3 benefit icons + optional headline pair

Refs: product image ${f.useProductRef ? 'ON (preserve packaging)' : 'OFF'} · BG ref ${f.useBackgroundRef ? 'ON' : 'OFF'}

Model: ${f.modelHint}`
}

export function buildFmcgAdJson(f: FmcgAdFields): Record<string, unknown> {
  return {
    method: 'fmcg_premium_package_campaign_still',
    slots: {
      brandName: f.brandName,
      productName: f.productName,
      productCategory: f.productCategory,
      packageType: f.packageType,
      flavor: f.flavor,
      heroIngredient: f.heroIngredient,
      supportingIngredients: f.supportingIngredients,
      servingBowl: f.servingBowl,
      productBenefits: f.productBenefits,
      primaryHeadline: f.primaryHeadline,
      secondaryLine: f.secondaryLine,
      brandColors: f.brandColors,
      imageRatio: f.imageRatio,
    },
    fields: f,
    playbook: buildFmcgAdPlaybook(f),
    generation_prompt: buildFmcgAdPrompt(f),
    negative:
      'distorted packaging, altered branding, misspellings, duplicated ingredients, CGI, illustrations, floating objects, excessive props, blur, watermarks, cropped products, poor lighting, incorrect perspective, competitor branding',
  }
}


/**
 * Cool-girl military scout cosplay progression (original design).
 * Workflow inspired by @KOa5p Grok Imagine scout cosplay series posts.
 * Do NOT use trademarked franchise names, logos, or character likenesses.
 */
export interface ScoutCosFields {
  characterName: string
  look: string
  ageNote: string
  uniform: string
  blades: string
  wireGear: string
  pose: string
  setting: string
  stage: 'uniform' | 'blades' | 'wires' | 'full-action'
  durationSec: number
  aspect: string
  modelHint: string
  extra: string
}

export const defaultScoutCos: ScoutCosFields = {
  characterName: 'Temari-style OC (your original cool-girl character)',
  look:
    'adult East Asian woman, sharp cool-girl presence, neat hair suitable under hood/scarf, confident eyes, consistent face lock across clips',
  ageNote: 'clearly adult fictional OC only — no real actors, no franchise characters',
  uniform:
    'original military-scout cosplay: fitted brown/olive short jacket with belt straps, white shirt, neck scarf, strap harness over torso, fitted pants, tall boots, wing-or-crest emblem that is ORIGINAL (not a real anime logo)',
  blades:
    'pair of original dual short blades in sheaths on thigh/hip mounts; metal gleam, practical scabbards, belts secured — inspired by scout cosplay props, not a branded product photo',
  wireGear:
    'waist/hip gas-cylinder-style prop canisters + cable spools + hand grips for aerial-maneuver cosplay; cables partially extended; believable prop weight and straps',
  pose:
    'hero three-quarter stance, one hand near blade grip, wind in scarf, cool serious expression',
  setting:
    'ruined stone wall / open field under dramatic sky, cinematic dust, late-day light',
  stage: 'blades',
  durationSec: 10,
  aspect: '9:16',
  modelHint: 'Grok Imagine / GPT Image stills → Seedance / Kling / Vidu short motion',
  extra: '',
}

export const scoutCosStages: {
  id: ScoutCosFields['stage']
  label: string
  labelJa: string
  focus: string
}[] = [
  {
    id: 'uniform',
    label: '01 Uniform only',
    labelJa: '① 衣装のみ',
    focus: 'Lock face + full scout cosplay outfit; no weapons yet',
  },
  {
    id: 'blades',
    label: '02 Add blades',
    labelJa: '② ブレード追加',
    focus: 'Same outfit + dual blade props correctly strapped and readable',
  },
  {
    id: 'wires',
    label: '03 Wire / ODM props',
    labelJa: '③ ワイヤー機材',
    focus: 'Add cable/canister/grip props; still grounded, not broken physics',
  },
  {
    id: 'full-action',
    label: '04 Action beat',
    labelJa: '④ アクション',
    focus: 'Short aerial-or-sprint action with locked identity and props',
  },
]

export function buildScoutCosPlaybook(f: ScoutCosFields): string {
  return `SCOUT COSPLAY SERIES — ORIGINAL COOL-GIRL OC
(Workflow inspired by @KOa5p Grok Imagine scout cosplay progression.
Use ORIGINAL designs only — do not copy Attack on Titan / official logos, names, or characters.)

────────────────────────────────
SERIES GOAL
カッコいい女子 scout cosplay: ship stages so props improve over posts.
Character: ${f.characterName}
Look: ${f.look}
${f.ageNote}

────────────────────────────────
STAGES (post in order)
① Uniform only — identity + outfit lock
② Blades — fix sheaths, hand contact, metal readability
③ Wire gear — canisters, cables, grips (hardest)
④ Action — short motion once props read clean

Current stage: ${f.stage}

────────────────────────────────
PROP NOTES
Uniform: ${f.uniform}
Blades: ${f.blades}
Wire gear: ${f.wireGear}

────────────────────────────────
TOOLS
${f.modelHint}
Stills first for each stage → ~${f.durationSec}s ${f.aspect} motion.
Iterate like MoodLock: keep face/hair; only upgrade the failing prop.

${f.extra ? `Notes: ${f.extra}\n` : ''}`
}

export function buildScoutCosStillPrompt(f: ScoutCosFields): string {
  const gear =
    f.stage === 'uniform'
      ? `WARDROBE ONLY:\n${f.uniform}\nNo weapons yet.`
      : f.stage === 'blades'
        ? `WARDROBE:\n${f.uniform}\n\nBLADES:\n${f.blades}`
        : `WARDROBE:\n${f.uniform}\n\nBLADES:\n${f.blades}\n\nWIRE / MANEUVER PROPS:\n${f.wireGear}`

  return `Ultra-detailed AI fashion/cosplay still, vertical ${f.aspect.includes('9:16') ? '9:16' : f.aspect}.

Character (original OC): ${f.characterName}
${f.look}
${f.ageNote}

${gear}

Pose: ${f.pose}
Setting: ${f.setting}
Style: cinematic cool-girl cosplay photo, realistic fabric straps and metal, Grok Imagine / photoreal hybrid polish, sharp eyes, wind in scarf.

IMPORTANT: original costume design — no trademarked anime logos, no named franchise characters, no copied official key-art.

Quality: clean hands, correct strap layering, blades not melting into hips, readable silhouette.
${f.extra ? `Extra: ${f.extra}` : ''}
Model: ${f.modelHint}`.trim()
}

export function buildScoutCosVideoPrompt(f: ScoutCosFields): string {
  const motion =
    f.stage === 'full-action'
      ? 'dynamic action: short sprint or low aerial cable swing suggestion, scarf and hair react to wind, blades secure, 2–3 motivated camera moves, end on hero still pose'
      : f.stage === 'wires'
        ? 'subtle motion: cable props sway slightly, grip adjust, confident stance hold, micro wind'
        : f.stage === 'blades'
          ? 'subtle motion: hand rests near blade grip, light turn, fabric/strap micro-move'
          : 'subtle motion: idle cool stance, scarf flutter, soft push-in'

  return `Create a ~${f.durationSec}s vertical ${f.aspect} cosplay motion clip.

OC: ${f.characterName} — ${f.look}
${f.ageNote}
Stage: ${f.stage}

Costume & props must match still refs if provided.
Uniform: ${f.uniform}
${f.stage !== 'uniform' ? `Blades: ${f.blades}` : ''}
${f.stage === 'wires' || f.stage === 'full-action' ? `Wire gear: ${f.wireGear}` : ''}

Setting: ${f.setting}
Motion: ${motion}
Camera: phone-vertical or cinematic 9:16, face readable, cool-girl energy.

Original design only — no franchise logos or character clones.
Avoid: melting metal, floating straps, extra limbs, NSFW, minors.

Model: ${f.modelHint}
${f.extra ? `Extra: ${f.extra}` : ''}`.trim()
}

export function buildScoutCosJson(f: ScoutCosFields): Record<string, unknown> {
  return {
    method: 'original_scout_cosplay_progression',
    credit:
      'series workflow inspired by @KOa5p Grok Imagine scout cosplay posts',
    source_post: 'https://x.com/KOa5p/status/2080636742328304044',
    related_post: 'https://x.com/KOa5p/status/2080621936779096324',
    ip_note:
      'Original cosplay aesthetic only. Do not generate official Attack on Titan IP, logos, or characters.',
    fields: f,
    playbook: buildScoutCosPlaybook(f),
    still_prompt: buildScoutCosStillPrompt(f),
    video_prompt: buildScoutCosVideoPrompt(f),
    stages: scoutCosStages,
  }
}


/**
 * Outdoor park swing lifestyle UGC (vertical phone video).
 * Loosely inspired by casual swing candid posts — tasteful, adult, non-explicit.
 */
export interface ParkSwingFields {
  subject: string
  bodyNote: string
  outfit: string
  setting: string
  action: string
  expression: string
  captionMode: 'playful' | 'confident' | 'soft-relatable'
  caption: string
  camera: string
  durationSec: number
  aspect: string
  modelHint: string
  extra: string
}

export const defaultParkSwing: ParkSwingFields = {
  subject:
    'young adult woman, natural proportions, warm real-skin texture, clearly adult fictional model',
  bodyNote:
    'natural everyday body — soft realistic figure, not exaggerated anatomy; comfortable seated pose on swing',
  outfit:
    'casual summer outfit (e.g. simple top + shorts or sundress) — modest enough for public park, no lingerie framing',
  setting:
    'sunny public park, metal or wooden swing set, green trees, soft bokeh, everyday daylight',
  action:
    'sitting on swing, gentle back-and-forth motion, hands on chains, feet push off ground lightly, hair moves with breeze',
  expression: 'soft smile to camera, slightly shy or playful eye contact, cute natural eyes',
  captionMode: 'confident',
  caption:
    'Park day on the little swing ☀️ feeling cute, not taking myself too seriously.',
  camera:
    'vertical phone selfie or friend-held mid shot, slight handheld, face and upper body readable, swing chains in frame',
  durationSec: 11,
  aspect: '9:16',
  modelHint: 'Seedance / Kling / Vidu / CapCut AI — phone-native UGC motion',
  extra: '',
}

export const parkSwingCaptionPresets: {
  id: ParkSwingFields['captionMode']
  label: string
  caption: string
}[] = [
  {
    id: 'confident',
    label: 'Confident cute',
    caption:
      'Park day on the little swing ☀️ feeling cute, not taking myself too seriously.',
  },
  {
    id: 'playful',
    label: 'Playful',
    caption: 'Swing set called… I answered 😌 who says adults can’t play?',
  },
  {
    id: 'soft-relatable',
    label: 'Soft relatable',
    caption:
      'Maybe I’m a little big for this tiny seat — still smiling though 💕 eyes up, good day.',
  },
]

export function buildParkSwingPlaybook(f: ParkSwingFields): string {
  return `PARK SWING — LIFESTYLE UGC SHORT
(Vertical phone energy. Tasteful public-park candid. Adult fictional model only.)

1) LOCK LOOK
${f.subject}
${f.bodyNote}
Outfit: ${f.outfit}

2) SCENE
${f.setting}
Action: ${f.action}
Expression: ${f.expression}

3) CAPTION MODE (${f.captionMode})
${f.caption}
Prefer confidence / playfulness over body-shaming. Keep comments SFW.

4) SHOOT / GENERATE
~${f.durationSec}s · ${f.aspect}
Camera: ${f.camera}
Stack: ${f.modelHint}

5) GUARDRAILS
- Public-appropriate clothing and framing
- No explicit focus, no fetish framing, no minors
- Natural body diversity OK; avoid deformed anatomy

${f.extra ? `Notes: ${f.extra}\n` : ''}`
}

export function buildParkSwingVideoPrompt(f: ParkSwingFields): string {
  return `Create a ~${f.durationSec}-second vertical ${f.aspect} lifestyle UGC clip.

Subject: ${f.subject}
Body: ${f.bodyNote}
Outfit: ${f.outfit} (public-park appropriate)

Setting: ${f.setting}
Action: ${f.action}
Expression: ${f.expression}

Camera: ${f.camera}
Natural daylight, soft phone color grade, gentle motion blur on swing arc only.
Audio: light ambient park + soft chain creak; optional soft laugh; no loud music required.

Mood: candid, warm, cute eyes and smile first — lifestyle not lingerie shoot.
Caption energy (for editor, not burned-in text unless requested): ${f.caption}

Avoid: NSFW, underage, exaggerated sexualized pose, text watermarks, extra limbs, face morph.
Model: ${f.modelHint}
${f.extra ? `Extra: ${f.extra}` : ''}`.trim()
}

export function buildParkSwingStillPrompt(f: ParkSwingFields): string {
  return `Photoreal vertical still for a park-swing UGC series.

${f.subject}, ${f.bodyNote}
Wearing: ${f.outfit}
On a park swing: ${f.setting}
Pose: seated on swing seat, hands on chains, ${f.expression}
Camera: ${f.camera}, natural daylight, shallow outdoor DOF, Instagram lifestyle still.

SFW public park. No text, no watermark.
${f.extra ? `Extra: ${f.extra}` : ''}
Model: still model of choice → feed to ${f.modelHint} for motion`.trim()
}

export function buildParkSwingJson(f: ParkSwingFields): Record<string, unknown> {
  return {
    method: 'park_swing_lifestyle_ugc',
    credit: 'candid swing UGC pattern loosely inspired by public lifestyle clips',
    source_post: 'https://x.com/rooaasiiee/status/2080562941657804895',
    note: 'Pack reframes body talk toward confidence/playfulness; SFW only.',
    fields: f,
    playbook: buildParkSwingPlaybook(f),
    still_prompt: buildParkSwingStillPrompt(f),
    video_prompt: buildParkSwingVideoPrompt(f),
  }
}


/**
 * AI artist pipeline: Suno music + character lock + short MV.
 * Inspired by @Mugi_Records (Suno + image/video gen entertainment posts).
 */
export interface SunoMvFields {
  artistName: string
  trackTitle: string
  genre: string
  mood: string
  bpmNote: string
  vocal: string
  lyricsHook: string
  sunoStyle: string
  character: string
  ageNote: string
  visualStyle: string
  setting: string
  durationSec: number
  aspect: string
  modelHint: string
  extra: string
}

export const defaultSunoMv: SunoMvFields = {
  artistName: 'your AI artist OC (not a real celebrity)',
  trackTitle: 'Untitled Hook',
  genre: 'J-pop / city pop / soft electronic hybrid',
  mood: 'catchy, emotional, slightly nostalgic, radio-friendly',
  bpmNote: 'mid-tempo ~100–120 BPM, clear chorus lift',
  vocal: 'clear lead vocal, polished mix, optional light harmony on chorus',
  lyricsHook: 'short memorable chorus line in Japanese or English (original only)',
  sunoStyle:
    'high-quality studio production, modern pop arrangement, punchy drums, warm bass, melodic synths, no copyrighted melodies',
  character:
    'one locked adult fictional performer: consistent face, hair, signature outfit/color accent across stills and clips',
  ageNote: 'clearly adult fictional AI artist only',
  visualStyle:
    'cinematic music-video polish, soft key light, shallow DOF, entertainment-industry still→motion',
  setting:
    'stage wash / neon alley / studio cyclorama — pick one world and keep it for the chorus clip',
  durationSec: 11,
  aspect: '16:9 or 9:16',
  modelHint:
    'Suno for audio · GPT Image/Niji stills · Seedance / Kling / Vidu for MV clips · CapCut edit',
  extra: '',
}

export function buildSunoMvPlaybook(f: SunoMvFields): string {
  return `AI ARTIST PIPELINE — SUNO + VISUAL MV
(Inspired by @Mugi_Records style: Suno music + image/video generation for short entertainment posts.)

────────────────────────────────
1) LOCK THE ARTIST
Name: ${f.artistName}
Look: ${f.character}
${f.ageNote}
Build 3–6 still refs before any video (front / 3⁄4 / stage light / outfit detail).

────────────────────────────────
2) MAKE THE TRACK (Suno)
Title: ${f.trackTitle}
Genre: ${f.genre}
Mood: ${f.mood}
${f.bpmNote}
Vocal: ${f.vocal}
Style tags: ${f.sunoStyle}
Hook lyric idea: ${f.lyricsHook}
Export clean WAV/MP3; mark chorus timestamps for the visual cut.

────────────────────────────────
3) STILLS → MOTION
Visual: ${f.visualStyle}
Setting: ${f.setting}
Generate hero stills that match the chorus emotion, then animate ~${f.durationSec}s (${f.aspect}).
Prefer lip-sync-friendly medium shots on chorus; wider spectacle on drops.

────────────────────────────────
4) EDIT & POST
CapCut/DaVinci: cut on kicks, add light SFX, end card with artist + track title.
Caption: track link (Suno/@artist) + short vibe line — not a wall of tags.
Rights: original lyrics/melody only; no real-artist clones.

Stack: ${f.modelHint}
${f.extra ? `Notes: ${f.extra}\n` : ''}`
}

export function buildSunoMvSongPrompt(f: SunoMvFields): string {
  return `Suno / AI music generation prompt

Title: ${f.trackTitle}
Artist concept: ${f.artistName}

Style: ${f.genre}, ${f.mood}, ${f.sunoStyle}
Tempo/feel: ${f.bpmNote}
Vocals: ${f.vocal}

Structure suggestion:
- Intro 4–8 bars
- Verse
- Pre-chorus lift
- Chorus with hook: "${f.lyricsHook}"
- Short bridge optional
- Final chorus

Lyrics direction: original words only; emotional, singable, no trademarked slogans, no hate content.
Mix: radio-ready clarity, controlled loudness, modern pop stereo image.

${f.extra ? `Extra: ${f.extra}` : ''}`.trim()
}

export function buildSunoMvVideoPrompt(f: SunoMvFields): string {
  return `Music video clip ~${f.durationSec}s, ${f.aspect}, beat-aware motion.

ARTIST (lock to refs @Image1 @Image2 if provided):
${f.artistName}
${f.character}
${f.ageNote}

TRACK VIBE: "${f.trackTitle}" — ${f.genre}, ${f.mood}, ${f.bpmNote}
Hook energy: ${f.lyricsHook}

SETTING: ${f.setting}
STYLE: ${f.visualStyle}

ACTION:
0–2s: strong open pose / camera push on beat
Middle: performance energy — head bob, gesture, hair/cloth micro-motion; optional lip movement on hook
Last 2s: hold chorus pose or light sparkle accent for end-card safe area

CAMERA: cinematic music video, motivated moves only, face readable most of the time.
AUDIO: sync cuts to the exported Suno track (edit in NLE); if native audio model, keep bed light under vocal.

Avoid: real celebrity likeness, logos, watermarks, chaotic morphing face, NSFW.
Model: ${f.modelHint}
${f.extra ? `Extra: ${f.extra}` : ''}`.trim()
}

export function buildSunoMvJson(f: SunoMvFields): Record<string, unknown> {
  return {
    method: 'suno_ai_artist_short_mv',
    credit:
      'pipeline inspired by @Mugi_Records Suno + image/video AI entertainment workflow',
    source_post: 'https://x.com/Mugi_Records/status/2080683885382500630',
    suno_profile_example: 'https://suno.com/@magitan',
    disclaimer:
      'Use original music and your own OC. Do not clone real artists’ voices or likenesses.',
    fields: f,
    playbook: buildSunoMvPlaybook(f),
    suno_prompt: buildSunoMvSongPrompt(f),
    video_prompt: buildSunoMvVideoPrompt(f),
  }
}


/**
 * Physical product ads (gift / home / reader accessories).
 * Inspired by @EverydayLivinco wooden page-holder commerce creatives.
 */
export interface ProductAdFields {
  productName: string
  productType: string
  materials: string
  heroBenefit: string
  painPoints: string
  personalization: string
  audience: string
  shopUrl: string
  priceNote: string
  modelHint: string
  durationSec: number
  aspect: string
  extra: string
}

export const defaultProductAd: ProductAdFields = {
  productName: 'Just One More Page — personalized wood book page holder',
  productType: 'hand-friendly wooden page holder / reading accessory',
  materials:
    'smooth natural wood grain, rounded edges, comfortable grip, optional custom name engraving, quality finish without splinters',
  heroBenefit:
    'keeps pages open hands-free-feeling grip; fits perfectly in hand; no more hand cramps or flipping pages mid-sentence',
  painPoints:
    'hand cramps from holding thick books open, pages snapping shut, awkward reading on sofa/bed, gift ideas for book lovers',
  personalization:
    'optional laser-engraved name or short phrase (e.g. “just one more page”); gift-ready packaging vibe',
  audience: 'book lovers, booktok readers, cozy lifestyle gifters, parents/partners shopping for readers',
  shopUrl:
    'https://everydaylivinggoods.com/products/just-one-more-page-personalized-custom-book-page-holder-1',
  priceNote: 'premium accessible gift — emphasize craft + comfort over discount spam',
  modelHint: 'GPT Image / Flux stills · Seedance / Kling / CapCut for UGC product video',
  durationSec: 15,
  aspect: '1:1 or 9:16',
  extra: '',
}

export function buildProductAdStillPrompt(f: ProductAdFields): string {
  return `Premium product photography / AI commercial still of: ${f.productName}.

Product type: ${f.productType}
Materials & finish: ${f.materials}
Personalization cues: ${f.personalization}

Hero shot: product held naturally in an adult hand OR resting on an open hardcover book on a cozy reading nook (linen, soft lamp, coffee optional but not cluttered).
Show the benefit visually: pages held open cleanly; wood grain sharp; engraving legible if present.

Lighting: warm soft daylight or golden lamp light, gentle shadows, magazine-quality product advertising.
Camera: 50–85mm, shallow DOF, ${f.aspect.includes('9:16') ? 'vertical social' : 'square 1:1 shop grid'}, ultra-realistic materials, 8K detail.

Mood: every reader’s dream — comfort, craft, quiet luxury, not loud flash sale.
Audience: ${f.audience}

Avoid: price stickers, huge SALE badges, QR codes, watermark, text overload, fake wood plastic look, extra fingers, distorted hands.

Model: ${f.modelHint}
${f.extra ? `Extra: ${f.extra}` : ''}`.trim()
}

export function buildProductAdVideoPrompt(f: ProductAdFields): string {
  return `Create a ~${f.durationSec}s ${f.aspect} product UGC / ad video for: ${f.productName}.

Hook (0–2s): reader struggling with pages closing OR cramped hand — quick cut to the wood page holder sliding into place.
Demo (2–10s): product in hand, pages stay open, thumb comfort, wood grain close-up, optional engraving reveal.
Lifestyle (10–${Math.max(12, f.durationSec - 3)}s): cozy reading on sofa/bed/window light; smile / relief micro-expression (adult fictional model only).
CTA end card energy (last 2–3s): product beauty shot + soft text space for “Shop now” (do not invent fake discounts).

Benefit to communicate: ${f.heroBenefit}
Pain solved: ${f.painPoints}
Materials: ${f.materials}

Style: authentic TikTok/Reels craft-commerce, warm color grade, gentle handheld or smooth top-down, ASMR-adjacent wood/page soft SFX if audio supported.
No hard-sell shouting, no countdown timers, no misleading medical claims.

Model stack: ${f.modelHint}
${f.extra ? `Extra: ${f.extra}` : ''}`.trim()
}

export function buildProductAdListingCopy(f: ProductAdFields): string {
  return `PRODUCT LISTING / AD COPY
${f.productName}

HOOK
This wood page holder is every reader’s dream.

PROBLEM
${f.painPoints}

SOLUTION
${f.heroBenefit}
${f.materials}

PERSONALIZATION
${f.personalization}

WHO IT’S FOR
${f.audience}

WHY BUY
- Comfortable in-hand fit for long reading sessions
- Keeps pages open so you stay in the sentence
- Gift-ready craft object, not plastic clutter
- ${f.priceNote}

CTA
Shop now${f.shopUrl ? `: ${f.shopUrl}` : ''}

SHORT CAPTIONS (pick one)
1) Every reader’s dream 📚 — pages stay open, hands stay happy.
2) No more mid-sentence flips. Just one more page.
3) Personalized wood page holder for the book lover in your life.
4) Cozy reading upgrade you’ll actually use every night.

HASHTAGS
#BookLover #BookTok #ReadingAccessories #CozyReads #GiftIdeas #PageHolder

${f.extra ? `Notes: ${f.extra}` : ''}`.trim()
}

export function buildProductAdPlaybook(f: ProductAdFields): string {
  return `PRODUCT AD SYSTEM — CRAFT COMMERCE
(Inspired by @EverydayLivinco wood page-holder viral creatives)

1) LOCK THE BENEFIT IN ONE LINE
${f.heroBenefit}

2) SHOOT / GENERATE 3 ASSETS
A) Square still for shop grid (beauty + hand-in-context)
B) Vertical UGC demo ${f.durationSec}s
C) Engraving / gift unbox still if personalized

3) COPY STACK
Hook → problem → tactile proof → soft CTA (no discount spam)

4) DISTRIBUTION
Shop PDP + IG/TikTok + Pinterest cozy board + gift season bursts

Product: ${f.productName}
Type: ${f.productType}
Audience: ${f.audience}
Shop: ${f.shopUrl || '(add URL)'}
Stack: ${f.modelHint}`
}

export function buildProductAdJson(f: ProductAdFields): Record<string, unknown> {
  return {
    method: 'craft_product_commerce_ad_pack',
    credit:
      'creative pattern inspired by @EverydayLivinco wood page holder product ads',
    source_post: 'https://x.com/EverydayLivinco/status/2077684117651816877',
    fields: f,
    playbook: buildProductAdPlaybook(f),
    still_prompt: buildProductAdStillPrompt(f),
    video_prompt: buildProductAdVideoPrompt(f),
    listing_copy: buildProductAdListingCopy(f),
  }
}


/**
 * Vibe Coding: interactive 3D mini-me portfolio / resume site.
 * Inspired by @SenZh4 — AI avatar + beginner-friendly generator platform.
 */
export interface Vibe3dSiteFields {
  name: string
  role: string
  oneLiner: string
  skills: string
  projects: string
  tone: string
  avatarSource: string
  techPrefs: string
  interactions: string
  deploy: string
  modelHint: string
  extra: string
}

export const defaultVibe3dSite: Vibe3dSiteFields = {
  name: 'Your Name',
  role: 'Full-stack / Creative technologist',
  oneLiner: 'I ship playful products with AI + 3D on the web',
  skills: 'TypeScript, React, Three.js/WebGL, design systems, AI tooling',
  projects:
    '1) Flagship product — problem → demo link\n2) Creative experiment — interaction highlight\n3) Open source / writing — one link',
  tone: 'friendly, confident, slightly playful — not corporate brochure',
  avatarSource:
    'front-facing photo or stylized portrait → AI 3D mini character (stylized chibi/semi-real OK); optional Blender cleanup; export GLB/VRM',
  techPrefs:
    'Vite + React + TypeScript + Three.js (or R3F) + Tailwind; mobile-first; lazy-load 3D',
  interactions:
    'orbit/drag avatar, click hotspots for About / Work / Contact, scroll-linked camera or section swaps, optional idle animation + wave on hover',
  deploy: 'Vercel / Cloudflare Pages / GitHub Pages; Lighthouse-aware; reduced-motion fallback',
  modelHint: 'Claude / Cursor / Codex for vibe scaffolding; image→3D via preferred pipeline (img2three-style or Meshy/Tripo/etc.)',
  extra: '',
}

export function buildVibe3dSitePlaybook(f: Vibe3dSiteFields): string {
  return `VIBE CODING — 3D MINI-ME PORTFOLIO / RESUME
(Inspired by @SenZh4: turn yourself into an interactive 3D character site + optional “beginner can generate” platform.)

────────────────────────────────
WHY THIS WORKS AS A RESUME
- Recruiters remember interaction more than PDF walls of text
- Avatar = identity lock; sections = proof (projects, skills, contact)
- Shareable link + short screen recording for social

────────────────────────────────
INPUTS
Name: ${f.name}
Role: ${f.role}
One-liner: ${f.oneLiner}
Skills: ${f.skills}
Projects:
${f.projects}
Tone: ${f.tone}
Avatar pipeline: ${f.avatarSource}
Stack prefs: ${f.techPrefs}
Interactions: ${f.interactions}
Deploy: ${f.deploy}

────────────────────────────────
PIPELINE (do in order)
1) LOCK CONTENT — write About (80–120 words), 3 project cards, contact CTA. No vibe coding until copy is true.
2) MAKE THE MINI-ME — photo/portrait → 3D character; keep silhouette readable at mobile size; export GLB (or VRM if humanoid animation needed).
3) SCAFFOLD SITE — ${f.techPrefs}
   Routes or single-page sections: Hero (avatar) · Work · Skills · Contact.
4) WIRE INTERACTION — ${f.interactions}
   Always add: keyboard focus, reduced-motion static pose, loading skeleton.
5) POLISH — lighting, ground shadow, soft env map; compress GLB; poster image for OG.
6) SHIP — ${f.deploy}
7) OPTIONAL PLATFORM MODE — wrap steps 2–5 as a wizard: upload face → pick style → generate site template (the “小白也能快速生成” product angle).

────────────────────────────────
QUALITY BAR
- 60fps idle on mid mobile or graceful degrade to 2D card
- Avatar face readable; no uncanny default without intent
- Resume content still complete if WebGL fails
- Accessibility: text not only inside the 3D scene

${f.extra ? `Notes: ${f.extra}\n` : ''}Model / agents: ${f.modelHint}
Next: use Scaffold prompt (coding agent) or Avatar prompt (image→3D).`
}

export function buildVibe3dSiteScaffoldPrompt(f: Vibe3dSiteFields): string {
  return `You are a senior creative engineer. Scaffold a production-ready interactive portfolio using vibe-friendly defaults.

GOAL
Personal site for ${f.name} (${f.role}).
Tagline: ${f.oneLiner}
Tone: ${f.tone}

STACK
${f.techPrefs}
Prefer React Three Fiber if React; plain Three.js OK if simpler.
Include TypeScript strict mode, ESLint, and a README with run/deploy steps.

CONTENT (use exactly; do not invent employers)
Skills: ${f.skills}
Projects:
${f.projects}

3D HERO
- Load /public/avatar.glb as the hero character (placeholder box if missing)
- ${f.interactions}
- Soft studio lights + subtle ground contact shadow
- Mobile: lower DPR, fewer lights; desktop: orbit controls damped

SECTIONS
1) Hero with avatar + name + one-liner + primary CTA (Contact / Work)
2) Work grid — 3 cards from projects
3) Skills chips
4) Contact — email/social placeholders + copy buttons

NON-FUNCTIONAL
- prefers-reduced-motion disables auto camera motion
- SEO title/description, Open Graph image path
- Deploy notes: ${f.deploy}

DELIVERABLES
1) File tree
2) Full source for all key files (App, 3D canvas, sections, styles)
3) How to replace avatar.glb
4) 5 follow-up polish tasks ranked by impact

Agent stack: ${f.modelHint}
${f.extra ? `Extra: ${f.extra}` : ''}`.trim()
}

export function buildVibe3dSiteAvatarPrompt(f: Vibe3dSiteFields): string {
  return `Create a single 3D-ready full-body mini character for a web portfolio hero (stylized, readable at small size).

Character represents: ${f.name}, ${f.role}.
Vibe: ${f.tone}
One-liner energy: ${f.oneLiner}

SOURCE: ${f.avatarSource}
If starting from a photo: preserve identity cues (hair, face shape, typical outfit colors) but allow charming stylization (game-ready, not horror realism).

OUTPUT GOALS
- T-pose or A-pose optional; idle-friendly proportions (slightly large head OK for “mini” look)
- Clean topology intent for web: limited materials, solid silhouette
- Friendly expression, portfolio-appropriate clothing (no logos of real brands)
- Transparent or simple studio backdrop if still; if mesh pipeline: GLB-friendly PBR

NEGATIVE: celebrity likeness, child, gore, NSFW, busy micro-detail that turns to noise in WebGL

Then: import to Blender if needed → decimate carefully → export GLB < ~5–15MB → drop into site as avatar.glb.

Pipeline hint: ${f.modelHint}`
}

export function buildVibe3dSiteJson(f: Vibe3dSiteFields): Record<string, unknown> {
  return {
    method: 'vibe_coding_3d_minime_portfolio',
    credit:
      'concept inspired by @SenZh4 vibe-coded 3D personal site + beginner generator platform',
    source_post: 'https://x.com/SenZh4/status/2080294458739036606',
    tags: ['vibecoding', '3d互动', '网页设计', 'resume'],
    related: ['img2three.js-style photo→3D', 'Three.js / R3F', 'GLB/VRM export'],
    fields: f,
    playbook: buildVibe3dSitePlaybook(f),
    scaffold_prompt: buildVibe3dSiteScaffoldPrompt(f),
    avatar_prompt: buildVibe3dSiteAvatarPrompt(f),
    delphitools_hooks: [
      'Models / VRM export for humanoid avatars',
      'Blender MCP pack for mesh cleanup',
      'Prompt Pack for still marketing shots of the site',
    ],
  }
}


/**
 * Modular wardrobe slots for ChatGPT Images (MoodLock-style).
 * Dark girly × preppy — swap Top / Bottom / Legwear / Footwear / Bag / Accessories.
 * Inspired by @MoodLock_JP category-swappable costume prompts.
 */
export interface MoodWardrobeFields {
  subject: string
  pose: string
  setting: string
  hairMakeup: string
  lighting: string
  camera: string
  styleTag: string
  top: string
  bottom: string
  legwear: string
  footwear: string
  bag: string
  accessories: string
  keepLock: string
  modelHint: string
  extra: string
}

export const defaultMoodWardrobe: MoodWardrobeFields = {
  subject:
    'beautiful young adult East Asian woman, refined editorial presence, clearly adult fictional model',
  pose:
    'standing three-quarter view toward camera, calm composed expression, natural weight on one leg, hands relaxed near bag strap or shorts pockets',
  setting:
    'clean soft studio or quiet preppy campus-adjacent exterior with neutral bokeh; keep background simple so wardrobe reads clearly',
  hairMakeup:
    'soft natural makeup, clean skin texture, hair styled to suit dark-girly preppy mood (neat with slight softness)',
  lighting:
    'soft commercial beauty light, gentle contrast, realistic fabric shadows in pleats and lace edges',
  camera:
    'full-body or 3/4 fashion portrait, 50–85mm, shallow DOF, vertical 3:4 or 4:5, sharp wardrobe detail',
  styleTag: 'ダークガーリー×プレッピー / dark girly × preppy',
  top: `One black stretch cotton-jersey short-sleeve top in a body-fitted silhouette, with a shallow V-shaped neckline stitched continuously around the full neckline edge with black scalloped lace trim, two short sleeves ending at the upper arms, one small white logo-like detail positioned on the wearer-left chest, and a waist-length torso finished with black scalloped lace attached continuously around the full hem circumference, in a pull-on construction with no closures, with the full hem left untucked and ending above the full outer waistband of the outer lower-body garment, leaving a visible strip of bare midriff below the lace hem, and with a plain symmetrical back, featuring realistic fabric texture, clean stitching, and refined edge finishing.`,
  bottom: `One sage-olive midweight polyester-twill pair of mid-rise pleated bubble shorts ending at the upper thighs, with one flat waistband, deep pleats distributed evenly around the full waist, two separate balloon-shaped leg openings with both hems folded inward to create rounded volume, two side-seam pockets, one center-front zipper fly completely closed, and one black top button fully fastened, with the waistband left flat and unfolded, featuring believable fabric weight, visible seams, and realistic drape.`,
  legwear: `One matching pair of two ivory-white fine-knit cotton-blend mid-calf socks extending continuously from both toes through the footwear to 3 cm above both shaft openings, featuring two matching ivory floral-lace cuffs stitched continuously around both full upper edges, with both cuffs aligned at equal height, both feet fully covered inside the footwear, realistic knit texture, clean stitching, and refined edge finishing.`,
  footwear: `One matching pair of two black matte faux-leather chunky platform loafers featuring rounded-square closed toes, closed heel counters, broad raised vamp straps, thick rubber platform soles, and low integrated block heels, with the outer lower-body hems covering the upper sections of both footwear uppers and side walls while leaving both toe areas and lower sole perimeters visible, completed with realistic material texture, clean stitching, and believable object contact.`,
  bag: `One compact black quilted faux-leather shoulder bag with a structured horizontal box-shaped body, continuous diamond quilting across the front and side surfaces, small silver-tone round studs centered at the quilt intersections, one full top zipper completely closed, one horizontal front zipper pocket completely closed, one plain black fabric-lined main compartment, and one slim adjustable shoulder strap attached securely to both upper side connection points, worn from one shoulder with the bag body resting at hip level, completed with realistic leather grain, clean stitching, and believable object contact.`,
  accessories: `One two-necklace silver-tone stack consisting of one short chain resting at the base of the neck and one longer chain positioned below it, carrying one puffy heart pendant centered at the upper chest, with both necklaces lying independently without crossing and both clasps fully fastened.`,
  keepLock:
    'When iterating: keep face identity, hair length/color, body proportions, and background layout intact — only change the wardrobe slots requested (MoodLock “almost there” fix style).',
  modelHint: 'ChatGPT Images 2.0 / GPT Image',
  extra: '',
}

/** Optional quick-swap bottoms (same system, different lower half) */
export const moodWardrobeBottomPresets: { id: string; label: string; text: string }[] =
  [
    {
      id: 'sage-bubble',
      label: 'Sage bubble shorts',
      text: defaultMoodWardrobe.bottom,
    },
    {
      id: 'black-pleat-mini',
      label: 'Black pleat mini (swap)',
      text: `One black midweight polyester-twill pair of mid-rise deep-pleated mini shorts ending at the upper thighs, flat waistband, closed front fly with fastened button, side pockets, crisp pleats with realistic drape, no sheer fabric.`,
    },
    {
      id: 'ivory-trouser',
      label: 'Ivory wide trousers (swap)',
      text: `One ivory midweight tailored wide-leg trouser pair, mid-rise flat waistband, pressed front creases, full ankle length gently breaking over platform loafers, clean side pockets, closed fly, refined preppy drape.`,
    },
  ]

export function buildMoodWardrobePrompt(f: MoodWardrobeFields): string {
  return `【${f.styleTag}】

Ultra-realistic fashion portrait. ${f.subject}
Pose: ${f.pose}
Hair & beauty: ${f.hairMakeup}
Setting: ${f.setting}
Lighting: ${f.lighting}
Camera: ${f.camera}

Wardrobe (modular — each block is independently swappable):

Top: ${f.top}

Bottom: ${f.bottom}

Legwear: ${f.legwear}

Footwear: ${f.footwear}

Bag: ${f.bag}

Accessory group: ${f.accessories}

Quality: realistic fabric texture, clean stitching, refined edge finishing, believable object contact, no melted lace, no floating accessories.
${f.keepLock}
${f.extra ? `Extra: ${f.extra}` : ''}
Model: ${f.modelHint}

Negative: blurry, low quality, extra fingers, distorted face, bad anatomy, watermark, text, oversaturated, duplicate limbs, wrong layering, untucked hem rules ignored, child, celebrity likeness`.trim()
}

export function buildMoodWardrobeFixPrompt(
  f: MoodWardrobeFields,
  issue: string,
): string {
  return `MOODLOCK-STYLE ITERATION (wardrobe fix only)

Observed issue: ${issue || 'lace edges messy / midriff gap wrong / bag floating / sock cuff height uneven'}

Keep locked:
- Face identity, hair, body proportions
- Background composition and lighting direction
- Any wardrobe slots NOT listed as broken

Edit only the failing garment construction using the same modular language:
Top / Bottom / Legwear / Footwear / Bag / Accessories

Current target wardrobe remains:
Top: ${f.top.slice(0, 180)}…
Bottom: ${f.bottom.slice(0, 180)}…
(full wardrobe in previous message if needed)

Rules: ${f.keepLock}
Model: ${f.modelHint}`
}

export function buildMoodWardrobeJson(
  f: MoodWardrobeFields,
  issue: string,
): Record<string, unknown> {
  return {
    method: 'modular_wardrobe_dark_girly_preppy',
    credit:
      'category-swappable wardrobe design inspired by @MoodLock_JP ChatGPT Images prompts',
    source_post: 'https://x.com/MoodLock_JP/status/2080487099283980691',
    style: f.styleTag,
    fields: f,
    generation_prompt: buildMoodWardrobePrompt(f),
    fix_prompt: buildMoodWardrobeFixPrompt(f, issue),
    slots: ['top', 'bottom', 'legwear', 'footwear', 'bag', 'accessories'],
  }
}


/**
 * GPT Image premium Asian café promotional posters (1:1 Instagram).
 * Inspired by @SimplyAnnisa Matcha / Chocolate café poster template.
 */
export interface CafePosterVariant {
  id: string
  label: string
  drinkName: string
  largeWord: string
  scriptWord: string
  colors: string
  decorations: string
  captions: string
  mood: string
}

export interface CafePosterFields {
  productName: string
  useUploadedProduct: boolean
  canvas: string
  modelHint: string
  extra: string
}

export const defaultCafePoster: CafePosterFields = {
  productName: '',
  useUploadedProduct: true,
  canvas: '1080×1080 px (1:1), Instagram-optimized',
  modelHint: 'GPT Image 2 / ChatGPT image · or Flux / Midjourney poster still',
  extra: '',
}

export const cafePosterVariants: CafePosterVariant[] = [
  {
    id: 'matcha-latte',
    label: 'Iced Matcha Latte',
    drinkName: 'Premium Iced Matcha Latte',
    largeWord: 'MATCHA',
    scriptWord: 'Latte',
    colors: 'Matcha Green, Cream, Warm White, Soft Sage',
    decorations:
      'Floating matcha powder, fresh tea leaves, bamboo whisk, ceramic bowl of matcha, ice cubes, tiny leaf doodles, soft botanical graphics',
    captions:
      'Daily Fresh · Premium Selection · Smooth & Creamy · Japanese Café Style',
    mood: 'Fresh, Clean, Minimal, Organic, Premium, Calm, Luxury Café',
  },
  {
    id: 'chocolate-shake',
    label: 'Chocolate Shake',
    drinkName: 'Premium Chocolate Shake',
    largeWord: 'CHOCOLATE',
    scriptWord: 'Shake',
    colors: 'Chocolate Brown, Mocha, Cream, Caramel, Dark Cocoa',
    decorations:
      'Floating chocolate cubes, chocolate drizzle, cocoa powder particles, whipped cream, chocolate curls, tiny sparkle doodles, elegant abstract shapes',
    captions:
      'Rich & Creamy · Crafted Daily · Premium Blend · Signature Café',
    mood: 'Rich, Luxurious, Creamy, Indulgent, Premium, Modern, Editorial',
  },
  {
    id: 'yuzu-soda',
    label: 'Yuzu Soda (extra)',
    drinkName: 'Premium Yuzu Sparkling Soda',
    largeWord: 'YUZU',
    scriptWord: 'Soda',
    colors: 'Citrus Yellow, Soft Coral, Ice Blue, Warm White',
    decorations:
      'Yuzu slices, ice, bubbles, citrus zest, light spark icons, minimal geometric rings',
    captions: 'Daily Fresh · Zesty & Bright · Café Collection · Since 2026',
    mood: 'Bright, Clean, Playful-premium, Summer café',
  },
  {
    id: 'custom',
    label: 'Custom product',
    drinkName: 'Premium café beverage (describe in product name)',
    largeWord: 'SIGNATURE',
    scriptWord: 'Blend',
    colors: 'Derive palette from the drink flavor automatically',
    decorations:
      'Flavor-inspired organic shapes, soft grain, paper texture, tiny doodles matching the drink',
    captions: 'Daily Fresh · Crafted Daily · Premium Selection · Café Collection',
    mood: 'Premium minimal Korean/Japanese café branding',
  },
]

export function buildCafePosterPrompt(
  f: CafePosterFields,
  v: CafePosterVariant,
): string {
  const product =
    f.productName.trim() ||
    (v.id === 'custom' ? '[PRODUCT NAME]' : v.drinkName)
  const productBlock = f.useUploadedProduct
    ? `using the uploaded product image if provided, otherwise generate an ultra-realistic premium version of: ${product}`
    : `generate an ultra-realistic premium version of: ${product}`

  return `GPT IMAGE — premium 1:1 modern Asian café promotional poster for "${product}" ${productBlock}.

Design the poster in a clean Korean/Japanese-inspired café branding style with bold oversized typography, premium minimalism, playful graphic accents, and an elegant editorial layout.

Canvas:
${f.canvas}

Composition:
Centered hero drink with a clean sticker-style white cutout outline and subtle drop shadow. Keep the composition balanced, spacious, and aesthetically pleasing. Avoid clutter.

Background:
Automatically generate a soft premium background inspired by the drink flavor using smooth gradients, paper textures, subtle grain, organic abstract shapes, curved lines, spark icons, tiny doodles, outlined circles, hand-drawn arrows, minimal geometric elements, and modern Asian café graphics.

Lighting:
Premium commercial studio lighting with realistic reflections, glossy cup highlights, creamy textures, soft shadows, shallow depth of field, and ultra-appetizing realism.

Style:
Luxury café advertising, Korean coffee shop branding, Japanese editorial poster, Gen Z minimal design, premium packaging aesthetic, ultra-realistic beverage photography, elegant typography composition.

Typography:
Use oversized bold typography integrated naturally into the layout.
Combine:
• Large condensed sans-serif fonts
• Elegant handwritten script
• Small editorial captions
• Curved typography where appropriate
Do not overcrowd the design.

Marketing text (elegant, not salesy) — auto-generate relevant lines such as:
Daily Fresh · Signature Blend · Crafted Daily · Smooth & Creamy · Rich Flavor · Premium Selection · Café Collection · Since 2026

Variant focus — ${v.label}:
Drink: ${v.drinkName}
Colors: ${v.colors}
Decorations: ${v.decorations}
Large word: ${v.largeWord}
Elegant script: ${v.scriptWord}
Small captions: ${v.captions}
Mood: ${v.mood}

Camera:
Close-up hero composition, 85mm commercial food photography, shallow depth of field, ultra-sharp textures, premium advertising quality, realistic reflections, 8K.

Final look:
Minimal yet bold Korean/Japanese café poster with elegant typography, clean composition, premium branding, modern editorial styling, realistic drink photography, and a luxurious Instagram-worthy aesthetic.

AVOID:
Order Now · Fast Delivery · Big discount labels · Loud promotional stickers · Price tags · QR codes · watermarks · cluttered layouts

Model: ${f.modelHint}
${f.extra ? `Extra: ${f.extra}` : ''}`.trim()
}

export function buildCafePosterPlaybook(
  f: CafePosterFields,
  v: CafePosterVariant,
): string {
  return `CAFÉ POSTER SYSTEM — GPT IMAGE 2
(Inspired by @SimplyAnnisa premium Asian café promo posters)

1) Pick drink variant → lock palette + decorations + hero type words
2) Optional: upload real product photo for identity (cup shape / logo)
3) Generate 1:1 Instagram still (1080×1080)
4) Export clean — no price tags, no “Order Now”, no QR spam
5) Series: same layout language across Matcha / Chocolate / seasonal SKUs

Active variant: ${v.label}
Product override: ${f.productName.trim() || '(use variant drink name)'}
Uploaded product: ${f.useUploadedProduct ? 'yes if provided' : 'no — pure gen'}
Canvas: ${f.canvas}

Typography recipe:
- Large condensed: ${v.largeWord}
- Script: ${v.scriptWord}
- Captions: ${v.captions}

Palette: ${v.colors}
Mood: ${v.mood}

Model: ${f.modelHint}`
}

export function buildCafePosterJson(
  f: CafePosterFields,
  v: CafePosterVariant,
): Record<string, unknown> {
  return {
    method: 'gpt_image_asian_cafe_promo_poster_1x1',
    credit: 'prompt structure inspired by @SimplyAnnisa GPT Image 2 café posters',
    source_post: 'https://x.com/SimplyAnnisa/status/2080648358914658503',
    fields: f,
    variant: v,
    playbook: buildCafePosterPlaybook(f, v),
    generation_prompt: buildCafePosterPrompt(f, v),
    avoid: [
      'Order Now',
      'Fast Delivery',
      'Big discount labels',
      'Loud promotional stickers',
      'Price tags',
      'QR codes',
    ],
  }
}


/**
 * Vidu Q3 short social / morning greeting clips.
 * Inspired by @keshiAIart “おはようっ！ Vidu Q3” style posts.
 * Still lock (Niji/MJ/etc.) → Vidu Q3 I2V with native audio.
 */
export interface ViduQ3Scenario {
  id: string
  label: string
  labelJa: string
  setting: string
  action: string
  camera: string
  audio: string
  caption: string
}

export interface ViduQ3Fields {
  subject: string
  look: string
  ageNote: string
  durationSec: number
  aspect: string
  stillStack: string
  modelHint: string
  constraints: string
  extra: string
}

export const defaultViduQ3: ViduQ3Fields = {
  subject:
    'one locked adult fictional anime-style woman (your OC), friendly morning energy',
  look:
    'consistent face and hair from reference still; soft morning light on skin; readable expression; clean fashion casual',
  ageNote: 'clearly adult fictional AI character only',
  durationSec: 10,
  aspect: '9:16',
  stillStack: 'Niji Journey / Midjourney / Flux still → upload as I2V ref',
  modelHint: 'Vidu Q3 (native audio · image-to-video preferred)',
  constraints:
    'No text, logos, watermarks, extra people, face morph, or copyrighted characters. Natural motion, no jitter, keep identity locked to ref.',
  extra: '',
}

export const viduQ3Scenarios: ViduQ3Scenario[] = [
  {
    id: 'ohayo-window',
    label: 'Morning window greet',
    labelJa: 'おはよう・窓辺',
    setting:
      'sunlit bedroom or apartment window at golden-soft morning; sheer curtains; warm interior bounce',
    action:
      'wakes gently, looks to camera, smiles, small wave or peace sign, mouth moves with a short cheerful “ohayou” / morning hello',
    camera:
      'medium close-up → slight push-in; eye-level; shallow DOF; stable, friendly social framing',
    audio:
      'native audio: soft room tone, light morning birds optional, short bright greeting VO in character, gentle upbeat bed under 20% volume',
    caption: 'おはようっ！',
  },
  {
    id: 'ohayo-cafe',
    label: 'Café morning',
    labelJa: 'おはよう・カフェ',
    setting:
      'cozy morning café table; latte steam; soft window light; bokeh street outside',
    action:
      'lifts cup, sips, eyes brighten to camera, playful nod, short greeting lip-sync',
    camera: '35–50mm feel, slow orbit or gentle pan; food/props stay sharp enough',
    audio:
      'native: cup clink SFX, quiet café murmur, short “good morning” VO, light acoustic bed',
    caption: 'おはようっ！ コーヒーでひと息☕',
  },
  {
    id: 'ohayo-street',
    label: 'Street commute wave',
    labelJa: 'おはよう・街角',
    setting:
      'quiet morning sidewalk / station plaza; soft blue hour turning warm; light traffic bokeh',
    action:
      'walks toward camera, stops, waves both hands high energy, spins once optional, holds smile',
    camera: 'tracking then settle medium full; vertical 9:16 social',
    audio:
      'native: footsteps, distant city, upbeat short jingle + spoken ohayou',
    caption: 'おはようっ！ いってきます',
  },
  {
    id: 'multi-shot-day',
    label: 'Mini multi-shot daystart',
    labelJa: 'マルチショット朝ルーティン',
    setting: 'home: bed → mirror → door in three quick beats (same identity)',
    action:
      'stretch in bed; brush hair at mirror; grab bag at door and wave goodbye',
    camera:
      'Vidu multi-shot friendly: three motivated cuts, each 2–4s, consistent look',
    audio:
      'native: stretch sigh, soft hairbrush, door latch, one continuous light music bed + end greeting',
    caption: 'おはようっ！ 今日もがんばろ',
  },
]

export function buildViduQ3Playbook(
  f: ViduQ3Fields,
  s: ViduQ3Scenario,
): string {
  return `VIDU Q3 — MORNING / SOCIAL SHORT
(Workflow inspired by @keshiAIart “おはようっ！ Vidu Q3” posts.
Use YOUR OC. Stills can be Niji/MJ/Grok image; motion + native audio on Vidu Q3.)

────────────────────────────────
1) STILL FIRST
Stack: ${f.stillStack}
Generate a clean hero still of the character before I2V.
Subject: ${f.subject}
Look: ${f.look}
${f.ageNote}

────────────────────────────────
2) VIDU Q3 CLIP
Model: ${f.modelHint}
Duration: ~${f.durationSec}s (Q3 often up to ~10–16s in one go)
Aspect: ${f.aspect}
Mode: Image-to-Video with the still as identity lock (prefer over pure T2V for face consistency)

Prompt recipe (Subject · Setting · Action · Camera · Look · Audio · Constraints):
see Video prompt tab.

────────────────────────────────
3) EPISODE — ${s.label} / ${s.labelJa}
Caption style: ${s.caption}
Setting: ${s.setting}
Action: ${s.action}
Camera: ${s.camera}
Audio (native): ${s.audio}

────────────────────────────────
4) SERIES OPS
Post as a recurring morning greeting (same face, new setting).
Reply-culture friendly: short warm caption only.
Optional dual stack: Seedance 2.0 for dance/action days; Vidu Q3 for talky/native-audio greetings.

Constraints: ${f.constraints}
${f.extra ? `Notes: ${f.extra}\n` : ''}`
}

export function buildViduQ3VideoPrompt(
  f: ViduQ3Fields,
  s: ViduQ3Scenario,
): string {
  return `Vidu Q3 image-to-video, ~${f.durationSec}s, ${f.aspect}.

Subject: ${f.subject}. ${f.look}. ${f.ageNote}. Match reference image identity exactly — no face drift.

Setting: ${s.setting}

Action: ${s.action}

Camera: ${s.camera}

Look: soft cinematic social beauty, natural skin detail or clean anime cel (match still), morning color grade, high clarity.

Audio (native, synced): ${s.audio}

Constraints: ${f.constraints}
No distorted hands, no morphing outfit mid-clip, no sudden style change.
${f.extra ? `Extra: ${f.extra}\n` : ''}
Model: ${f.modelHint}`
}

export function buildViduQ3StillPrompt(
  f: ViduQ3Fields,
  s: ViduQ3Scenario,
): string {
  return `Hero still for Vidu Q3 I2V (${f.aspect} composition safe for vertical crop if needed).

${f.subject}
${f.look}
${f.ageNote}

Pose ready for motion: face toward camera or 3/4, expression mid-smile (not frozen extreme), hands readable, room for the action: ${s.action}

Environment: ${s.setting}
Lighting: soft morning key, gentle rim, no harsh flash.
Style: match your series (Niji anime or photoreal — pick one and keep forever).

Negative: text, logo, watermark, extra limbs, child, celebrity likeness, blurry face.
Still stack: ${f.stillStack}`
}

export function buildViduQ3Json(
  f: ViduQ3Fields,
  s: ViduQ3Scenario,
): Record<string, unknown> {
  return {
    method: 'vidu_q3_morning_social_i2v',
    credit: 'workflow inspired by @keshiAIart Vidu Q3 morning greeting posts',
    source_post: 'https://x.com/keshiAIart/status/2080776412429246758',
    disclaimer:
      'Use your own OC. Not affiliated with Vidu. Native audio/duration limits depend on product tier.',
    fields: f,
    scenario: s,
    playbook: buildViduQ3Playbook(f, s),
    still_prompt: buildViduQ3StillPrompt(f, s),
    video_prompt: buildViduQ3VideoPrompt(f, s),
    prompt_recipe: [
      'Subject',
      'Setting',
      'Action',
      'Camera',
      'Look',
      'Native audio',
      'Constraints',
    ],
  }
}


/**
 * CapCut AI + Seedance character “daily life” series.
 * Workflow inspired by @luci_ole #かなえちゃんの日常 — use YOUR OC, not their IP.
 */
export interface CharDailyScenario {
  id: string
  label: string
  labelJa: string
  hook: string
  beats: string[]
  twist: string
  mood: string
  setting: string
}

export interface CharDailyFields {
  seriesName: string
  seriesTag: string
  characterName: string
  look: string
  ageNote: string
  artStyle: string
  durationSec: number
  aspect: string
  modelHint: string
  audioNote: string
  extra: string
}

export const defaultCharDaily: CharDailyFields = {
  seriesName: '○○ちゃんの日常',
  seriesTag: '#○○ちゃんの日常 #capcut生成ai #AIart',
  characterName: 'your OC (locked adult fictional character)',
  look:
    'consistent face, hair, body proportions, signature outfit silhouette across every clip — multi-ref lock @Image1 @Image2 @Image3',
  ageNote: 'clearly adult fictional AI character only',
  artStyle:
    'soft anime-illustration / CapCut AI polish hybrid, readable face, clean motion, short-form friendly',
  durationSec: 60,
  aspect: '16:9 or 9:16 (match CapCut project)',
  modelHint: 'CapCut AI · Seedance 2.0 mini (or Seedance 1.5 for alternate takes)',
  audioNote:
    'light diegetic SFX + optional soft BGM; surprise sting on twist; no stolen commercial tracks',
  extra: '',
}

export const charDailyScenarios: CharDailyScenario[] = [
  {
    id: 'wholesome-then-twist',
    label: 'Wholesome → surprise twist',
    labelJa: '微笑ましい日常→急展開',
    hook: 'Soft slice-of-life opener; viewer smiles and follows the character casually',
    beats: [
      '0–20%: establish morning/routine (coffee, commute, room, cute micro-actions)',
      '20–55%: small goal or errand; warm reactions from environment',
      '55–80%: something slightly off or too perfect — comedic timing',
      '80–100%: hard twist (spectacle / scare / absurd payoff) then freeze or reaction beat',
    ],
    twist:
      'Heartwarming setup lands a sudden genre flip (horror gag, sci-fi gag, action gag) — still the same locked character face',
    mood: 'kawaii slice-of-life → comedy shock; laughter + spectacle',
    setting: 'everyday Japan-ish interiors / street / park then unexpected location for the twist',
  },
  {
    id: 'errand-rta',
    label: 'Cute errand RTA',
    labelJa: 'おつかいRTA風',
    hook: 'Speedrun energy on a silly everyday quest',
    beats: [
      'Title card / goal announce',
      'Checkpoint 1–3 montage (shop, train, delivery)',
      'Near-miss comedy',
      'Clear goal + victory pose',
    ],
    twist: '“World record” fail or absurd item obtained instead',
    mood: 'bright, snappy cuts, game-HUD optional (tasteful)',
    setting: 'city streets, convenience store, station',
  },
  {
    id: 'quiet-room-day',
    label: 'Quiet room day',
    labelJa: 'お部屋ゆる日常',
    hook: 'ASMR-adjacent calm: tea, window light, small hobbies',
    beats: [
      'Wake / stretch',
      'Hobby beat (draw, game, cook)',
      'Window golden hour',
      'Soft goodbye to camera',
    ],
    twist: 'Optional micro-gag only — mostly cozy',
    mood: 'healing, soft, low dialogue',
    setting: 'tidy bedroom / apartment with personal props that stay consistent',
  },
  {
    id: 'dream-vs-reality',
    label: 'Dream vs reality gag',
    labelJa: '夢↔現実ギャグ',
    hook: 'Epic fantasy self-insert then smash-cut to ordinary life',
    beats: [
      'Dream: over-the-top adventure / coaster / battle',
      'Smash cut: character safely in bed or on couch',
      'Embarrassed or proud reaction',
      'Series end card + tag',
    ],
    twist: 'Clarify: fantasy was imagination; character wouldn’t actually do the scary bit',
    mood: 'spectacle then humility comedy',
    setting: 'fantasy setpiece → familiar room',
  },
]

export function buildCharDailyPlaybook(
  f: CharDailyFields,
  s: CharDailyScenario,
): string {
  return `CAPCUT × SEEDANCE — CHARACTER DAILY SERIES
(Method inspired by @luci_ole CapCut AI + Seedance 2.0 mini “○○ちゃんの日常” posts.
Use YOUR original character. Do not copy another creator’s OC, face, or trademarked designs.)

────────────────────────────────
1) LOCK ONE CHARACTER (series bible)
Name: ${f.characterName}
Series: ${f.seriesName}
Look lock: ${f.look}
${f.ageNote}
Art: ${f.artStyle}
Build 3–9 still refs first (front / 3⁄4 / smile / full body / signature props).
Never redesign hair identity, face, or body scale mid-series.

────────────────────────────────
2) TOOL CHAIN
Stack: ${f.modelHint}
Typical flow:
  a) Generate / lock key stills (your preferred image model)
  b) CapCut AI video with Seedance 2.0 mini — image-to-video or multi-ref
  c) Optional second pass on Seedance 1.5 for alternate takes
  d) CapCut edit: pacing, titles, SFX, end card, hashtags
  e) Export clean (strip watermarks if your workflow allows)

Duration target: ~${f.durationSec}s · Aspect: ${f.aspect}
Audio: ${f.audioNote}

────────────────────────────────
3) EPISODE SHAPE — ${s.label} / ${s.labelJa}
Hook: ${s.hook}
Mood: ${s.mood}
Setting: ${s.setting}
Twist: ${s.twist}

Beats:
${s.beats.map((b, i) => `  ${i + 1}. ${b}`).join('\n')}

────────────────────────────────
4) SERIES OPS
Hashtags / caption tags: ${f.seriesTag}
Post as a recognizable series — same end card, same character, varying scenarios.
Save surprise for the last 20% when using twist templates.
Credit CapCut / model stack in caption if you want transparency (creator style).

${f.extra ? `Notes: ${f.extra}\n` : ''}Model: ${f.modelHint}`
}

export function buildCharDailyVideoPrompt(
  f: CharDailyFields,
  s: CharDailyScenario,
): string {
  return `Create a ~${f.durationSec}-second ${f.aspect} short film of ONE locked fictional AI character for a daily-life series.

SERIES: ${f.seriesName}
CHARACTER (must match refs @Image1 @Image2 @Image3 if provided):
${f.characterName}
${f.look}
${f.ageNote}
Style: ${f.artStyle}

EPISODE TEMPLATE: ${s.label} (${s.labelJa})
Setting: ${s.setting}
Mood: ${s.mood}
Hook: ${s.hook}
Story beats:
${s.beats.map((b) => `- ${b}`).join('\n')}
Payoff / twist: ${s.twist}

CAMERA & MOTION:
Readable face most of the time; smooth CapCut/Seedance motion; avoid identity morph.
Natural everyday blocking until the twist needs spectacle.
Soft lighting for slice-of-life; punchier contrast only on the gag beat.

AUDIO GUIDANCE:
${f.audioNote}

QUALITY:
No logos/watermarks if possible; no real-person likeness; no copyrighted characters.
Fictional OC only. Keep costume/props consistent with the series bible.

${f.extra ? `Extra: ${f.extra}\n` : ''}Model stack: ${f.modelHint}`
}

export function buildCharDailyStoryboard(
  f: CharDailyFields,
  s: CharDailyScenario,
): string {
  const n = s.beats.length
  const slice = Math.max(1, Math.round(f.durationSec / n))
  return `STORYBOARD — ${f.seriesName} / ${s.labelJa}
Character: ${f.characterName} · ~${f.durationSec}s · ${f.aspect}

${s.beats
  .map((b, i) => {
    const t0 = i * slice
    const t1 = i === n - 1 ? f.durationSec : (i + 1) * slice
    return `[${t0}–${t1}s] ${b}`
  })
  .join('\n')}

FINAL BEAT: ${s.twist}
END CARD: ${f.seriesTag}
SFX/BGM: ${f.audioNote}
Stack: ${f.modelHint}`
}

export function buildCharDailyJson(
  f: CharDailyFields,
  s: CharDailyScenario,
): Record<string, unknown> {
  return {
    method: 'capcut_seedance_character_daily_series',
    credit:
      'workflow inspired by @luci_ole CapCut AI + Seedance 2.0 mini daily series posts',
    source_post: 'https://x.com/luci_ole/status/2080492573580484770',
    disclaimer:
      'Template for YOUR original character only. Do not copy another creator’s OC or trademarked designs.',
    fields: f,
    scenario: s,
    playbook: buildCharDailyPlaybook(f, s),
    video_prompt: buildCharDailyVideoPrompt(f, s),
    storyboard: buildCharDailyStoryboard(f, s),
  }
}


/** Free material creature (Sora2 remix style) — attribute original creators */
export interface FreeAssetFields {
  pose: string
  action: string
  setting: string
  lighting: string
  camera: string
  extra: string
  credit: string
}

export const freeAssetBase = {
  id: 'snow-owl-biped',
  name: 'White bipedal snow owl creature',
  licenseNote:
    'Released as free material by @luci_ole with permission from original creator @__Melne_Yomi__. Sora2 remix feel. Credit creators when sharing derivatives.',
  sourcePost: 'https://x.com/luci_ole/status/2071579252261257283',
  identity:
    'full-body anthropomorphic white snowy-owl biped: fluffy pure-white plumage over entire body, round owl head, large glossy black eyes, small dark hooked beak, black wing patches on upper arms, humanoid arms with long dark grey multi-jointed talon fingers, bird legs ending in dark sharp talons, standing upright on two legs, soft dense fur-feather texture, photoreal creature design',
}

export const freeAssetPoses = [
  {
    id: 'turnaround',
    label: 'Studio turnaround',
    pose: 'standing straight facing camera, arms slightly away from body, neutral stance, full figure head to toe',
  },
  {
    id: 'wave',
    label: 'Cute wave',
    pose: 'one talon hand raised in a small wave, head tilted, soft curious expression',
  },
  {
    id: 'run',
    label: 'Comic run',
    pose: 'mid-run pose with arms out for balance, feathers ruffled by motion',
  },
  {
    id: 'sit',
    label: 'Perch sit',
    pose: 'sitting with bird legs tucked, wings/arms folded, looking at camera',
  },
  {
    id: 'hero',
    label: 'Low-angle hero',
    pose: 'standing tall, slight low angle, wind in plumage, proud still pose',
  },
]

export function buildFreeAssetProse(
  poseLabel: string,
  poseDesc: string,
  f: FreeAssetFields,
): string {
  return `Create a photorealistic creature image (Sora2 remix aesthetic).

IDENTITY LOCK (free material character):
${freeAssetBase.identity}

POSE (${poseLabel}): ${poseDesc}
${f.pose ? `Additional pose notes: ${f.pose}` : ''}
${f.action ? `Action: ${f.action}` : ''}

SETTING: ${f.setting || 'seamless pure white studio cyclorama, soft infinite background'}

LIGHTING: ${f.lighting || 'soft high-key studio light, gentle contact shadow under feet, clean product-hero lighting'}

CAMERA: ${f.camera || 'full-body framing, eye-level or slight low angle, 85mm look, shallow but full-body sharpness, 3:4 or 2:3 vertical'}

QUALITY: ultra-detailed fur and feather microtexture, realistic materials, no plastic CGI sheen, no text, no watermark, no logo.
${f.extra}

CREDIT / LICENSE: ${f.credit || freeAssetBase.licenseNote}
Source: ${freeAssetBase.sourcePost}`
}

export function buildFreeAssetJson(
  poseId: string,
  poseLabel: string,
  poseDesc: string,
  f: FreeAssetFields,
): Record<string, unknown> {
  return {
    method: 'free_material_creature_remix',
    asset: freeAssetBase,
    pose: { id: poseId, label: poseLabel, description: poseDesc },
    fields: f,
    generation_prompt: buildFreeAssetProse(poseLabel, poseDesc, f),
  }
}

export const defaultFreeAssetFields: FreeAssetFields = {
  pose: '',
  action: '',
  setting: 'seamless pure white studio cyclorama',
  lighting: 'soft high-key studio, gentle floor contact shadow',
  camera: 'full-body, 3:4 vertical, photoreal creature sheet',
  extra: '',
  credit: freeAssetBase.licenseNote,
}


/** TikTok virtual-model growth blueprint (trend dance + locked face) */
export interface TtGrowthFields {
  modelName: string
  look: string
  ageNote: string
  vibe: string
  danceNote: string
  trackNote: string
  postsPerDay: number
  durationSec: number
  aspect: '9:16'
  modelHint: string
}

export const defaultTtGrowth: TtGrowthFields = {
  modelName: 'Virtual model (your OC)',
  look:
    'young adult East Asian woman, consistent face identity across every clip, clean photoreal or soft-beauty AI look, recognizable silhouette and hair',
  ageNote: 'clearly adult 20s (fictional AI character only)',
  vibe: 'cute, high-energy, camera-aware, trend-native',
  danceNote:
    'current TikTok trending dance / easy viral choreography — update weekly from For You page',
  trackNote:
    'use the exact trending sound currently hot on TikTok (replace with latest chart sound each week)',
  postsPerDay: 3,
  durationSec: 15,
  aspect: '9:16',
  modelHint: 'Seedance-2 / Kling / CapCut AI — multi-ref character lock',
}

export function buildTtGrowthPlaybook(f: TtGrowthFields): string {
  return `TIKTOK VIRTUAL MODEL BLUEPRINT
(Not a guarantee of 1M views — a repeatable process the algorithm can amplify)

────────────────────────────────
1) LOCK ONE CHARACTER
Name: ${f.modelName}
Look: ${f.look}
${f.ageNote}
Build 3–9 reference stills first (front / 3-4 / smile / full body / outfit variants).
Never change face, hair identity, or body proportions between clips.

────────────────────────────────
2) RIDE TRENDS, DON'T FIGHT THEM
Dance: ${f.danceNote}
Sound: ${f.trackNote}
Refresh the dance + audio every few days from For You / Creative Center.
Your model is the constant; the trend is the variable.

────────────────────────────────
3) VOLUME BEFORE VERDICT
Posting cadence: ${f.postsPerDay} clips/day for at least 5–7 days before judging.
Most clips will underperform (hundreds–low thousands). One breakout can re-rank the account.
Don't quit on average views — quit only if identity lock or trend selection is broken.

────────────────────────────────
4) CLIP SPECS
Duration: ~${f.durationSec}s · Aspect: ${f.aspect}
Hook in first 1s (face + motion on-screen immediately).
Strong eye contact to lens when possible.
Loop-friendly end pose / freeze on beat.
No watermark clutter; captions optional and short.

────────────────────────────────
5) WHAT THE ALGORITHM ACTUALLY REWARDS
- Completion rate & rewatches on short loops
- Sound/trend co-watch with the current For You cluster
- Consistent posting that keeps the account in test buckets
- A breakout can unlock distribution for the next posts

────────────────────────────────
6) REALISTIC EXPECTATIONS
A UK 22yo story: ~1 week of 3×/day → most clips <1k → one clip → 8M / +5k follows.
That's variance + trend fit, not a formula you can force.
Your job: consistent model + fresh trends + enough volume for luck to land.

Model stack: ${f.modelHint}
Vibe: ${f.vibe}`
}

export function buildTtGrowthVideoPrompt(f: TtGrowthFields): string {
  return `Generate a ${f.durationSec}-second vertical ${f.aspect} TikTok dance clip of ONE locked fictional AI virtual model.

CHARACTER (must match references @Image1 @Image2 @Image3 if provided):
${f.look}
${f.ageNote}
Name/tag for series consistency: ${f.modelName}
No face drift, no redesign across angles.

PERFORMANCE:
${f.danceNote}
Vibe: ${f.vibe}
Strong camera awareness; face readable most of the time; full or 3/4 body preferred for dance clarity.

AUDIO:
${f.trackNote}
Choreography and cuts sync to the beat.

CAMERA:
Phone-native vertical framing, snappy multi-angle optional (front / slight side / push-in), smooth not chaotic.
Hook in first second. Loop-friendly ending.

QUALITY:
Ultra clean social video, natural motion, no logos/watermarks, no extra people unless dance requires a duo trend.
Fictional AI character only.

Model: ${f.modelHint}`
}

export function buildTtGrowthJson(f: TtGrowthFields): Record<string, unknown> {
  return {
    method: 'tiktok_virtual_model_trend_dance',
    disclaimer:
      'Views are not guaranteed. This is a volume + identity-lock + trend process.',
    fields: f,
    playbook: buildTtGrowthPlaybook(f),
    video_prompt: buildTtGrowthVideoPrompt(f),
    weekly_ops: [
      'Update trending sound from FYP',
      'Update dance from Creative Center / FYP',
      'Keep same face refs',
      `Post ${f.postsPerDay}×/day`,
      'Review which sounds got saves/shares',
      'Double down on winning outfit + dance cluster',
    ],
  }
}


/** Luxury fashion editorial stills (GPT Image / Vogue campaign style) */
export interface EditorialScenario {
  id: string
  label: string
  labelZh: string
  caption: string
  setting: string
  pose: string
  wardrobe: string
  hairMakeup: string
  light: string
  camera: string
  aesthetic: string
  negatives: string
}

export const editorialScenarios: EditorialScenario[] = [
  {
    id: 'babys-breath-field',
    label: "Baby's breath field",
    labelZh: '满天星花田',
    caption:
      'Cuộc đời là những chuyến đi, và chuyến đi đẹp nhất là chuyến đi tìm lại chính mình.',
    setting:
      "dreamy field of blooming white baby's breath beneath cascading floral branches; lush flowers stretching into the distance; bright soft sky; warm morning sunlight; volumetric rays; soft petals floating in air",
    pose:
      'full-body standing elegantly, one foot slightly crossing in front of the other, long silhouette; upper body subtly turned, face gently tilts upward toward sunlight; one hand soft-lifts edge of flowing lace dress in breeze; other hand lightly touches hanging baby\'s breath branch above head',
    wardrobe:
      'ethereal white floral lace gown, intricate embroidery, sheer long sleeves, illusion neckline, delicate pearl accents, layered chiffon skirt to the ground; translucent fabric catches sunlight',
    hairMakeup:
      "loose romantic low bun with soft face-framing strands, tiny baby's breath blossoms in hair; soft glossy lips, natural makeup, ultra realistic skin",
    light:
      "natural floral shadows / dappled light across face, shoulders, arms, dress; warm morning; HDR; Kodak Portra 400 color grading",
    camera:
      'full-body head to toe, slightly low angle, 85mm full-frame f/1.8, shallow DOF, creamy bokeh, abundant negative space filled by flowers, Sony A7R V + FE 85mm GM',
    aesthetic:
      'luxury bridal editorial, Dior Haute Couture, Vogue fashion photography, cinematic, timeless, romantic, ultra-photorealistic 8K masterpiece',
    negatives:
      'cropped body, cropped feet, close-up, sitting, kneeling, bad anatomy, extra fingers, missing fingers, duplicate limbs, deformed hands, oversized head, blurry, low quality, CGI, cartoon, anime, plastic skin, watermark, logo, text, border, oversaturated colors, noise, artifacts',
  },
  {
    id: 'morning-bedroom',
    label: 'Sunlit bedroom editorial',
    labelZh: '清晨卧室社论',
    caption:
      'Không ồn ào, không vội vã… Đi vì bản thân muốn… Về vì đã xong việc… Lòng ta bình an.',
    setting:
      'sunlit luxury bedroom early morning; cloud-like white bed, oversized white pillows, flowing lace curtains, large vintage windows, warm wooden flooring; tiny flower petals scattered on bed; poetic spring atmosphere',
    pose:
      'sitting gracefully on white bed, body slightly turned, soft dreamy contemplative gaze toward the window; relaxed elegant posture, warmth and quiet romance',
    wardrobe:
      'ivory sheer chiffon babydoll dress layered over delicate lace lingerie with floral embroidery and tiny daisy accents; translucent fabric flows on bed; lightweight tulle sleeves drape from shoulders; ethereal romantic fashion-editorial textures (graceful, not crude)',
    hairMakeup:
      'long dark brown hair in loose side braid with wispy face-framing strands; minimal makeup, soft rosy cheeks, luminous skin, realistic pores; delicate gold necklace at collarbone',
    light:
      'soft morning sunlight streaming through sheer fabric; warm serene; HDR',
    camera:
      'editorial medium full framing, elegant composition, shallow DOF, photoreal fashion campaign',
    aesthetic:
      'luxury bedroom editorial, quiet romance, premium fashion still, ultra-photorealistic, Vogue-adjacent soft morning',
    negatives:
      'cropped limbs, bad anatomy, extra fingers, CGI plastic skin, cartoon, anime, watermark, logo, text, oversaturated, crude explicit framing, low quality',
  },
  {
    id: 'balcony-skyline',
    label: 'High-rise balcony skyline',
    labelZh: '高楼阳台天际线',
    caption: 'Soft daylight, city quiet below — calm eyes on camera.',
    setting:
      'high-rise balcony overlooking a modern city skyline during soft daylight; glass rail optional; distant towers in soft gray haze; urban luxury quiet',
    pose:
      'standing on the balcony facing camera, calm expression, direct eye contact; relaxed confident posture; vertical 3:4 portrait framing mid-thigh or three-quarter',
    wardrobe:
      'white ribbed crop top, light blue denim jeans with a visible designer-style elastic waistband logo, oversized white shirt draped off the shoulders',
    hairMakeup:
      'long slightly messy dark brown hair, natural makeup, photorealistic skin texture and pores',
    light:
      'cinematic soft daylight, soft gray tones, gentle rim from open sky, shallow depth of field',
    camera:
      '85mm lens, bokeh skyline background, vertical composition 3:4, luxury magazine editorial',
    aesthetic:
      'ultra-realistic editorial fashion photography, luxury magazine aesthetic, subtle sparkle accents around the subject, highly detailed 8K photoreal',
    negatives:
      'blurry, low quality, extra fingers, distorted face, bad anatomy, watermark, text, oversaturated colors, duplicate body parts, logo spam, child, celebrity likeness',
  },
]

export function buildEditorialProse(
  s: EditorialScenario,
  subject: string,
  useRef: boolean,
): string {
  const idLine = useRef
    ? 'Ultra-photorealistic fashion portrait of the same young adult East Asian woman (preserve the exact facial identity from the reference image).'
    : `Ultra-photorealistic fashion portrait of ${subject || 'a beautiful young adult East Asian woman'}.`

  return `${idLine}

${s.pose}

She wears: ${s.wardrobe}

Hair & beauty: ${s.hairMakeup}

Setting: ${s.setting}

Lighting: ${s.light}

Camera: ${s.camera}

Aesthetic: ${s.aesthetic}

Negative prompt:
${s.negatives}`
}

export function buildEditorialJson(
  s: EditorialScenario,
  subject: string,
  useRef: boolean,
): Record<string, unknown> {
  return {
    method: 'luxury_fashion_editorial_still',
    credit: 'inspired by @YUKIMASTERAI GPT fashion editorial prompts',
    scenario: s.id,
    caption: s.caption,
    use_reference: useRef,
    subject,
    generation_prompt: buildEditorialProse(s, subject, useRef),
    negatives: s.negatives,
  }
}


/** Seedance multi-ref character dance (leo_xiaolei style) */
export interface CharDanceFields {
  identityLock: string
  artStyle: string
  background: string
  music: string
  modelHint: string
  lang: 'en' | 'zh'
}

export const defaultCharDance: CharDanceFields = {
  identityLock:
    'same adult female cartoon character from @Image1 @Image2 @Image3: facial features, long black curly hair in low side ponytail, body proportions, white sleeveless tank top, slim-fit blue jeans, white sneakers, unified Japanese theatrical anime art style — 100% consistent, no facial drift',
  artStyle:
    'full-color Japanese theatrical feature film animation, high-quality hand-drawn artwork, delicate clean animation line art, soft natural cel shading, high frame count, rich hair/face detail; NOT live-action, NOT 3D CGI',
  background:
    'bright fresh tidy hybrid Japanese classroom + photo studio; pastel pink, light blue, white, lavender, mint green; character always absolute focal point',
  music:
    'original cute J-pop by female vocalist: upbeat, sweet, bright, catchy chorus, viral short-video rhythm; do not copy real songs/melodies/vocalists',
  modelHint: 'Seedance-2',
  lang: 'en',
}

export const charDanceTimeline = [
  {
    t: '0.0–2.0s',
    cam: 'Front',
    action:
      'Centered, light sway + side-step, double heart at chest, look at camera; cute VFX around hands/face',
  },
  {
    t: '2.0–4.0s',
    cam: 'High-angle',
    action:
      'Head up to lens; cheek peace signs, single hand hearts, point at camera',
  },
  {
    t: '4.0–6.0s',
    cam: 'Left side',
    action:
      'Torso slightly left but face/gaze back to camera; soft hip sway; hand by cheek + wave',
  },
  {
    t: '6.0–8.0s',
    cam: 'Right side',
    action:
      'Eye contact; shoulder bounce; arms raise/lower; extend one foot then pull back',
  },
  {
    t: '8.0–10.0s',
    cam: 'Back',
    action:
      'Start facing away, over-shoulder glance + small spin to lens; point/heart/air-kiss; hair/clothes flow',
  },
  {
    t: '10.0–12.0s',
    cam: 'Front chorus',
    action:
      'Arms wide then to chest; bounce side to side; sweet energetic chorus peak',
  },
  {
    t: '12.0–14.0s',
    cam: 'High-angle',
    action:
      'Look up; open hands by face; one heart + one cheek hand; soft cute moves',
  },
  {
    t: '14.0–15.0s',
    cam: 'Front hero',
    action:
      'Smile, blink freeze on final beat; quick push-in then hold for viral end frame',
  },
]

export function buildCharDanceEn(f: CharDanceFields): string {
  const timeline = charDanceTimeline
    .map((x) => `${x.t} | ${x.cam}: ${x.action}`)
    .join('\n')

  return `@Image1, @Image2, @Image3 reference the same adult female cartoon character. These three reference images lock her complete visual identity: ${f.identityLock}. Her physical appearance, hairstyle, hair color, face shape, eyes, age impression, body proportions, clothing and accessories must remain 100% consistent in all shots. No facial drift or character redesign across different camera angles.

Generate a 15-second vertical 9:16 short dance animation.
Visual style: ${f.artStyle}.

The protagonist shall be the sole person present in every frame.
Background: ${f.background}.

Music: ${f.music}. All choreography, camera cuts and visual effects shall sync naturally to the music beat.

Core concept: cute, easy-to-learn, slightly playful routine toward the camera. Strong eye contact every shot — face/gaze back to lens even in side profiles; over-shoulder look-back on back shots.

Choreography rules: gentle side stepping, double heart hands at chest, single hand heart, peace sign beside cheeks, hands unfurling beside face, point at camera, subtle shoulder shrugs, soft hip sways, extend/retract one leg, small spins, final blink freeze. Emphasize upper-body cute gestures that are viral and easy to copy.

Camera: cycle five angles every ~2s — front, high-angle overhead, left profile, right profile, back. No fully static shots; gentle beat-synced bounce, push-ins, minor sway. Smooth, controlled, not chaotic handheld.

Shot Timeline:
${timeline}

Add 2D flat decorative AE-style elements with hand-drawn crayon & oil pastel textures: hearts, stars, flowers, musical notes, ribbons, tiny crowns, polka dots, wavy lines, hand-drawn borders, half-tone dots, sparkles, diagonal dashes. Palette: pink, light blue, yellow, white, lavender, mint green. Sync VFX to moves/beats (pop-in, bounce, scale, rotate, stagger, fade). Never obscure face, eyes, hands, or body.

Strict constraints:
- Only one protagonist; no crowds, clones, duplicates
- No reference boards, collages, character sheets, text, grids, UI in frame
- No subtitles, logos, watermarks, film cameras, crew
- Never alter face, hair, clothes, shoes, height, body
- No live-action; no 3D CGI plastic
- Full sharp HD; no deformed limbs / extra fingers
- Character consistency takes absolute priority over camera or dance variation

Model: ${f.modelHint}`
}

export function buildCharDanceZh(f: CharDanceFields): string {
  return `@图1@图2@图3 是同一名成年女性的卡通角色，三张图片共同用于锁定同一个人物：${f.identityLock}。人物外貌、发型、发色、脸型、眼睛、年龄感、身体比例、服装和配饰在全部镜头中必须保持一致，不得变成另一个角色，不得在不同镜头中变脸。

生成一支15秒、9:16竖屏的短篇舞蹈视频。
风格：${f.artStyle}。

主角始终是画面中唯一的人物。
背景：${f.background}。

音乐：${f.music}。舞蹈、镜头切换和特效节奏与音乐自然同步。

整体概念：主角面向镜头跳一段可爱、容易模仿、略带俏皮感的短舞蹈。始终有强烈镜头意识：侧面也回看镜头，背面越肩回头看镜头。

动作要求：左右轻踏步、胸前双手比心、单手比心、脸颊旁比耶、双手在脸旁轻轻打开、指向镜头、小幅耸肩、轻微摆腰、单脚伸出再收回、小转身、最后眨眼定格。重点上半身，可爱有记忆点。

镜头：正面/俯拍/左侧/右侧/背后五种机位约每2秒切换；加入轻微上下弹动、短促推进、小幅左右摇摆；清晰可控节奏化，不要杂乱手持晃动。

时间线：
0.0～2.0秒：正面，踏步双手比心，装饰特效。
2.0～4.0秒：俯拍，比耶/比心/指向镜头。
4.0～6.0秒：左侧，脸回镜头，摆腰，手在脸颊旁。
6.0～8.0秒：右侧，耸肩弹动，手脚轻抬伸。
8.0～10.0秒：背后，越肩回头+小转身，指向/比心。
10.0～12.0秒：正面高潮，双臂打开收回，左右弹跳。
12.0～14.0秒：俯拍，脸前比心+手贴脸颊。
14.0～15.0秒：正面近景英雄镜头，微笑眨眼定格，短促推进后定住。

2D 平面装饰（蜡笔/油画棒质感）：爱心、星星、花朵、音符、丝带、皇冠、圆点、波浪线、边框、半色调、闪光；粉/浅蓝/黄/白/薰衣草/薄荷绿；与节拍同步，不遮挡脸手脚身体。

严格约束：仅一名主角；无设定板/文字/水印/摄影机/工作人员；不改变脸发服装体型；非真人非3D；高清晰无畸形；角色一致性优先。

模型：${f.modelHint}`
}

export function buildCharDanceJson(f: CharDanceFields): Record<string, unknown> {
  return {
    method: 'seedance_character_locked_dance',
    credit: 'inspired by @leo_xiaolei Seedance-2 character consistency dance',
    model: f.modelHint,
    duration_sec: 15,
    aspect: '9:16',
    refs: ['Image1', 'Image2', 'Image3'],
    identity_lock: f.identityLock,
    art_style: f.artStyle,
    background: f.background,
    music: f.music,
    timeline: charDanceTimeline,
    generation_prompt_en: buildCharDanceEn(f),
    generation_prompt_zh: buildCharDanceZh(f),
  }
}


/** AI short film / 短編 — shot plan + stuck-cut repair (rokurouta-style WIP) */
export interface ShortFilmFields {
  title: string
  logline: string
  durationSec: number
  aspect: '16:9' | '9:16' | '2.39:1'
  genre: string
  stuckCut: string
  goalOfCut: string
  prevShot: string
  nextShot: string
  constraint: string
  contest: string
  modelHint: string
}

export const defaultShortFilm: ShortFilmFields = {
  title: 'Untitled short',
  logline: 'A small strange moment that feels almost real.',
  durationSec: 15,
  aspect: '16:9',
  genre: 'surreal slice-of-life / AI short film',
  stuckCut:
    'The middle transition still looks wrong no matter how many times I regenerate it',
  goalOfCut:
    'Smooth continuous motion and matching lighting/identity from previous shot to next',
  prevShot: 'Wide establishing, character enters frame left',
  nextShot: 'Medium close-up reaction, same wardrobe and face identity',
  constraint:
    'Keep face identity, wardrobe, time of day, and color grade locked; only fix motion/composition',
  contest: 'WFAIA (or leave blank)',
  modelHint: 'Seedance / Kling / Runway multi-shot with image lock',
}

export function buildShortFilmProse(f: ShortFilmFields): string {
  return `AI short film package — “${f.title}”

Logline: ${f.logline}
Genre: ${f.genre}
Target length: ~${f.durationSec}s · Aspect: ${f.aspect}
Contest / target: ${f.contest || 'n/a'}

Overall brief:
Produce a polished ${f.durationSec}-second ${f.aspect} short film with coherent identity, lighting, and edit rhythm. Documentary-real or lightly surreal as fits the logline. No watermark.

--- STUCK CUT REPAIR (priority) ---
Problem: ${f.stuckCut}
What success looks like: ${f.goalOfCut}
Previous shot: ${f.prevShot}
Next shot: ${f.nextShot}
Hard constraints: ${f.constraint}

Regenerate ONLY the broken bridge shot as a single continuous clip that can hard-cut or soft-cut between prev and next:
- Match character face, body proportions, wardrobe, props
- Match color grade, white balance, time of day
- Match camera height and lens feel (unless the cut intentionally changes)
- Prefer one clean take over fancy transitions
- If motion fails, simplify action (smaller movement, hold, or motivated camera move)

Model: ${f.modelHint}`
}

export function buildShortFilmStoryboard(f: ShortFilmFields): string {
  return `Storyboard beats for “${f.title}” (${f.durationSec}s, ${f.aspect})

1) OPEN (0–20%): Establish world + hook. ${f.prevShot}
2) BUILD (20–50%): Escalate action or mood toward the problem moment.
3) BRIDGE / STUCK ZONE (50–70%): ${f.stuckCut}
   → Repair goal: ${f.goalOfCut}
4) PAYOFF (70–90%): ${f.nextShot}
5) BUTTON (90–100%): One-image aftertaste; hold 0.5–1s if needed.

Edit notes: prefer match-cut on motion or eyeline; avoid morphy AI morphs; keep ambient SFX continuous across the bridge.`
}

export function buildShortFilmJson(f: ShortFilmFields): Record<string, unknown> {
  return {
    method: 'ai_short_film_stuck_cut_workflow',
    credit: 'workflow inspired by @rokurouta_1326 WIP short-film notes',
    fields: f,
    generation_prompt: buildShortFilmProse(f),
    storyboard: buildShortFilmStoryboard(f),
    checklist: [
      'identity lock across shots',
      'wardrobe lock',
      'grade lock',
      'simplify failing motion',
      'regenerate bridge only',
      'contest deadline buffer',
    ],
  }
}


/** AI music video / performance clip packs */
export interface MvScenario {
  id: string
  label: string
  labelZh: string
  title: string
  concept: string
  conceptZh: string
  setting: string
  wardrobe: string
  dance: string
  camera: string
  lighting: string
  audio: string
  tags: string[]
}

export const mvScenarios: MvScenario[] = [
  {
    id: 'pink-box-fever',
    label: 'Pink Box Fever',
    labelZh: 'ピンクボックス・フィーバー',
    title: 'Pink Box Fever / ピンクボックス・フィーバー',
    concept:
      'She owns the pink room—one box, one beat, and nonstop go-go energy.',
    conceptZh:
      'ピンクの箱の上で、止まらないビートと激しいゴーゴーダンスが弾ける。',
    setting:
      'saturated pink room / set; single iconic pink box or cube as stage platform; minimal props; graphic pop set design; seamless pink walls and floor optional',
    wardrobe:
      'bold go-go / club performance look — boots or heels, mini silhouette or shiny fabric, high-energy fashion (customize subject)',
    dance:
      'nonstop go-go dance on and around the pink box: sharp isolations, hip swings, arm punches, kicks, pose hits on the beat, never loses energy',
    camera:
      'vertical 9:16 music-video framing; dynamic cuts; low angle hero shots; orbit and push-ins; occasional slow-mo on beat drops; handheld intensity mixed with locked-off graphic frames',
    lighting:
      'hot pink gel washes, hard rim light, disco sparkle or strobe accents timed to beat, high-contrast pop',
    audio:
      'driving beat-forward track energy (describe BPM/feel in model); no dialogue; dance synced to rhythm',
    tags: ['GoGoDance', 'PinkRoom', 'AIMusicVideo', 'PinkBoxFever'],
  },
  {
    id: 'neon-alley',
    label: 'Neon alley freestyle',
    labelZh: '霓虹巷战舞',
    title: 'Neon Alley Freestyle',
    concept:
      'Rain-slick neon alley freestyle — silhouette hits and sharp freezes between light pools.',
    conceptZh: '雨后霓虹巷，剪影卡点与锐利定格。',
    setting:
      'narrow urban alley, wet asphalt reflections, cyan/magenta neon signs, steam vents',
    wardrobe: 'streetwear with reflective accents, sneakers, light jacket',
    dance:
      'urban freestyle / popping accents, freezes on neon flashes, footwork through puddle reflections',
    camera: '9:16; tracking lateral slides; low puddle reflections; whip pans on hits',
    lighting: 'neon practicals, rain sparkle, occasional car-headlight sweep',
    audio: 'trap or bass music bed; no dialogue',
    tags: ['StreetDance', 'Neon', 'AIMusicVideo'],
  },
  {
    id: 'white-cube',
    label: 'White cube contemporary',
    labelZh: '白盒当代舞',
    title: 'White Cube',
    concept:
      'Contemporary phrase in an infinite white gallery cube — body as sculpture.',
    conceptZh: '纯白空间里的当代编舞，身体如雕塑。',
    setting: 'infinite white cyclorama / gallery cube, single shadow, no clutter',
    wardrobe: 'minimal monochrome dancewear, barefoot or soft shoes',
    dance:
      'contemporary floorwork and long lines, slow builds to explosive extension, sculptural pauses',
    camera: '9:16; elegant dolly and crane; negative space; symmetrical compositions',
    lighting: 'soft high-key with one hard side key for muscle definition',
    audio: 'ambient electronic or piano pulse; sparse',
    tags: ['Contemporary', 'Minimal', 'AIMusicVideo'],
  },
  {
    id: 'beach-cafe-dance',
    label: 'Beach café dance',
    labelZh: 'ビーチ元気ダンス',
    title: 'Beach Café Fever / お疲れの日の対比',
    concept:
      'After a long workday, cut to a hyper-cheerful beach-café dance — pure vacation energy and bright smiles (humorous contrast to “I am so tired from work”).',
    conceptZh:
      'ワイは今日も仕事で疲れた…でも世の中にはこんなに楽しそうに踊る人もいるんですね（対比ネタ）。',
    setting:
      'sunny beach-side wooden deck café / open pavilion; white posts, thatched roof, ceiling fan, tropical plants; ocean and sand umbrellas visible in background; bright daytime vacation atmosphere',
    wardrobe:
      'light floral print triangle bikini (white base with small blue flowers), side-tie bottoms, barefoot or sandals; short brown bob haircut, bangs, big genuine smile',
    dance:
      'high-energy cheerful dance / light go-go: hip sways, bouncing steps, hands on hips then arm waves, playful finger points, nonstop smile, camera-aware performance, continuous 15s energy',
    camera:
      'vertical 9:16 full-body tracking; slight handheld life; push-ins on smile; keep full body in frame on the deck; ocean bokeh behind',
    lighting:
      'hard bright midday sun, natural beach light, warm skin highlights, clean vacation color',
    audio:
      'upbeat summer dance track or beach pop beat; optional light ocean ambience under music; no dialogue',
    tags: ['BeachDance', 'SummerVibe', 'AIMusicVideo', 'GoGoEnergy'],
  },
]

export interface MvOptions {
  scenario: MvScenario
  durationSec: number
  aspect: '9:16' | '4:5'
  subject: string
  modelHint: string
}

export function buildMvProse(opts: MvOptions): string {
  const s = opts.scenario
  return `Create a hyper-stylized ${opts.durationSec}-second vertical (${opts.aspect}) AI music video clip titled “${s.title}”.

Concept: ${s.concept}
(${s.conceptZh})

Subject: ${opts.subject || 'young woman performer, strong stage presence, precise dance lines'}.

Setting: ${s.setting}

Wardrobe: ${s.wardrobe}

Dance / performance: ${s.dance}

Camera: ${s.camera}

Lighting: ${s.lighting}

Audio direction: ${s.audio}

Quality: ultra-sharp performance video, realistic human motion, on-beat choreography energy, no dialogue, cinematic color, social-media-ready, no watermarks, no readable logos unless part of set design.

Model: ${opts.modelHint}

Hashtags: ${s.tags.map((t) => `#${t}`).join(' ')}`
}

export function buildMvJson(opts: MvOptions): Record<string, unknown> {
  return {
    method: 'ai_music_video_performance',
    credit: 'inspired by @Ajianzakka Pink Box Fever go-go MV',
    title: opts.scenario.title,
    duration_sec: opts.durationSec,
    aspect: opts.aspect,
    subject: opts.subject,
    scenario: opts.scenario,
    model_hint: opts.modelHint,
    generation_prompt: buildMvProse(opts),
    tags: opts.scenario.tags,
  }
}


/** Multi-variation identity-locked reference set (90s editorial / Nano Banana style) */
export interface RefSetFields {
  ageLook: string
  skin: string
  face: string
  body: string
  height: string
  hair: string
  makeup: string
  outfit: string
  aesthetic: string
  modelHint: string
}

export const defaultRefSet: RefSetFields = {
  ageLook: 'beautiful young woman',
  skin: 'fair skin',
  face:
    'soft facial features, defined straight nose, symmetrical jawline; preserve exact facial identity and original face ratio across all variations',
  body: 'curvy, healthy body rather than slim',
  height: 'below-average height',
  hair:
    'short 90s bob without bangs, loose strands naturally falling across and covering much of her face, wind-blown baby hairs',
  makeup:
    'natural no-makeup makeup, feathered brows, naturally curled lashes, warm peach blush, glossy nude-pink lips',
  outfit:
    'sheer mesh fabric in cream or nude beige with faded red or dusty pink floral prints and subtle green leaf accents; slightly asymmetrical neckline with a fabric choker connected to a long strip of fabric hanging down the left side of her body',
  aesthetic:
    'elegant, editorial, cinematic, warm-toned, highly photorealistic, inspired by premium 1990s fashion photography',
  modelHint: 'Nano Banana 2 / Pollo AI (or any multi-image identity model)',
}

export interface RefVariation {
  id: string
  label: string
  pose: string
  framing: string
  background: string
  lighting: string
  texture: string
}

export const refVariations: RefVariation[] = [
  {
    id: 'v1-lean',
    label: 'V1 Lean contemplative',
    pose:
      'leans upper body forward with arms crossed resting on a flat surface; head turned slightly to the side; eyes gazing thoughtfully beyond the camera; lips slightly parted; soft dreamy contemplative expression',
    framing:
      'close-up portrait from face to upper arms at eye level; shallow depth of field softly blurs foreground arms',
    background: 'pure white studio background',
    lighting: 'high-key lighting, cinematic dreamy feel',
    texture: 'naturally wind-blown baby hairs; clean studio polish',
  },
  {
    id: 'v2-over-shoulder',
    label: 'V2 Over-shoulder flash',
    pose:
      'body horizontal to the side while she turns her head back over her exposed shoulder, looking directly into the camera with a sharp yet relaxed gaze',
    framing: 'eye-level slightly tilted medium close-up',
    background: 'plain off-white or cream wall',
    lighting:
      'direct flash, bright facial illumination, strong hard shadow behind her',
    texture: 'warm nostalgic tones, visible 35mm film grain, authentic 90s retro film',
  },
  {
    id: 'v3-sit-lookback',
    label: 'V3 Sit look-back',
    pose:
      'sitting casually, body facing left of frame, head turns back over left shoulder into the lens; one knee bent close to body; one hand resting naturally downward',
    framing:
      'eye-level medium shot showing upper body through the knees',
    background: 'clean off-white or very light gray studio wall',
    lighting: 'warm slightly muted nostalgic tones, soft direct-flash lighting',
    texture: 'gentle soft focus, realistic 35mm analog film grain',
  },
]

export function buildRefSetProse(f: RefSetFields, vars: RefVariation[] = refVariations): string {
  const blocks = vars
    .map(
      (v, i) =>
        `Variation ${i + 1} (${v.label}): ${v.pose} Capture: ${v.framing} against ${v.background}. Lighting/texture: ${v.lighting}; ${v.texture}.`,
    )
    .join('\n\n')

  return `Create a reference photo set of ${f.ageLook} with ${f.skin}, ${f.face}. She has a ${f.body} and is of ${f.height}. Hair: ${f.hair}.

Generate ${vars.length} variations while keeping the same identity, facial proportions, and original face ratio.

${blocks}

Throughout all variations: Makeup: ${f.makeup}. Outfit: ${f.outfit}.

Overall aesthetic: ${f.aesthetic}. Preserve the exact same facial identity and proportions in every image.

Model: ${f.modelHint}.`
}

export function buildRefSetJson(
  f: RefSetFields,
  vars: RefVariation[] = refVariations,
): Record<string, unknown> {
  return {
    method: 'multi_variation_identity_reference_set',
    credit: 'inspired by @kingofdairyque Nano Banana 2 / Pollo AI ref set',
    model_hint: f.modelHint,
    identity: {
      age_look: f.ageLook,
      skin: f.skin,
      face: f.face,
      body: f.body,
      height: f.height,
      hair: f.hair,
      makeup: f.makeup,
      outfit: f.outfit,
      lock: [
        'same identity',
        'facial proportions',
        'original face ratio',
        'across all variations',
      ],
    },
    variations: vars.map((v, i) => ({
      index: i + 1,
      id: v.id,
      label: v.label,
      pose: v.pose,
      framing: v.framing,
      background: v.background,
      lighting: v.lighting,
      texture: v.texture,
    })),
    aesthetic: f.aesthetic,
    generation_prompt: buildRefSetProse(f, vars),
  }
}


/** Seedance-style vertical handheld smartphone vlog packs */
export interface VlogBeat {
  time: string
  action: string
}

export interface VlogScenario {
  id: string
  label: string
  hook: string
  location: string
  beats: VlogBeat[]
  closing: string
  voiceover: string
  sfx: string[]
  items?: string
}

export const vlogScenarios: VlogScenario[] = [
  {
    id: 'grocery',
    label: 'Grocery haul',
    hook: 'Come grocery shopping with me!',
    location: 'modern supermarket, bright daylight outside then authentic aisle lighting inside',
    items:
      'fresh strawberries, bananas, vegetables, milk, bread, cereal, and snacks',
    beats: [
      {
        time: '0–3s',
        action:
          'Outside supermarket entrance, selfie mode, smiles, says hook line',
      },
      {
        time: '3–8s',
        action:
          'Walks inside pushing a shopping cart, naturally filming herself',
      },
      {
        time: '8–12s',
        action:
          'Picks items; turns camera to show products going into the cart; product close-ups',
      },
      {
        time: '12–14s',
        action: 'Laughs after finding her favorite snack; self-checkout beeps',
      },
      {
        time: '14–15s',
        action:
          'Exits with grocery bags and iced coffee, smiles, says closing line',
      },
    ],
    closing: 'Shopping done! See you in my next vlog!',
    voiceover:
      "Come grocery shopping with me! Today I'm picking up fresh fruits, snacks, and a few essentials. I even found my favorite treats! That's everything for today—see you in my next vlog!",
    sfx: [
      'natural supermarket ambience',
      'shopping cart rolling',
      'footsteps',
      'soft conversations in the background',
      'product handling sounds',
      'barcode scanner beeps',
      'checkout bag rustling',
      'outdoor city ambience at the end',
    ],
  },
  {
    id: 'coffee-run',
    label: 'Coffee run',
    hook: "Come grab coffee with me!",
    location: 'busy café street + interior counter, morning light',
    items: 'iced latte, pastry',
    beats: [
      {
        time: '0–3s',
        action: 'On the sidewalk, selfie, waves, delivers hook',
      },
      {
        time: '3–8s',
        action: 'Walks into café, shows menu board, order line POV',
      },
      {
        time: '8–12s',
        action: 'Receives drink, close-up of cup art, first sip reaction',
      },
      {
        time: '12–15s',
        action: 'Steps outside with pastry bag, smiles, closing line',
      },
    ],
    closing: 'Fuel secured—see you next vlog!',
    voiceover:
      "Come grab coffee with me! Morning fuel run: iced latte and a little treat. Perfect start—see you in my next vlog!",
    sfx: [
      'city street ambience',
      'café chatter',
      'espresso machine hiss',
      'cup on counter',
      'door chime',
    ],
  },
  {
    id: 'morning',
    label: 'Morning routine',
    hook: 'Get ready with me this morning!',
    location: 'sunny apartment, bathroom mirror, kitchen',
    beats: [
      { time: '0–3s', action: 'Wakes-up selfie in soft window light, hook' },
      { time: '3–8s', action: 'Skincare / hair tidy at mirror, handheld' },
      { time: '8–12s', action: 'Makes simple breakfast, pours coffee' },
      {
        time: '12–15s',
        action: 'Bag over shoulder by door, closing line',
      },
    ],
    closing: "I'm out—have a good day!",
    voiceover:
      "Get ready with me this morning! Quick refresh, coffee, and we're out the door. Have a good day—see you next vlog!",
    sfx: [
      'soft room tone',
      'water faucet',
      'kettle / coffee pour',
      'keys / door close',
    ],
  },
  {
    id: 'farmers-market',
    label: "Farmer's market",
    hook: "Come to the market with me!",
    location: 'outdoor farmer’s market stalls, weekend daylight',
    items: 'flowers, tomatoes, bread loaf',
    beats: [
      { time: '0–3s', action: 'Entrance selfie, sunny, hook' },
      {
        time: '3–10s',
        action: 'Walks stalls, shows produce, chats to camera',
      },
      {
        time: '10–13s',
        action: 'Pays, bags items, laughs at flower bouquet',
      },
      {
        time: '13–15s',
        action: 'Walks away with tote, closing line',
      },
    ],
    closing: 'Market haul complete—bye!',
    voiceover:
      "Come to the market with me! Fresh produce, flowers, and weekend vibes. That's a wrap—see you next vlog!",
    sfx: [
      'crowd murmur',
      'birds / open air',
      'paper bag rustle',
      'coins or card tap',
    ],
  },
  {
    id: 'sunrise-hike',
    label: 'Sunrise mountain hike',
    hook: 'We made it just in time... look at this view.',
    location:
      'scenic mountain trail just before sunrise, then summit as golden sun rises over peaks',
    beats: [
      {
        time: '0–4s',
        action:
          'Front-camera selfie while hiking up trail; natural handheld shake; smiles, breathes heavily from the climb',
      },
      {
        time: '4–9s',
        action:
          'Occasionally turns camera to show breathtaking mountain views, then switches back to herself',
      },
      {
        time: '9–12s',
        action:
          'Reaches summit as golden sun rises over the peaks, landscape illuminated',
      },
      {
        time: '12–15s',
        action:
          'Stands in awe in warm morning light; quietly says the hook line about the view',
      },
    ],
    closing: 'Look at this view.',
    voiceover:
      '5 AM wake-up... totally worth it. We made it just in time. Look at that sunrise... moments like this make every step worth it.',
    sfx: [
      'soft wind',
      'birds chirping',
      'distant breeze',
      'footsteps on gravel',
      'heavy breathing from climb',
      'no background music — authentic ambient only',
    ],
  },
  {
    id: 'neko-train-clip',
    label: 'Cat-ear train summer clip',
    hook: '弱冷房車いらなくない？',
    location:
      'crowded Japanese train interior, summer heat, hanging straps, school commute',
    beats: [
      {
        time: '0–3s',
        action:
          'Standing holding hand strap, cat ears visible, soft sway with train motion',
      },
      {
        time: '3–6s',
        action:
          'Eyes closed, head tilt, heat-relief expression; bag with cat plush in frame',
      },
      {
        time: '6–8s',
        action: 'Slight smile / micro movement; hold cute end frame',
      },
      {
        time: '8–10s',
        action: 'Optional text mood: summer seifuku collection energy',
      },
    ],
    closing: '弱冷房車いらなくない？',
    voiceover: '弱冷房車いらなくない？',
    sfx: [
      'train rumble',
      'rail joint sounds',
      'quiet carriage chatter',
      'AC hum',
      'soft ambient only — no loud BGM',
    ],
  },
  {
    id: 'talent-soft-clip',
    label: 'Talent soft talk clip',
    hook: 'だから急がない',
    location:
      'soft outdoor daylight, wooden lattice fence bokeh, private quiet corner',
    beats: [
      {
        time: '0–2s',
        action: 'Soft smile, slight head tilt, look toward camera',
      },
      {
        time: '2–4s',
        action: 'Eyes drift aside thoughtfully, breeze moves hair',
      },
      {
        time: '4–6s',
        action:
          'Soft line about not rushing — calm presence over chasing; hold gentle smile',
      },
    ],
    closing: 'だから急がない🩶',
    voiceover:
      '追いかける人より、なんで気になるんだろって考え始めた人のほうが、最後まで残る。だから急がない。',
    sfx: [
      'soft outdoor ambience',
      'light breeze',
      'distant quiet birds optional',
      'no hard music bed — soft ambient only',
    ],
  },
  {
    id: 'ocean-view-capcut',
    label: 'Ocean-view room (CapCut)',
    hook: 'オーシャンビューって綺麗だね😊',
    location:
      'hotel room with floor-to-ceiling ocean view, white bed, bright daytime coast',
    beats: [
      {
        time: '0–2s',
        action: 'Sit on bed facing camera, soft smile, ocean behind glass',
      },
      {
        time: '2–5s',
        action: 'Slight head tilt / hair shift; glance toward the view then back to lens',
      },
      {
        time: '5–7s',
        action: 'Say hook line about the ocean view; gentle gesture toward window',
      },
      {
        time: '7–8s',
        action: 'Hold cute smile for end frame; soft ambient only',
      },
    ],
    closing: 'オーシャンビューって綺麗だね😊',
    voiceover: 'オーシャンビューって綺麗だね😊',
    sfx: [
      'soft room tone',
      'distant ocean breeze through glass',
      'subtle fabric rustle',
      'no heavy BGM — light CapCut-style ambience OK',
    ],
  },
  {
    id: 'dv-salon',
    label: 'DV tape salon vlog',
    hook: "Hey guys, getting my hair done.",
    location:
      'bulb-lit vanity, styling chair, hair tools/products on counter, handheld mirror — beauty salon / dressing room',
    beats: [
      {
        time: '1. Propped',
        action: 'Camera on vanity: waves. "Hey guys, getting my hair done."',
      },
      {
        time: '2. Handheld CU',
        action: 'Hair tug. "This always takes forever."',
      },
      {
        time: '3. Insert',
        action: 'Stylist clips hair. Ambient only (unseen stylist hands).',
      },
      {
        time: '4. Propped',
        action: 'Smiles. "We\'re getting to the good part."',
      },
      {
        time: '5. Handheld CU',
        action: 'Watches mirror, soft smile. Ambient.',
      },
      {
        time: '6. Handheld',
        action: 'Checks back with hand mirror. "Let me see the back—"',
      },
      {
        time: '7. Tight',
        action: 'Grins. "I really like this."',
      },
      {
        time: '8. Selfie',
        action: 'Waves / thumbs up. "Hair\'s done—see you guys!"',
      },
    ],
    closing: "Hair's done—see you guys!",
    voiceover:
      "Hey guys, getting my hair done. This always takes forever. We're getting to the good part. Let me see the back— I really like this. Hair's done—see you guys!",
    sfx: [
      'salon ambience',
      'hair clippers / scissors soft',
      'product spray',
      'chair creak',
      'quiet chatty room tone',
      'no polished commercial music bed required',
    ],
  },
]

export interface VlogOptions {
  scenario: VlogScenario
  durationSec: number
  subject: string
  aspect: '9:16' | '4:5'
  noMusic: boolean
  modelHint: string
}

export function buildVlogProse(opts: VlogOptions): string {
  const s = opts.scenario
  const beats = s.beats
    .map((b) => `${b.time}: ${b.action}`)
    .join(' ')
  const items = s.items ? ` She shops for: ${s.items}.` : ''
  const music = opts.noMusic
    ? 'No background music.'
    : 'Optional soft lo-fi bed under ambience (keep dialogue clear).'

  if (s.id === 'dv-salon') {
    return `Seedance-style ${opts.durationSec}s beauty vlog (${opts.aspect}). ${opts.modelHint}

CAMERA: DV 16mm tape camcorder, handheld POV by the subject, occasionally propped on vanity. Natural shake, imperfect framing, delayed focus, clumsy zooms, face occasionally cropped. Camera never visible in frame.

LOOK: Soft blurry tape, faint tape noise, bloomed vanity bulbs, flickering auto-exposure, muted contrast, natural skin.

STYLE: Casual beauty vlog. Relaxed, chatty, slow pacing with quiet mirror moments.

CHARACTER: ${opts.subject || 'CHASE, Korean idol (20s), long straight black hair, dewy skin, coral lips, robe/makeup cape'}. Unseen stylist's hands occasionally enter frame.

SETTING: ${s.location}.

STORYBOARD:
${beats}

Key lines: "${s.hook}" → "${s.closing}"

${music}`
  }

  if (s.id === 'neko-train-clip') {
    return `Create a ~${Math.min(opts.durationSec, 10)}-second vertical (${opts.aspect}) short of a fictional cat-ear original character on summer school-uniform commute.

Subject: ${opts.subject || 'Japanese girl with black cat ears, white hair ribbon, long brown ponytail with bangs, white summer seifuku blouse, blue plaid tie and skirt, navy school bag with cat plush charms'}.

Setting: ${s.location}.

Beat sheet:
${beats}

Mood line (JP): "${s.hook}"
Hashtag energy: #夏服制服コレクション

Look: photoreal AI character short; crowded train realism; gentle motion; identity lock on cat ears + seifuku; no real-person likeness; no unauthorized repost of others' OCs. ${music}

Model: ${opts.modelHint}`
  }

  if (s.id === 'talent-soft-clip') {
    return `Create a ${opts.durationSec}-second vertical (${opts.aspect}) soft AI talent off-shot clip for a fictional AI model agency feed.

Subject: ${opts.subject || 'young Japanese woman, soft black wavy hair with soft bangs, cream off-shoulder knit, natural makeup, gentle smile'}.

Setting: ${s.location}.

Beat sheet:
${beats}

Mood line (JP): "${s.hook}"
Voiceover (optional JP): "${s.voiceover}"

Look: photoreal AI talent portrait video; shallow DOF wooden fence bokeh; unhurried pacing; no hard sell; soft natural daylight; no watermark. Fictional character only (e.g. 伊川千都世 / KUGA-style AI talent). ${music}

Model: ${opts.modelHint}`
  }

  if (s.id === 'ocean-view-capcut') {
    return `Create an ~${opts.durationSec}-second vertical (${opts.aspect}) CapCut-AI style short featuring a fictional AI-generated Japanese woman.

Subject: ${opts.subject || 'young East Asian woman, long black hair with bangs, dark grey bikini, soft smile'}.

Setting: ${s.location}.

Beat sheet:
${beats}

Spoken line (JP): "${s.hook}"

Look: photoreal AI short-form polish, bright daylight, ocean blue dominant through window, clean hotel whites, natural skin, no watermark (remove CapCut logo if generating clean). Gentle micro-motion only. ${music}

Model: ${opts.modelHint}`
  }

  const travelExtra =
    s.id === 'sunrise-hike'
      ? ' Hyper-realistic 4K cinematic travel vlog; natural colors; soft wind moving hair; documentary-style immersive feel; realistic human motion; ultra-photorealistic.'
      : ' Ultra-realistic cinematic smartphone footage, lifestyle influencer aesthetic, shallow depth of field, occasional product/detail close-ups.'

  return `Create a realistic ${opts.durationSec}-second vertical (${opts.aspect}) handheld smartphone vlog. ${opts.modelHint}

Subject: ${opts.subject || 'young woman lifestyle creator, natural makeup, casual everyday outfit'}.

Location: ${s.location}.${items}

Beat sheet:
${beats}

Key spoken line: "${s.hook}"
Closing beat: "${s.closing}"
${travelExtra} Natural facial expressions, genuine handheld camera movement with slight shake where appropriate, realistic lighting, 4K quality, no AI artifacts. Include authentic environment interaction. ${music}`
}

export function buildVlogVoiceover(opts: VlogOptions): string {
  return opts.scenario.voiceover
}

export function buildVlogSoundDesign(opts: VlogOptions): string {
  const lines = opts.scenario.sfx.map((x) => `- ${x}`)
  if (opts.noMusic) lines.push('- No background music')
  return `Sound design:\n${lines.join('\n')}`
}

export function buildVlogFull(opts: VlogOptions): string {
  return `${buildVlogProse(opts)}

Voiceover:
> "${buildVlogVoiceover(opts)}"

${buildVlogSoundDesign(opts)}`
}

export function buildVlogJson(opts: VlogOptions): Record<string, unknown> {
  return {
    method: 'vertical_handheld_vlog',
    credit: 'inspired by @_YashalAli Seedance 2.0 grocery vlog structure',
    model_hint: opts.modelHint,
    duration_sec: opts.durationSec,
    aspect: opts.aspect,
    subject: opts.subject,
    scenario: {
      id: opts.scenario.id,
      label: opts.scenario.label,
      location: opts.scenario.location,
      items: opts.scenario.items ?? null,
      hook: opts.scenario.hook,
      closing: opts.scenario.closing,
      beats: opts.scenario.beats,
    },
    voiceover: opts.scenario.voiceover,
    sound_design: opts.scenario.sfx,
    no_background_music: opts.noMusic,
    quality: [
      'ultra-realistic',
      'cinematic smartphone footage',
      'natural expressions',
      'smooth handheld',
      '4K',
      'shallow DOF',
      'no AI artifacts',
      'lifestyle influencer aesthetic',
    ],
    generation_prompt: buildVlogFull(opts),
  }
}


/** DeepBlue-style “对话聊天式情景再现” — authentic phone-snapshot look */
export interface PhoneCandidScenario {
  id: string
  label: string
  labelZh: string
  seasonMood: string
  setting: string
  outfit: string
  expression: string
  props: string
}

export const phoneCandidScenarios: PhoneCandidScenario[] = [
  {
    id: 'summer-indoor',
    label: 'Humid summer indoor',
    labelZh: '燥热夏季室内',
    seasonMood: 'midsummer afternoon, humid, sticky air, quiet fatigue',
    setting:
      'ordinary lived-in room, slightly messy, strong summer sun through window, ice drink / water cup / small fan on table',
    outfit:
      'relaxed home look: light grey short tank top, loose light skirt, natural waistline, soft comfortable clothes',
    expression:
      'moist eyes, slightly tired, quiet and relaxed with a soft vulnerable edge, light natural flush on cheeks, unprepared private-selfie feel',
    props: 'cold drink, glass of water, hand fan',
  },
  {
    id: 'street-coffee',
    label: 'Sunny street coffee',
    labelZh: '街角咖啡',
    seasonMood: 'bright late morning, warm casual day',
    setting:
      'sunlit street corner, soft background bokeh, handheld phone height, imperfect street composition',
    outfit: 'light summer dress in pale color, casual everyday wear',
    expression: 'natural mid-conversation pause, soft smile, candid unposed',
    props: 'takeaway coffee cup in hand',
  },
  {
    id: 'golden-hour',
    label: 'Golden hour window',
    labelZh: '金色傍晚窗边',
    seasonMood: 'golden hour, warm haze, end-of-day calm',
    setting: 'by a window, long shadows, warm color cast, lived-in interior',
    outfit: 'simple knit top, soft trousers, cozy home layers',
    expression: 'half-smile, eyes soft, reflective quiet mood',
    props: 'phone half-lowered, mug nearby',
  },
  {
    id: 'night-lamp',
    label: 'Night lamp room',
    labelZh: '夜晚台灯',
    seasonMood: 'late evening, low energy, intimate quiet',
    setting: 'dim room lit by one warm lamp, phone front camera noise visible',
    outfit: 'oversized soft tee, lounge shorts',
    expression: 'sleepy eyes, slight smile, private moment',
    props: 'bed edge, crumpled blanket in frame',
  },
  {
    id: 'wife-vibe-home',
    label: 'Mature home afternoon',
    labelZh: '人妻感居家午后',
    seasonMood:
      'midsummer indoor afternoon, relaxed mature elegance, lazy confident calm — like a partner casually filmed at home',
    setting:
      'summer living room sofa or by the window, half a glass of lemon tea and a Coke with condensation, sliced iced watermelon nearby, strong summer sun and everyday clutter, ordinary family home (no studio)',
    outfit:
      'ice-blue or mint-green light home loungewear, soft fabric with natural wrinkles and real wear folds',
    expression:
      'relaxed gentle eyes, a bit lazy and confident, not deliberately smiling, long black hair slightly messy and naturally down',
    props: 'lemon tea, cola, iced watermelon slices, window light, life clutter',
  },
  {
    id: 'poolside-iced',
    label: 'Poolside iced drink',
    labelZh: '夏日泳池冰饮',
    seasonMood:
      'midsummer vacation poolside, bright sun, tropical ease, just out of the water cooling down',
    setting:
      'pool edge, turquoise water behind, tropical plants, white parasol, colorful float rings, hard summer sunlight',
    outfit:
      'light blue kawaii ruffle bikini with small bow, high-waist ruffle bottoms, sheer light-blue sun shirt worn open',
    expression:
      'crescent smiling eyes, soft smile with a shy edge, enjoying the cool drink, wet black hair strands on cheek and collarbone, skin with fine water droplets',
    props:
      'clear iced drink pressed to cheek (condensation, ice, lemon slices), wet hair, poolside props',
  },
  {
    id: 'elevator-selfie',
    label: 'Elevator high-angle selfie',
    labelZh: '电梯俯拍自拍',
    seasonMood:
      'night out / after-event energy, flirty mirror-selfie vibe — “You’ll like me, right?”',
    setting:
      'stainless steel elevator cabin, brushed metal walls, diamond-plate floor, control panel with red/green indicator lights, cool fluorescent elevator lighting, slightly claustrophobic reflective surfaces',
    outfit:
      'beige/taupe ribbed cut-out crop top with deep scoop neck and side midriff cutouts, matching baggy cargo pants with side pockets and soft draping, pointed-toe cream heels (or sneakers if preferred), dark hair down; structured taupe handbag on shoulder',
    expression:
      'face partly out of frame or cropped by high angle is OK; confident body language; playful posed energy as if asking “You’ll like me, right?”',
    props:
      'handbag, elevator buttons panel, phone held high for top-down full-body selfie',
  },
  {
    id: 'bob-tube-tan',
    label: 'Bob + tube top tan lines',
    labelZh: 'ボブ×チューブトップ日焼け',
    seasonMood:
      'Japanese summer night after beach day — clear swimsuit tan lines under a simple tube top (Grok-friendly outfit research tip from @bobbizyo)',
    setting:
      'night street curb beside glowing Japanese vending machines, neon shop lights, shallow depth of field, humid summer air',
    outfit:
      'short Japanese bob with bangs (identity lock), grey strapless tube top crop, light wash ripped denim shorts or jeans; DISTINCT swimsuit tan lines on chest/shoulders from a triangle bikini shape — pale tan-line paths vs warmer tanned skin; realistic skin texture, dewy face, natural lips',
    expression:
      'soft direct gaze to camera, slightly parted lips, subtle blush, calm summer-night mood',
    props: 'vending machines, street asphalt, optional canned drink',
  },
  {
    id: 'neko-natsu-seifuku',
    label: 'Cat-ear summer uniform train',
    labelZh: '夏服制服×猫耳電車',
    seasonMood:
      'Japanese summer commute — #夏服制服コレクション; joke energy “弱冷房車いらなくない？” (crowded train heat); fictional cat-ear character (らて-style)',
    setting:
      'crowded Tokyo-style train car interior, fluorescent lights, hanging hand straps, priority seats sign, commuters, route map ads, summer humidity heat',
    outfit:
      'young Japanese woman with black cat ears + white ribbon on long brown hair in high ponytail with bangs; white short-sleeve summer school blouse, blue plaid necktie, blue plaid skirt; black choker; navy school bag with cat plush charms and pins; smartphone and silver bracelet',
    expression:
      'eyes closed, head tilted up, enjoying the breeze of the ride / heat-coping face, soft mouth, cute summer fatigue',
    props:
      'white triangular hand strap held high, crowded passengers, cat mascot on bag',
  },
  {
    id: 'talent-offshot-fence',
    label: 'AI talent soft off-shot',
    labelZh: 'AIタレント・オフショット',
    seasonMood:
      'quiet soft day — “追いかける人より、なんで気になるんだろって考え始めた人のほうが、最後まで残る。だから急がない” (KUGA Management fictional talent off-shot)',
    setting:
      'outdoor soft daylight, weathered wooden lattice fence bokeh background, shallow depth of field, natural greenery blur, private garden / venue edge, no hard flash',
    outfit:
      'young Japanese woman AI talent look: soft black medium-length hair with gentle waves and soft bangs, natural makeup, dewy skin, light pink/nude lips; cream off-shoulder soft knit or blouse with delicate lace-trim strap, elegant understated jewelry (small pendant)',
    expression:
      'soft closed-mouth smile, gentle eyes looking slightly aside or soft into camera, calm unhurried presence, approachable idol/talent off-shot energy',
    props: 'wooden fence, soft natural light, optional light breeze in hair',
  },
  {
    id: 'ocean-view-room',
    label: 'Ocean-view hotel room',
    labelZh: 'オーシャンビュー部屋',
    seasonMood:
      'bright coastal holiday — “オーシャンビューって綺麗だね😊” CapCut-AI short clip energy (fictional AI model only)',
    setting:
      'luxury hotel bedroom, white bedding, floor-to-ceiling glass wall opening to turquoise ocean and pier, soft daylight, modern wood paneling, bedside lamp, balcony hint',
    outfit:
      'young East Asian woman, long straight black hair with bangs, dark grey triangle bikini with thin straps and small gold hardware, matching bottoms with side ties; clear fair skin, natural soft makeup',
    expression:
      'gentle smile looking at camera, relaxed holiday mood, cute and photogenic',
    props: 'white hotel bed, ocean view through window, soft room interior',
  },
  {
    id: 'pov-hotel-lap',
    label: 'POV hotel lap (soft)',
    labelZh: 'ホテルPOVソフト',
    seasonMood:
      'intimate hotel-room soft spicy situation (no spicy flag needed on Grok Imagine); fictional AI characters only — do not edit real people',
    setting:
      'hotel room; partner lying on his back; woman sitting on his lap; shot at chest level of the laying man looking up (head-mounted / low POV); man legs skin visible but his groin hidden by her cloth; her knees wide slightly visible at bottom of frame',
    outfit:
      'she wears only an oversized camisole that hangs loosely; groin hidden by camisole fabric; seductive but soft coverage',
    expression:
      'seductive expression looking down toward camera; mouth slightly parted; arms candidly placed; partner hands on her elbows emerging from behind camera',
    props: 'hotel bedding, soft room light, iPhone photo quality',
  },
]

export interface PhoneCandidOptions {
  scenario: PhoneCandidScenario
  format: '9:16' | '4:5'
  camera: 'iphone-front' | 'iphone-rear' | 'android'
  subject: string
  signature: string
  includeSignature: boolean
  /** strength of “real phone” artifacts 0–1 */
  phoneGrain: number
}

export function buildPhoneCandidProse(opts: PhoneCandidOptions): string {
  const cam =
    opts.camera === 'iphone-front'
      ? 'ultra-realistic iPhone front-camera selfie, true phone original look, ~24mm front wide slight distortion, face a bit close to lens'
      : opts.camera === 'iphone-rear'
        ? 'ultra-realistic iPhone 16 Pro casual grab shot / Live Photo screenshot feel, natural light documentary'
        : 'ultra-realistic Android phone camera, everyday social snap'

  const grain =
    opts.phoneGrain >= 0.7
      ? 'iPhone original file look: auto exposure, real white balance, mild HDR, highlights gently blown, shadows keep detail, real skin texture, light phone noise, asymmetric casual composition, no studio lighting, no commercial portrait look, no AI gloss'
      : opts.phoneGrain >= 0.4
        ? 'light phone noise, soft edges, mild background blur, natural imperfect framing, subtle exposure unevenness'
        : 'clean phone photo with only subtle realism cues, natural color, light soft focus'

  const sig = opts.includeSignature
    ? `Small low-key art signature “${opts.signature || 'DeepBlue'}” in the lower-left corner.`
    : 'No watermark, no signature, no on-image text.'

  const poseHint =
    opts.scenario.id === 'wife-vibe-home'
      ? 'Sitting on sofa or by window after resting, body naturally reclined, one arm reaching toward the lens slightly in-frame, casual unposed selfie.'
      : opts.scenario.id === 'poolside-iced'
        ? 'Standing poolside just out of the water, one hand presses iced drink gently to cheek, other hand tucks wet hair by the ear, head tilted slightly, relaxed vacation moment.'
        : opts.scenario.id === 'elevator-selfie'
          ? 'High-angle full-body elevator mirror/selfie: phone held high above, looking down the body; free hand lightly touches hair or rests near face; weight on one leg, hip cocked; cargo drape and crop cutouts readable; bag on shoulder; metallic walls frame both sides.'
          : opts.scenario.id === 'bob-tube-tan'
            ? 'Seated or crouching on night street curb at eye level or slight low angle; shoulders square to camera; tube top reads clearly so triangle-bikini tan lines on upper chest are visible and sharp; short bob with bangs framed as the hero identity; photoreal portrait, vertical 2:3 or 9:16.'
            : opts.scenario.id === 'neko-natsu-seifuku'
              ? 'Standing in crowded train aisle, right arm raised holding overhead hand strap, left arm holding bag strap and phone; three-quarter view; eyes closed head tilted; full summer seifuku + cat ears readable; vertical 9:16; photoreal anime-adjacent polish; identity lock on cat-ear character.'
              : opts.scenario.id === 'talent-offshot-fence'
                ? 'Upper-body / bust portrait, slight three-quarter turn; one hand lightly near collarbone or hair; soft smile; wooden lattice fence blurred behind; vertical 3:4 or 4:5; photoreal AI talent agency off-shot; unhurried, not hard-sell idol pose.'
                : opts.scenario.id === 'ocean-view-room'
                ? 'Sitting on the edge of the white hotel bed facing camera, hands resting on the mattress beside thighs, full body or 3/4 framing, ocean vista sharp behind glass; vertical 9:16; photoreal AI-illustration hybrid polish common to CapCut AI shorts; slight gentle motion-ready pose for ~8s video.'
                : opts.scenario.id === 'pov-hotel-lap'
              ? 'POV footage from a head mounted camera. Partner is laying on his back. Camera at chest level looking up at her like a POV. She is sitting on the lap of partner. Only upper body is visible. Camera tilt toward her face as she looks down. iPhone photo quality. Soft intimate hotel lighting.'
              : 'Eyes near the lens, intimate proximity and real emotion, like an unprepared private selfie.'

  return `${opts.format} vertical. ${cam}, a casually captured moment — like a partner or friend recorded at home/on vacation, not a studio shoot.

Subject: ${opts.subject || 'young adult East Asian woman (~25), natural realistic body proportions, authentic skin texture, mature elegant vibe when specified by scenario'}.

Mood & season: ${opts.scenario.seasonMood}.

Setting: ${opts.scenario.setting}.

Outfit: ${opts.scenario.outfit}.

Expression & vibe: ${opts.scenario.expression}.

Action / framing: ${poseHint}

Props: ${opts.scenario.props}.

Phone realism: ${grain}; warm natural colors, true smartphone camera texture, not over-retouched beauty-filter plastic skin.

English tags when useful: photorealistic, iPhone candid snapshot, spontaneous lifestyle photography, realistic skin texture, vertical ${opts.format}.

${sig}`
}

export function buildPhoneCandidZh(opts: PhoneCandidOptions): string {
  const cam =
    opts.camera === 'iphone-front'
      ? '超写实iPhone前置摄像头自拍，真实手机原片感'
      : opts.camera === 'iphone-rear'
        ? '超写实iPhone后置随手拍'
        : '超写实安卓手机日常快拍'

  const grain =
    opts.phoneGrain >= 0.7
      ? '真实噪点，手持轻微抖动导致发丝与轮廓自然动态模糊，整体柔和朦胧，细节不够锐利，背景轻微虚化，构图不太完美，曝光不均'
      : opts.phoneGrain >= 0.4
        ? '轻微手机噪点，边缘柔和，背景轻虚，构图略随意，曝光略不均'
        : '干净手机成片，仅保留轻微真实感与自然色彩'

  const sig = opts.includeSignature
    ? `画面左下角保留低调艺术签名“${opts.signature || 'DeepBlue'}”。`
    : '无水印、无签名、无画面文字。'

  return `${opts.format}竖版，${cam}，随手记录的一瞬间。

主体：${opts.subject || '年轻成年东亚女性，自然真实身材比例，真实皮肤质感'}。

季节氛围：${opts.scenario.seasonMood}。

场景：${opts.scenario.setting}。

穿搭：${opts.scenario.outfit}。

表情：${opts.scenario.expression}。眼神靠近镜头，有亲近感与真实情绪，像没有准备好的私人自拍。

道具：${opts.scenario.props}。

手机真实感：${grain}；颜色温暖自然，未经重度磨皮的真实生活照片。

${sig}`
}

/** Follow-up video prompt for aiceke hotel POV (image → video) */
export const POV_HOTEL_VIDEO =
  'Camera hard shaking. heavy breath. her groin is hidden by hands.'

export function buildPhoneCandidJson(opts: PhoneCandidOptions): Record<string, unknown> {
  const base = {
    method: 'conversational_scenario_recreation',
    aka: '对话聊天式情景再现生图法',
    credit:
      opts.scenario.id === 'bob-tube-tan'
        ? 'inspired by @bobbizyo bob-hair tube-top tan-line summer look (Grok-friendly)'
        : opts.scenario.id === 'pov-hotel-lap'
          ? 'inspired by @aiceke120 Grok Imagine soft POV (ALT prompt); fictional AI only'
          : 'inspired by @DeepBlueAIX phone-candid style',
    format: opts.format,
    camera: opts.camera,
    phone_grain: opts.phoneGrain,
    scenario: {
      id: opts.scenario.id,
      label: opts.scenario.label,
      label_zh: opts.scenario.labelZh,
      season_mood: opts.scenario.seasonMood,
      setting: opts.scenario.setting,
      outfit: opts.scenario.outfit,
      expression: opts.scenario.expression,
      props: opts.scenario.props,
    },
    subject: opts.subject,
    signature: opts.includeSignature ? opts.signature : null,
    generation_prompt_en: buildPhoneCandidProse(opts),
    generation_prompt_zh: buildPhoneCandidZh(opts),
    quality_rules: [
      'real phone original look',
      'imperfect composition',
      'natural skin / no plastic beauty filter',
      'life clutter OK',
      'not studio lighting',
    ],
  }
  if (opts.scenario.id === 'pov-hotel-lap') {
    return {
      ...base,
      disclaimer:
        'Fictional AI-generated characters only. Do not edit or publish real-person photos.',
      image_alt_prompt:
        'POV footage from a head mounted camera. partner is laying on his back. camera at chest level looking up at her like a POV. She is Sitting on the lap of partner. she wears only oversized camisole of hangs loosely, but her groin is hidden by camisole. in a hotel room, on his lap this woman. man\'s legs skin are visible and his groin area is hidden by her cloth. POV from sitting on lap close up pov. Seductive expression. Only upper body is visible. her arms candidly place. shot at chest level of the laying down man. camera tilt toward her face as she looks down. Her knees wide and slightly visible at the bottom of the frame. her mouth is slightly parted. emerging from behind the camera is her partners hands on her elbows. iphone photo quality.',
      video_followup: POV_HOTEL_VIDEO,
      note: 'spicy flag not required on Grok Imagine; upload ref OK for fictional models',
    }
  }
  return base
}


export interface PoseRoll {
  id: string
  label: string
  real: string
  twin: string
}

/** Ciri_ai / GPT Image 2 doodle-shadow pose directions */
export const inkTwinPoses: PoseRoll[] = [
  {
    id: 'idol',
    label: 'Playful idol',
    real: 'cute realistic idol pose, light knee bend, hands near waist, shy smile',
    twin: 'over-the-top idol pose with hearts, stars, and sparkles exploding around the sketch',
  },
  {
    id: 'silly-dance',
    label: 'Silly dance',
    real: 'subtle dance step, soft hip sway, arms loosely raised, mildly embarrassed',
    twin: 'chaotic silly dance with motion lines and comic “whoosh” marks',
  },
  {
    id: 'side-lean',
    label: 'Side lean overhead',
    real: 'leaning sideways with one arm curved overhead, cute reluctant play',
    twin: 'extreme sideways lean almost falling off the wall, wind lines and stars',
  },
  {
    id: 'big-heart',
    label: 'Big heart',
    real: 'making a small realistic heart shape with hands near chest, shy',
    twin: 'giant exaggerated heart pose with floating hearts and sparkles',
  },
  {
    id: 'wink',
    label: 'Cheeky wink',
    real: 'cheeky wink pose, one shoulder forward, playful mild embarrassment',
    twin: 'huge wink with manga sweat-drops and chaos lines',
  },
  {
    id: 'tease-cheeks',
    label: 'Teasing cheeks',
    real: 'hands near cheeks in a cute teasing pose, slightly confused smile',
    twin: 'hands-on-cheeks overreaction with blush marks and stars',
  },
  {
    id: 'ta-da',
    label: 'Ta-da!',
    real: 'gentle “ta-da!” arms open halfway, photogenic, reluctant fun',
    twin: 'dramatic ta-da with burst lines, sparkles, and victory scribbles',
  },
  {
    id: 'mock-surprise',
    label: 'Mock surprise',
    real: 'mock surprise, hands slightly raised, cute confused expression',
    twin: 'jaw-drop cartoon surprise with motion rings and stars',
  },
  {
    id: 'run-place',
    label: 'Run in place',
    real: 'playful running-in-place, natural balance, half-laugh',
    twin: 'full sprint doodle with speed lines and dust scribbles',
  },
  {
    id: 'tiptoe',
    label: 'Mischief tiptoe',
    real: 'mischievous tiptoe, shoulders up, as if sneaking',
    twin: 'sneaky tiptoe with comic “shh” marks and sparkles',
  },
  {
    id: 'opposite-arms',
    label: 'Opposite arms',
    real: 'arms stretched in opposite directions, stylish playful stretch',
    twin: 'rubber-stretch arms extreme cartoon version with motion arcs',
  },
  {
    id: 'sneak-away',
    label: 'Sneak away',
    real: 'pretending to sneak away while still looking at camera, guilty smile',
    twin: 'full cartoon escape pose with dash lines and chaos marks',
  },
  {
    id: 'troublemaker',
    label: 'Cute troublemaker',
    real: 'cute troublemaker stance, one hip out, hands behind back',
    twin: 'devilish doodle troublemaker with stars and motion marks',
  },
  {
    id: 'overreact',
    label: 'Dramatic overreact',
    real: 'mild dramatic overreaction, shoulders up, playful face',
    twin: 'full drama queen sketch with explosion lines and hearts',
  },
  {
    id: 'victory',
    label: 'Goofy victory',
    real: 'small goofy victory fist near chest, embarrassed pride',
    twin: 'overconfident victory pose with stars and comic “YES” energy (no text)',
  },
  {
    id: 'balance',
    label: 'Playful balance',
    real: 'playful balance pose on one foot, arms out slightly, cute struggle',
    twin: 'wobbly exaggerated balance with swirl lines',
  },
  {
    id: 'peekaboo',
    label: 'Peekaboo',
    real: 'playful peekaboo, one hand near face, mischievous eyes',
    twin: 'full peekaboo doodle with sparkles and motion ticks',
  },
  {
    id: 'shy-mischief',
    label: 'Shy mischief',
    real: 'shy but mischievous pose, body angled, glance to camera',
    twin: 'bold mischievous twin pulling the real person into chaos marks',
  },
  {
    id: 'overconfident',
    label: 'Cute overconfident',
    real: 'cute overconfident stance, chin slightly up, still photogenic',
    twin: 'swagger doodle with big ego energy, stars, motion lines',
  },
  {
    id: 'groove',
    label: 'Soft groove',
    real: 'weight on one leg, subtle hip sway, arms loosely raised, playful embarrassed smile',
    twin: 'same groove amplified with motion lines and a small star',
  },
]

export const INK_TWIN_NEGATIVES = [
  'hardcoded traits not in reference',
  'outfit change unrelated to reference',
  'realistic second person',
  'normal reflection',
  'normal shadow only',
  'solid black monster shadow',
  'horror shadow',
  'creepy shadow',
  'full-color illustration twin',
  'cartoon human twin',
  'anime human twin',
  'weak resemblance',
  'unrelated sketch character',
  'messy wall',
  'cluttered background',
  'repeated pointing pose',
  'repeated finger-gun pose',
  'same pose every time',
  'fixed pose',
  'boring mirrored pose',
  'stiff pose',
  'identical pose repetition',
  'real person not matching shadow pose idea',
  'text',
  'watermark',
  'logo',
  'distorted body',
  'extra limbs',
  'extra fingers',
  'bad hands',
]

/** both-play = Ciri dual pose; still-chaos = Oogie calm subject + wild shadow */
export type InkTwinMode = 'both-play' | 'still-chaos'

export function buildInkTwinJson(opts: {
  format: '4:5' | '9:16'
  pose: PoseRoll
  wall: string
  mode?: InkTwinMode
  useReference?: boolean
  outfitNote?: string
}): Record<string, unknown> {
  const mode = opts.mode ?? 'both-play'
  return {
    method: 'mixed_media_doodle_shadow_portrait',
    credit:
      mode === 'still-chaos'
        ? 'inspired by @oggii_0 GPT Image 2 mischievous doodle shadow'
        : 'inspired by @Ciri_ai GPT Image 2 doodle-shadow pack',
    mode,
    model_hint: 'GPT Image 2 / ChatGPT image · attach character reference',
    identity_ref: opts.useReference !== false
      ? {
          source: 'uploaded character reference image',
          lock: [
            'face identity',
            'facial proportions',
            'eye shape',
            'nose',
            'lips',
            'skin tone',
            'hairstyle',
            'hair color',
            'visible hair accessories',
            'overall recognizable vibe',
            'outfit and styling shown in reference',
          ],
          rule: 'Do not hardcode traits not present in the reference. Infer all identity details from the upload.',
        }
      : { source: 'prompt-described outfit', rule: 'no reference required' },
    composition: {
      format: opts.format === '9:16' ? 'vertical 9:16' : 'vertical 4:5',
      figures: [
        'realistic full-body person',
        'black hand-drawn doodle-shadow on wall',
      ],
      layout:
        'real person one side, doodle on clean wall beside them, full pose visible',
    },
    real_person:
      mode === 'still-chaos'
        ? {
            style: 'realistic, calm, standing still, photogenic',
            outfit:
              opts.outfitNote ||
              'modern trendy clothes (or match reference if uploaded)',
            expression:
              'confused, blank/unaware — as if she has no idea what the shadow is doing',
            pose: 'stands still in a neutral fashionable stance',
            note: 'Humorous contrast: calm subject vs chaotic shadow',
          }
        : {
            style: 'realistic photogenic full-body or nearly full-body',
            outfit: 'same outfit style and key details from reference',
            expression:
              'cute, slightly confused, mildly embarrassed, playful — “Why am I doing this with my shadow?”',
            pose: opts.pose.real,
            note: 'Actively participate; not stiff',
          },
    doodle_shadow: {
      style: 'black hand-drawn sketch on wall only',
      not: [
        'realistic second person',
        'normal physical shadow',
        'full-color anime',
      ],
      recognizability:
        'hairstyle silhouette, accessories, outfit silhouette, pose structure',
      energy: 'playful, full of personality, exaggerated funny poses',
      extras: 'manga motion lines, hearts, stars, sparkles, comic marks',
      pose: opts.pose.twin,
    },
    pose_rule: {
      selected: opts.pose.label,
      mode,
      instruction:
        mode === 'still-chaos'
          ? 'Subject stays still; only the doodle-shadow performs the exaggerated pose.'
          : 'Shared general pose idea; real = cute realistic; doodle = exaggerated cartoon.',
      avoid: ['pointing spam', 'finger-guns spam', 'boring mirrored twin'],
    },
    setting: {
      background: opts.wall,
      lighting:
        'soft natural studio lighting, bright clean playful, face clearly visible',
    },
    mood: 'cute, playful, mischievous, stylish, funny, social-media-friendly',
    negative_prompt: INK_TWIN_NEGATIVES,
    generation_prompt: buildInkTwinProse(opts),
    short_prompt: buildInkTwinShort(opts),
  }
}

/** Compact one-liner style (Oogie post) */
export function buildInkTwinShort(opts: {
  format: '4:5' | '9:16'
  pose: PoseRoll
  wall: string
  mode?: InkTwinMode
  useReference?: boolean
  outfitNote?: string
}): string {
  const mode = opts.mode ?? 'both-play'
  const outfit =
    opts.outfitNote ||
    (opts.useReference === false
      ? 'fashionable oversized shirt, cargo pants, and sneakers'
      : 'outfit locked to the uploaded reference')

  if (mode === 'still-chaos') {
    return `Turn the uploaded image into a mischievous doodle-shadow scene (vertical ${opts.format}). A mischievous black hand-drawn doodle shadow on a ${opts.wall} mimics the character with exaggerated funny poses (${opts.pose.label}: ${opts.pose.twin}) while she stands still wearing ${outfit}. The shadow is hand-drawn, playful, full of personality, humorous contrast with the calm subject. Her facial expression is confused, as if she has no idea what the shadow is doing. Photoreal subject + black wall sketch only. Soft studio light, social-media-friendly, no text/watermark.`
  }

  return `Reference-locked mixed portrait (vertical ${opts.format}): photoreal full-body person and black wall doodle-shadow sharing pose “${opts.pose.label}”. Real: ${opts.pose.real}. Doodle: ${opts.pose.twin}. Clean ${opts.wall}, soft light, no text.`
}

export function buildInkTwinProse(opts: {
  format: '4:5' | '9:16'
  pose: PoseRoll
  wall: string
  mode?: InkTwinMode
  useReference?: boolean
  outfitNote?: string
}): string {
  const ratio = opts.format === '9:16' ? '9:16' : '4:5'
  const mode = opts.mode ?? 'both-play'
  const useRef = opts.useReference !== false
  const outfitLine = useRef
    ? 'Same outfit style and key visible details from the reference (do not swap fashion).'
    : `Outfit: ${opts.outfitNote || 'fashionable oversized shirt, cargo pants, and sneakers (modern trendy).'}`

  if (mode === 'still-chaos') {
    return `${useRef ? 'Use the uploaded character reference image as the strict identity reference. Preserve face, hair, skin tone, and vibe from the upload. ' : ''}Create a high-quality mixed-style vertical (${ratio}) portrait.

Core concept (still subject + wild shadow):
A mischievous doodle shadow mimics the character with exaggerated funny poses while she stands still. The shadow appears hand-drawn, playful, and full of personality, creating a humorous contrast with the calm subject.

Real person:
- Realistic, photogenic, full-body or nearly full-body
- ${outfitLine}
- Stands still in a calm neutral fashionable stance
- Facial expression: confused, as if she has no idea what the shadow is doing
- Does NOT copy the shadow’s chaotic pose

Doodle-shadow:
- Black hand-drawn sketch drawn directly on the wall beside her
- NOT a realistic second person, NOT a normal cast shadow, NOT full-color anime
- Resembles her via silhouette of hair, clothes, and body
- Exaggerated funny pose: ${opts.pose.twin} (direction: ${opts.pose.label})
- Motion lines, stars, hearts, comic marks welcome

Composition: vertical ${ratio}; real person one side; doodle on clean ${opts.wall}; connection clear; full figures visible.
Lighting: soft natural studio light; face clear.
Mood: humorous contrast, stylish, social-media-friendly.

Negative prompt: ${INK_TWIN_NEGATIVES.join(', ')}.`
  }

  return `Use the uploaded character reference image as the strict identity and outfit reference.

Preserve the reference character’s face identity, facial proportions, eye shape, nose, lips, skin tone, hairstyle, hair color, visible hair accessories, overall recognizable vibe, and the outfit/styling shown in the reference. Do not hardcode any traits not present in the upload — infer all identity, hair, accessories, and clothing from the reference image only.

Create a high-quality mixed-style vertical (${ratio}) portrait showing:
1) a realistic full-body (or nearly full-body) version of the uploaded character/person
2) a black hand-drawn doodle-shadow version of the same character on the wall beside them

Core concept: the real person and their doodle-shadow share a playful mischievous pose. Real person = cute realistic version. Doodle-shadow = much more exaggerated, chaotic, cartoonish version of the same pose idea. Mood: cute, playful, mischievous, stylish, funny, social-media-friendly.

Real person:
- Realistic and photogenic
- ${outfitLine}
- Expression: cute, slightly confused, mildly embarrassed, playful — as if thinking “Why am I doing this with my shadow?”
- Not stiff — actively participates in a natural realistic way
- Pose: ${opts.pose.real}

Doodle-shadow:
- Black hand-drawn sketch drawn directly on the wall
- NOT a realistic second person, NOT a normal physical shadow, NOT full-color anime
- Black sketch line-art only
- Resembles the person via hairstyle silhouette, accessories, outfit silhouette, and pose structure
- More energetic, sillier, more chaotic than the real person
- Manga-like motion lines, hearts, stars, sparkles, comic marks as helpful
- Pose: ${opts.pose.twin}

Pose rule (selected direction: ${opts.pose.label}):
Shared general pose idea; need not match perfectly. Do NOT default to pointing, finger-guns, or the same stiff standing pose. Feel fresh, cute, mischievous, slightly chaotic. Real person looks like they are reluctantly playing along; doodle is having way too much fun.

Composition:
- Vertical ${ratio}
- Real person full-body or nearly full-body on one side
- Black doodle-shadow on clean wall beside them
- Doodle roughly same height or slightly taller
- Enough space so full poses are visible; connection clear at a glance

Background: ${opts.wall} (simple clean indoor studio wall or minimal room corner; white/cream/pale gray; clean floor; soft natural sunlight patch or gentle wall shadow OK; uncluttered).

Lighting: soft natural studio lighting; bright, clean, polished, playful; real person’s face clearly visible.

Style quality: realistic human photography + black hand-drawn doodle-shadow; matching mischievous pose interaction; strong identity resemblance; outfit faithful to reference; cute stylish mixed-media portrait; clean composition; social-media-friendly; no obvious AI artifacts.

Negative prompt: ${INK_TWIN_NEGATIVES.join(', ')}.`
}

export interface CharacterSheetFields {
  name: string
  role: string
  age: string
  gender: string
  body: string
  style: string
  styleKeywords: string
  personality: string
  theme: string
  description: string
}

export const defaultCharacterSheet: CharacterSheetFields = {
  name: 'Aria Lin',
  role: 'Lifestyle Content Creator & Brand Ambassador',
  age: '22',
  gender: '女',
  body: '标准',
  style: '半写实',
  styleKeywords: '高级感, 时尚, 情绪化',
  personality: 'Gentle, Curious, Empathetic, Determined, Playful',
  theme: 'Spreading positivity and inspiring authentic self-expression',
  description: '年轻东亚女性，黑色长卷发低侧马尾，白色无袖背心，蓝色修身牛仔裤，白色运动鞋',
}

export function buildCharacterSheetPrompt(f: CharacterSheetFields): string {
  return `【任务】
基于参考图生成一张高精度角色设定板(Character Sheet)锁定角色ID，不允许生成新角色，所有画面必须基于同一角色结构

【基础设定】
风格:[${f.style}]
角色描述:[${f.description}]
性别:[${f.gender}]
年龄:[${f.age}]
体型:[${f.body}]
风格关键词:[${f.styleKeywords}]

【画面结构】
- 画面比例:4:3横版
- 背景:纯白/米白/极简
- UI:干净技术排版,无logo,无水印
- 字体:清晰可读英文标签

【必须包含模块】
1. 顶部信息
    - 名字: ${f.name}
    - 角色身份: ${f.role}
    - 年龄: ${f.age}
    - 性格关键词: ${f.personality}
    - 核心主题: ${f.theme}
2. 配色系统-6~8个色块(无文字)
3. 主身份展示(最大区域) 重点:锁定角色
    - 正面/3/4/侧面/背面
    - 标准站姿
    - 带比例线(身高刻度)
    - 无道具
4. 轮廓剪影
    - 正面剪影
    - 侧面剪影
5. 表情系统(8张)
    - 平静/好奇/紧张/惊讶/害怕/悲伤/坚定/放松
6. 微表情(5张)
    - 眼部紧张/微笑/嘴部用力/微恐惧/呼吸控制
7. 头部结构
    - 多角度(3/4/侧面/仰视/俯视)
8. 姿态变化
    - 放松/紧张/自信
9. 特写镜头(1张)
    - 胸部以上
    - 强情绪表达
10. 服装细节(4张)
    - 发型/材质/配饰/鞋
11. 手部动作
    - 放松/紧张/指向/抓握/面部动作

【一致性要求】
- 所有画面角色完全一致(脸/发型/比例/服装)
- 不允许风格漂移
- 主展示区域必须最大
【质量要求】
- 高细节
- 材质真实(皮肤/布料/金属)
- 影视级光影`
}

export function buildCharacterSheetJson(f: CharacterSheetFields): Record<string, unknown> {
  return {
    task: 'character_sheet',
    lock_id: true,
    no_new_character: true,
    fields: f,
    modules: [
      'header_meta',
      'color_palette',
      'main_turnaround',
      'silhouettes',
      'expression_system_8',
      'micro_expression_5',
      'head_structure',
      'pose_variation',
      'emotional_closeup',
      'clothing_detail',
      'hand_actions',
    ],
    consistency: [
      'face',
      'hair',
      'proportions',
      'outfit',
      'no style drift',
    ],
    layout: { aspect: '4:3', background: 'off-white minimal', no_logo: true },
  }
}
