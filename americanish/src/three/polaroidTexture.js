import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import * as THREE from 'three'
import Scene from '../components/Scene.jsx'

// Draws a full polaroid (paper frame, photo, handwritten caption) onto a
// canvas and returns it as a three.js texture. The layout matches the CSS
// polaroid so the 2D and 3D versions look like the same object.

export const CARD_W = 512
export const CARD_H = 620
const PAD = 22
const PHOTO = CARD_W - PAD * 2
export const CARD_ASPECT = CARD_H / CARD_W

const cache = new Map()

function loadImage(src) {
  return new Promise((resolve, reject) => {
    const img = new Image()
    img.decoding = 'async'
    img.onload = () => resolve(img)
    img.onerror = reject
    img.src = src
  })
}

function sceneToDataUrl(name, caption) {
  // An explicit size, or the browser rasterises it at 300×150 and crops it
  const svg = renderToStaticMarkup(createElement(Scene, { name, label: caption })).replace('<svg ', `<svg width="${PHOTO}" height="${PHOTO}" `)
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`
}

// Cover-fit an image into a square, like object-fit: cover.
function drawCover(ctx, img, x, y, size) {
  const iw = img.naturalWidth || img.width
  const ih = img.naturalHeight || img.height
  const s = Math.min(iw, ih)
  ctx.drawImage(img, (iw - s) / 2, (ih - s) / 2, s, s, x, y, size, size)
}

async function paint({ photo, scene, caption }) {
  const canvas = document.createElement('canvas')
  canvas.width = CARD_W
  canvas.height = CARD_H
  const ctx = canvas.getContext('2d')

  ctx.fillStyle = '#fbf9f4'
  ctx.fillRect(0, 0, CARD_W, CARD_H)

  const img = await loadImage(photo ?? sceneToDataUrl(scene, caption))
  ctx.save()
  ctx.filter = 'saturate(0.9) sepia(0.12) contrast(0.95)'
  drawCover(ctx, img, PAD, PAD, PHOTO)
  ctx.restore()

  // soft vignette, like the CSS version
  const g = ctx.createRadialGradient(CARD_W / 2, PAD + PHOTO / 2, PHOTO * 0.35, CARD_W / 2, PAD + PHOTO / 2, PHOTO * 0.75)
  g.addColorStop(0, 'rgba(0,0,0,0)')
  g.addColorStop(1, 'rgba(0,0,0,0.28)')
  ctx.fillStyle = g
  ctx.fillRect(PAD, PAD, PHOTO, PHOTO)

  if (caption) {
    try {
      await document.fonts.load('500 46px Caveat')
    } catch {
      /* fall back to the cursive stack below */
    }
    ctx.fillStyle = '#33312c'
    ctx.font = '500 46px Caveat, "Bradley Hand", cursive'
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    ctx.fillText(caption, CARD_W / 2, PAD + PHOTO + (CARD_H - PAD - PHOTO) / 2, CARD_W - PAD * 4)
  }

  const tex = new THREE.CanvasTexture(canvas)
  tex.colorSpace = THREE.SRGBColorSpace
  tex.anisotropy = 4
  return tex
}

export function getPolaroidTexture(item) {
  const key = `${item.photo ?? item.scene}|${item.caption ?? ''}`
  if (!cache.has(key)) cache.set(key, paint(item))
  return cache.get(key)
}
