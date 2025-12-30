import { describe, it, expect } from 'vitest'
import { extractData } from './parser'
import { JSDOM } from 'jsdom'

describe('extractData', () => {
  it('should extract board game data and status flags from HTML', () => {
    const html = `
      <div class="my-boardgame-list-item">
        <div class="boardgame-name">
          <a href="/games/test-game">
            カタン
            <br>Catan
          </a>
        </div>
        <div class="star-rating-value">4.5</div>
        <div class="meta-info">
          <span>3〜4人</span>
          <span>60〜90分</span>
          <span>10歳以上</span>
          <span>1995年</span>
        </div>
      </div>
    `
    const dom = new JSDOM(html)
    // 'owned' カテゴリーで抽出
    const items = extractData(dom.window.document as unknown as Document, 'owned')

    expect(items).toHaveLength(1)
    expect(items[0]).toEqual({
      jaTitle: 'カタン',
      enTitle: 'Catan',
      url: '/games/test-game',
      rating: '4.5',
      minPlayers: '3',
      maxPlayers: '4',
      playTime: '60〜90分',
      age: '10歳以上',
      publishYear: '1995',
      isInterested: false,
      isPlayed: false,
      isFavorite: false,
      isOwned: true,
      isRated: false
    })
  })

  it('should set all flags to null when category is boardgames (All)', () => {
    const html = `<div class="my-boardgame-list-item"><a href="/games/test">Game</a></div>`
    const dom = new JSDOM(html)
    const items = extractData(dom.window.document as unknown as Document, 'boardgames')
    
    expect(items[0].isOwned).toBeNull()
    expect(items[0].isInterested).toBeNull()
  })

  it('should skip non-game links', () => {
    const html = `
      <div class="my-boardgame-list-item">
        <a href="/other/page">Not a game</a>
      </div>
    `
    const dom = new JSDOM(html)
    const items = extractData(dom.window.document as unknown as Document, 'owned')
    expect(items).toHaveLength(0)
  })
})