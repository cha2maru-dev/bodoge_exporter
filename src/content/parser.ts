export interface BoardGameItem {
  jaTitle: string;
  enTitle: string;
  url: string;
  rating: string;
  minPlayers: string;
  maxPlayers: string;
  playTime: string;
  age: string;
  publishYear: string;
  isInterested: boolean | null;
  isPlayed: boolean | null;
  isFavorite: boolean | null;
  isOwned: boolean | null;
  isRated: boolean | null;
}

export function extractData(document: Document, category: string): BoardGameItem[] {
  const items: BoardGameItem[] = []

  const candidates = document.querySelectorAll(
    '.my-boardgame-list-item, ' +
    '#friends--interests .list--interests-wrapper > div:not(.pagination), ' +
    '.media'
  )

  const uniqueRows = new Set(candidates)

  // 全件ページかどうかの判定 (末尾が boardgames またはユーザーID)
  const isAll = category === 'boardgames' || /^\d+$/.test(category);

  // フェッチ結果に基づく正確なマッピングのみに整理
  const statusFlags = {
    isInterested: isAll ? null : category === 'watching',
    isPlayed: isAll ? null : category === 'played',
    isFavorite: isAll ? null : category === 'favorite',
    isOwned: isAll ? null : category === 'have',
    isRated: isAll ? null : category === 'ratings'
  };

  uniqueRows.forEach((row: any) => {
    try {
      let linkEl = row.querySelector('a[href^="/games/"]') as HTMLAnchorElement
      if (!linkEl) {
        linkEl = row.querySelector('.boardgame-name a') as HTMLAnchorElement
      }
      if (!linkEl) {
        const links = row.querySelectorAll('a')
        if (links.length >= 2) {
          linkEl = links[1] as HTMLAnchorElement
        } else if (links.length === 1) {
          linkEl = links[0] as HTMLAnchorElement
        }
      }

      const rawTitle = linkEl ? (linkEl.innerText || linkEl.textContent || '').trim() : ''
      const url = linkEl ? linkEl.getAttribute('href') || '' : ''

      if (!url || !url.includes('/games/')) return
      if (!rawTitle || rawTitle === '興味あり' || rawTitle === '持ってる' || rawTitle.includes('ページ')) return

      const titleParts = rawTitle.split('\n').map(t => t.trim()).filter(t => t)
      const jaTitle = titleParts[0] || ''
      const enTitle = titleParts.length > 1 ? titleParts.slice(1).join(' ') : ''

      let rating = ''
      const dataRatingEl = row.querySelector('[data-rating-result]')
      if (dataRatingEl) {
        rating = dataRatingEl.getAttribute('data-rating-result') || ''
      }
      if (!rating) {
        const ratingTextEl = row.querySelector('.star-rating-value, .rating-score, .rating-value, .badge-warning')
        if (ratingTextEl) {
          rating = ratingTextEl.textContent?.trim() || ''
        }
      }

      let minPlayers = ''
      let maxPlayers = ''
      let playTime = ''
      let age = ''
      let publishYear = ''

      const text = row.innerText || row.textContent || ''
      const playerMatch = text.match(/(\d+)(?:[〜\-](\d+))?人/)
      if (playerMatch) {
        minPlayers = playerMatch[1]
        maxPlayers = playerMatch[2] || playerMatch[1]
        if (text.includes(`${minPlayers}人〜`)) {
          maxPlayers = ''
        }
      }

      const timeMatch = text.match(/(\d+(?:[〜\-]\d+)?分)/)
      if (timeMatch) {
        playTime = timeMatch[1]
      }

      const ageMatch = text.match(/(\d+歳(?:[〜\-]|　*以上)?)/)
      if (ageMatch) {
        age = ageMatch[1]
      }

      const yearMatch = text.match(/(\d{4})年/)
      if (yearMatch) {
        publishYear = yearMatch[1]
      }

      items.push({
        jaTitle, enTitle, url, rating, minPlayers, maxPlayers, playTime, age, publishYear,
        ...statusFlags
      })
    } catch (e) {
      console.error('Error parsing row', e)
    }
  })

  return items
}