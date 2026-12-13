/** @file gridReveal.test.ts @description 网格加载态的分裂树、进度曲线与取样降级回归 */
import { describe, expect, it } from 'vitest'
import { buildGridTree, clamp01, gridSelfPaced, smoothstep, GRID_HOLD, GRID_WAIT_CAP } from '../../app/utils/gridRevealTree'

interface TreeNode {
  kids: TreeNode[] | null
}

function countLeaves(node: TreeNode): number {
  return node.kids ? node.kids.reduce((sum, kid) => sum + countLeaves(kid), 0) : 1
}

describe('网格分裂树', () => {
  it('按目标格数成倍分裂，每个父格都有两个子格', () => {
    const tree = buildGridTree(1.5, 40)
    expect(tree.branches).toHaveLength(39)
    expect(countLeaves(tree.root)).toBe(40)
    for (const cell of tree.branches) {
      expect(cell.kids).not.toBeNull()
      expect(cell.kids?.[0].parent).toBe(cell)
      expect(cell.kids?.[1].parent).toBe(cell)
    }
  })

  it('两个子格拼回父格，尺寸随分裂变小', () => {
    const tree = buildGridTree(0.75, 64)
    for (const cell of tree.branches) {
      const [a, b] = cell.kids ?? []
      expect(Math.min(a.x, b.x)).toBeCloseTo(cell.x, 6)
      expect(Math.min(a.y, b.y)).toBeCloseTo(cell.y, 6)
      expect(Math.max(a.x + a.w, b.x + b.w)).toBeCloseTo(cell.x + cell.w, 6)
      expect(Math.max(a.y + a.h, b.y + b.h)).toBeCloseTo(cell.y + cell.h, 6)
      expect(a.w * a.h).toBeLessThan(cell.w * cell.h)
      expect(b.w * b.h).toBeLessThan(cell.w * cell.h)
    }
  })

  it('分裂时间从 0 之前铺到 0.92，开局几格先分开', () => {
    const tree = buildGridTree(1, 30)
    const sorted = tree.branches.map((cell) => cell.splitAt).sort((a, b) => a - b)
    expect(sorted[0]).toBeLessThan(0)
    expect(sorted.at(-1)).toBeGreaterThan(0.8)
    expect(sorted.at(-1)).toBeLessThanOrEqual(0.92)
  })
})

describe('进度曲线', () => {
  it('自走进度单调递增且永远到不了 1，等待期被上限压住', () => {
    const samples = [0, 200, 800, 2000, 6000, 60000].map((ms) => gridSelfPaced(ms, 1600))
    for (let i = 1; i < samples.length; i += 1) expect(samples[i]).toBeGreaterThan(samples[i - 1])
    expect(samples.at(-1)).toBeLessThanOrEqual(GRID_HOLD)
    expect(GRID_WAIT_CAP).toBeLessThan(GRID_HOLD)
    expect(gridSelfPaced(100, 0)).toBeLessThanOrEqual(GRID_HOLD)
  })

  it('取样与留缝用的平滑函数在端点保持稳定', () => {
    expect(clamp01(-1)).toBe(0)
    expect(clamp01(2)).toBe(1)
    expect(smoothstep(0, 1, -0.5)).toBe(0)
    expect(smoothstep(0, 1, 1.5)).toBe(1)
    expect(smoothstep(0, 1, 0.5)).toBeCloseTo(0.5, 6)
  })
})
