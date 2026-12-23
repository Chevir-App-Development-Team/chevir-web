/* Köhnə brauzer (Safari 16.4-dən əvvəl) və ya söndürülmüş WebAssembly (Lockdown Mode): səhifənin modulları açılmır,
   kamera heç soruşulmur. Bu fayl modul deyil və köhnə sintaksislə yazılıb ki, orada da işləsin: səbəbi yazır. */
(function () {
  var wasm = typeof WebAssembly === 'object' && typeof WebAssembly.validate === 'function'
  var ok = false
  try {
    ok = wasm && 'findLastIndex' in Array.prototype && WebAssembly.validate(new Uint8Array([
      0, 97, 115, 109, 1, 0, 0, 0, 1, 5, 1, 96, 0, 1, 123, 3, 2, 1, 0, 10, 10, 1, 8, 0, 65, 0, 253, 15, 253, 98, 11]))
  } catch (e) { ok = false }
  if (ok) return
  var text = wasm
    ? 'Brauzeriniz bu səhifə üçün köhnədir, kamera və tərcümə işləməyəcək. macOS və Safari-ni yeniləyin (Safari 16.4 və ya yeni) və ya səhifəni Google Chrome-un son versiyasında açın.'
    : 'Brauzerinizdə WebAssembly söndürülüb, kamera və tərcümə işləməyəcək. Lockdown Mode açıqdırsa, bu sayt üçün söndürün və ya səhifəni Google Chrome-da açın.'
  function show() {
    var el = document.createElement('div')
    el.id = 'browser-check'
    el.setAttribute('role', 'alert')
    el.style.cssText = 'position:fixed;left:12px;right:12px;bottom:12px;z-index:9999;padding:14px 18px;border-radius:12px;'
      + 'background:#f5b94f;color:#1a1203;font:16px/1.45 -apple-system,"Segoe UI",sans-serif;text-align:center'
    el.appendChild(document.createTextNode(text))
    document.body.appendChild(el)
  }
  if (document.body) show()
  else document.addEventListener('DOMContentLoaded', show)
})()
