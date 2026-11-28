export function fetchLocalAsset(path: string, init?: RequestInit): Promise<Response> {
  const embedded = document.getElementById('myrail-asset:' + path)
  if (!embedded) return fetch(new URL('./' + path, document.baseURI), init)
  return fetch('data:' + embedded.dataset.mime + ';base64,' + embedded.textContent, init)
}
