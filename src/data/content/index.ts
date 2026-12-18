import type { UnitContent } from '../types'
import { U1 } from './u1'
import { U2 } from './u2'
import { U3 } from './u3'
import { U4 } from './u4'
import { U5 } from './u5'
import { U6 } from './u6'
import { U7 } from './u7'
import { U8 } from './u8'
import { U9 } from './u9'
import { U10 } from './u10'
import { X1 } from './x1'
import { X2 } from './x2'
import { X3 } from './x3'
import { X4 } from './x4'

import { UNITS } from '../units'
import { applyPacks } from '@/lib/packs'

export const CONTENT: Record<number, UnitContent> = { 1: U1, 2: U2, 3: U3, 4: U4, 5: U5, 6: U6, 7: U7, 8: U8, 9: U9, 10: U10, 91: X1, 92: X2, 93: X3, 94: X4 }
// Nachgeladene Inhaltspakete einmischen, bevor irgendetwas die Inhalte liest
applyPacks(CONTENT, UNITS)
export const getContent = (n: number): UnitContent | undefined => CONTENT[n]
