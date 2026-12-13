/**
 * @file iconImage.ts
 * @description 浏览器端把 .ico 图标转成 PNG：后端媒体管线只接受 JPEG、PNG 与 WebP，
 *              转换后走同一条上传、优化与引用流程，网站标签页图标、书签与手机主屏都能直接使用
 */

/** 转换后的最长边上限；favicon 常见尺寸都在 256 以内，留出余量但避免超大 ICO 占内存 */
const ICO_MAX_SIDE = 512
const ICO_NAME = /\.ico$/i
const ICO_TYPES = ['image/x-icon', 'image/vnd.microsoft.icon', 'image/ico', 'image/icon']

/** 判断是否为需要转换的 ICO 图标：文件名或 MIME 任一命中即可 */
export function isIcoFile(file: Pick<File, 'name' | 'type'>) {
  return ICO_NAME.test(file.name) || ICO_TYPES.includes(file.type.toLowerCase())
}

/** 转换后的文件名：去掉 .ico 换 .png，没有扩展名时补上 */
export function icoPngName(name: string) {
  return ICO_NAME.test(name) ? name.replace(ICO_NAME, '.png') : `${name}.png`
}

/** 浏览器能解码的最长边，缺省按 favicon 常规尺寸处理 */
function targetSide(value: number) {
  return Math.min(value > 0 ? value : 256, ICO_MAX_SIDE)
}

interface DecodedIcon {
  source: CanvasImageSource
  width: number
  height: number
}

/** 用 data URL 解码：Chrome 不接受 ICO 的 blob: 地址，这里作为 createImageBitmap 失败后的回退 */
function decodeViaDataUrl(source: Blob): Promise<DecodedIcon> {
  const url = new Promise<string>((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => resolve(String(reader.result))
    reader.onerror = () => reject(new Error('ico-decode-failed'))
    reader.readAsDataURL(source)
  })
  return url.then(
    (dataUrl) =>
      new Promise<DecodedIcon>((resolve, reject) => {
        const image = new Image()
        image.onload = () => resolve({ source: image, width: image.naturalWidth, height: image.naturalHeight })
        image.onerror = () => reject(new Error('ico-decode-failed'))
        image.src = dataUrl
      }),
  )
}

async function decodeIcon(source: Blob): Promise<DecodedIcon> {
  if (typeof createImageBitmap === 'function') {
    try {
      const bitmap = await createImageBitmap(source)
      return { source: bitmap, width: bitmap.width, height: bitmap.height }
    } catch {
      // ICO 在部分浏览器里无法直接生成位图，交给 data URL 回退
    }
  }
  return decodeViaDataUrl(source)
}

/**
 * 解码 ICO 并重绘为 PNG，保留透明通道；解码失败抛出错误，由调用方换成用户可读的提示。
 * 浏览器只取 ICO 里最适合当前像素密度的一帧，因此多尺寸 ICO 会收敛为一张位图。
 */
export async function icoToPng(file: File): Promise<File> {
  if (typeof document === 'undefined') throw new Error('ico-unsupported')
  const icon = await decodeIcon(file)
  const canvas = document.createElement('canvas')
  canvas.width = targetSide(icon.width)
  canvas.height = targetSide(icon.height)
  const context = canvas.getContext('2d')
  if (!context) throw new Error('ico-decode-failed')
  context.drawImage(icon.source, 0, 0, canvas.width, canvas.height)
  if (icon.source instanceof ImageBitmap) icon.source.close()
  const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, 'image/png'))
  if (!blob) throw new Error('ico-decode-failed')
  return new File([blob], icoPngName(file.name), { type: 'image/png', lastModified: file.lastModified })
}
