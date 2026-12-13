/** @file iconImage.test.ts @description ICO 图标识别的纯函数回归：按文件名或 MIME 判定，转换后改成 PNG 名称 */
import { describe, expect, it } from 'vitest'
import { icoPngName, isIcoFile } from '../../app/utils/iconImage'

describe('ICO 图标识别', () => {
  it('文件名或 MIME 任一命中即视为 ICO，大小写不敏感', () => {
    expect(isIcoFile({ name: 'favicon.ico', type: '' })).toBe(true)
    expect(isIcoFile({ name: 'FAVICON.ICO', type: '' })).toBe(true)
    expect(isIcoFile({ name: 'blob', type: 'image/x-icon' })).toBe(true)
    expect(isIcoFile({ name: 'blob', type: 'image/vnd.microsoft.icon' })).toBe(true)
    expect(isIcoFile({ name: 'logo.png', type: 'image/png' })).toBe(false)
    expect(isIcoFile({ name: 'logo.webp', type: '' })).toBe(false)
    expect(isIcoFile({ name: 'icon.ico.png', type: 'image/png' })).toBe(false)
  })

  it('转换后的文件名去掉 .ico 换成 .png，缺扩展名时补上', () => {
    expect(icoPngName('favicon.ico')).toBe('favicon.png')
    expect(icoPngName('网站图标.ICO')).toBe('网站图标.png')
    expect(icoPngName('favicon')).toBe('favicon.png')
  })
})
