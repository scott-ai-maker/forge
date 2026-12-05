export type GoalCode = 'STR' | 'FAT' | 'JNT' | 'ATH' | 'CON'
export type LevelCode = 'BEG' | 'INT' | 'ADV'
export type EquipmentCode = 'COMM' | 'HOME' | 'GRG' | 'APT' | 'BW'

export type EdgeProgramCategory =
  | 'Beginners'
  | 'General Fitness'
  | 'Interval Training'
  | 'Lifestyle'
  | 'Maximal Strength'
  | 'Muscle Gain'
  | 'Power'
  | 'Stabilization Endurance'

export interface EdgeProgramRecommendation {
  goalCode: GoalCode
  levelCode: LevelCode
  equipmentCode: EquipmentCode
  targetProgramName: string
  edgeCategory: EdgeProgramCategory
  isLiveInEdge: boolean
  recommendedBaseProgram: string
  templateDocPath: string
  hasInjuryFlag: boolean
  actionSummary: string
}

const GOAL_META: Record<string, { code: GoalCode; doc: string }> = {
  'Strength & Muscle': { code: 'STR', doc: 'docs/nasm-edge-templates/01-strength-and-muscle.md' },
  'Fat Loss & Conditioning': { code: 'FAT', doc: 'docs/nasm-edge-templates/02-fat-loss-and-conditioning.md' },
  'Joint-Friendly Longevity': { code: 'JNT', doc: 'docs/nasm-edge-templates/03-joint-friendly-longevity.md' },
  'Athletic Performance': { code: 'ATH', doc: 'docs/nasm-edge-templates/04-athletic-performance.md' },
  'Consistent Routine': { code: 'CON', doc: 'docs/nasm-edge-templates/05-consistent-routine.md' },
}

const LEVEL_CODE_MAP: Record<string, LevelCode> = {
  Beginner: 'BEG',
  Intermediate: 'INT',
  Advanced: 'ADV',
}

const EQUIPMENT_CODE_MAP: Record<string, EquipmentCode> = {
  'Commercial Gym': 'COMM',
  'Home Dumbbells & Bench': 'HOME',
  'Garage Barbell Setup': 'GRG',
  'Apartment / Hotel Gym': 'APT',
  'Bodyweight Only': 'BW',
}

interface TrackSpec {
  scheduleTag: string
  category: EdgeProgramCategory
  liveEquipment: readonly EquipmentCode[]
}

const TRACK_SPECS: Record<`${GoalCode}|${LevelCode}`, TrackSpec> = {
  'STR|BEG': { scheduleTag: '3d (OPT P1)', category: 'Beginners', liveEquipment: ['APT'] },
  'STR|INT': { scheduleTag: '4d (OPT P2-3)', category: 'Muscle Gain', liveEquipment: ['COMM', 'HOME'] },
  'STR|ADV': { scheduleTag: '4d (OPT P3-4)', category: 'Maximal Strength', liveEquipment: ['GRG'] },
  'FAT|BEG': { scheduleTag: '3d (OPT P1)', category: 'General Fitness', liveEquipment: ['HOME'] },
  'FAT|INT': { scheduleTag: '4d (OPT P2)', category: 'Interval Training', liveEquipment: ['COMM'] },
  'FAT|ADV': { scheduleTag: '4d (OPT P2-3)', category: 'Interval Training', liveEquipment: ['GRG'] },
  'JNT|BEG': { scheduleTag: '3d (OPT P1+CES)', category: 'Stabilization Endurance', liveEquipment: ['HOME'] },
  'JNT|INT': { scheduleTag: '3d (OPT P1-2)', category: 'Lifestyle', liveEquipment: ['COMM'] },
  'JNT|ADV': { scheduleTag: '4d (OPT P2-3)', category: 'General Fitness', liveEquipment: ['COMM'] },
  'ATH|BEG': { scheduleTag: '3d (OPT P1)', category: 'Stabilization Endurance', liveEquipment: ['COMM'] },
  'ATH|INT': { scheduleTag: '4d (OPT P2+SAQ)', category: 'Interval Training', liveEquipment: ['COMM', 'HOME'] },
  'ATH|ADV': { scheduleTag: '4d (OPT P4-5)', category: 'Power', liveEquipment: ['COMM'] },
  'CON|BEG': { scheduleTag: '3d (OPT P1)', category: 'Beginners', liveEquipment: ['HOME', 'BW'] },
  'CON|INT': { scheduleTag: '3d (OPT P1-2)', category: 'Lifestyle', liveEquipment: ['APT'] },
  'CON|ADV': { scheduleTag: '3d (OPT P2-3)', category: 'General Fitness', liveEquipment: ['GRG'] },
}

const EQUIPMENT_SWAP_PREFERENCE: Record<EquipmentCode, readonly EquipmentCode[]> = {
  COMM: ['COMM', 'GRG', 'APT', 'HOME', 'BW'],
  HOME: ['HOME', 'APT', 'COMM', 'BW', 'GRG'],
  GRG: ['GRG', 'COMM', 'HOME', 'APT', 'BW'],
  APT: ['APT', 'HOME', 'COMM', 'GRG', 'BW'],
  BW: ['BW', 'HOME', 'APT', 'COMM', 'GRG'],
}

function formatProgramName(
  goalCode: GoalCode,
  levelCode: LevelCode,
  equipmentCode: EquipmentCode,
  scheduleTag: string
): string {
  return `FA | ${goalCode} | ${levelCode} | ${equipmentCode} | ${scheduleTag}`
}

export function hasReportedInjuries(injuries: string): boolean {
  const normalized = injuries.trim().toLowerCase()
  if (!normalized) return false
  return !['none', 'none reported', 'n/a', 'na', 'no', 'nil'].includes(normalized)
}

export function resolveNasmEdgeRecommendation(input: {
  goal: string
  experienceLevel: string
  equipment: string
  injuries?: string
}): EdgeProgramRecommendation | null {
  const goalMeta = GOAL_META[input.goal]
  const levelCode = LEVEL_CODE_MAP[input.experienceLevel]
  const equipmentCode = EQUIPMENT_CODE_MAP[input.equipment]

  if (!goalMeta || !levelCode || !equipmentCode) {
    return null
  }

  const spec = TRACK_SPECS[`${goalMeta.code}|${levelCode}`]
  const targetProgramName = formatProgramName(goalMeta.code, levelCode, equipmentCode, spec.scheduleTag)
  const isLiveInEdge = spec.liveEquipment.includes(equipmentCode)

  const preferredOrder = EQUIPMENT_SWAP_PREFERENCE[equipmentCode]
  const closestLiveEquip =
    preferredOrder.find(candidate => spec.liveEquipment.includes(candidate)) ?? spec.liveEquipment[0]
  const recommendedBaseProgram = formatProgramName(goalMeta.code, levelCode, closestLiveEquip, spec.scheduleTag)

  const hasInjuryFlag = hasReportedInjuries(input.injuries ?? '')

  const actionSummary = isLiveInEdge
    ? `READY IN MY PROGRAMS — Schedule "${targetProgramName}" directly in NASM Edge (Category: ${spec.category}).`
    : `SWAP FROM LIVE BASE — Duplicate "${recommendedBaseProgram}" and swap to the ${equipmentCode} column in ${goalMeta.doc} (Category: ${spec.category}).`

  return {
    goalCode: goalMeta.code,
    levelCode,
    equipmentCode,
    targetProgramName,
    edgeCategory: spec.category,
    isLiveInEdge,
    recommendedBaseProgram,
    templateDocPath: goalMeta.doc,
    hasInjuryFlag,
    actionSummary,
  }
}
