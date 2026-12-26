// ```js run  эсвэл  ```python run  гэж бичсэн код блок дээр "Ажиллуулах" товч нэмнэ.
export function runnableFences(md) {
  const fence = md.renderer.rules.fence
  md.renderer.rules.fence = (tokens, idx, options, env, self) => {
    const token = tokens[idx]
    const info = token.info.trim().split(/\s+/)
    const html = fence(tokens, idx, options, env, self)
    if (!info.includes('run')) return html
    const lang = info[0]
    const b64 = Buffer.from(token.content, 'utf8').toString('base64')
    return `<RunCode lang="${lang}" code-b64="${b64}">${html}</RunCode>`
  }
}
