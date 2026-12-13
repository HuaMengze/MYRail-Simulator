export function localAssetUrl(path: string) {
  const embedded = document.getElementById('myrail-asset:' + path)
  if (!embedded) return new URL('./' + path, document.baseURI)
  return 'data:' + embedded.dataset.mime + ';base64,' + embedded.textContent
}

export function fetchLocalAsset(path: string, init?: RequestInit): Promise<Response> {
  return fetch(localAssetUrl(path), init)
}
