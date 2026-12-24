/** @file privacyScopes.test.ts @description 主导航路径到隐私栏目的映射，确保密码门只覆盖被选中的栏目。 */
import { describe, expect, it } from 'vitest'
import { privacyScopeForPath, privacyScopeOptions } from '../../app/features/privacy/scopes'

describe('privacyScopeForPath', () => {
  it('把首页与文章、分类、标签、搜索归入 home', () => {
    expect(privacyScopeForPath('/')).toBe('home')
    expect(privacyScopeForPath('/articles/hello/')).toBe('home')
    expect(privacyScopeForPath('/categories/vue')).toBe('home')
    expect(privacyScopeForPath('/tags/nuxt')).toBe('home')
    expect(privacyScopeForPath('/search')).toBe('home')
  })

  it('朋友圈与忆梦共用 moments，相册及子路径归入 albums', () => {
    expect(privacyScopeForPath('/moments')).toBe('moments')
    expect(privacyScopeForPath('/dreams/123')).toBe('moments')
    expect(privacyScopeForPath('/albums/trip')).toBe('albums')
  })

  it('按一级路径匹配其余主导航，未匹配时保持公开', () => {
    expect(privacyScopeForPath('/archive/2026')).toBe('archive')
    expect(privacyScopeForPath('/projects/')).toBe('projects')
    expect(privacyScopeForPath('/about')).toBe('about')
    expect(privacyScopeForPath('/unknown')).toBeNull()
    expect(privacyScopeForPath('/articles-extra')).toBeNull()
  })

  it('栏目选项覆盖全部内置主导航且不重复', () => {
    const values = privacyScopeOptions.map((option) => option.value)
    expect(new Set(values).size).toBe(values.length)
    expect(values).toContain('moments')
    expect(values).toContain('albums')
    expect(values).toContain('about')
  })
})
