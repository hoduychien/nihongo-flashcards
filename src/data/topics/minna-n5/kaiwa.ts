import type { KaiwaDialogue } from '../../../types/vocab'
import { KAIWA_01_13 } from './kaiwa-01-13'
import { KAIWA_14_25 } from './kaiwa-14-25'

export const MINNA_N5_KAIWA: Record<number, KaiwaDialogue> = {
  ...KAIWA_01_13,
  ...KAIWA_14_25,
}
