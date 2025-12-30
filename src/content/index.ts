import { extractData } from './parser'

let isScraping = false

chrome.runtime.onMessage.addListener((message, _sender, sendResponse) => {
  if (message.type === 'START_SCRAPE') {
    if (isScraping) {
      sendResponse({ status: 'already_running' })
      return
    }
    isScraping = true
    sendResponse({ status: 'started' })
    startScraping()
    return
  }
})

async function startScraping() {
  try {
    // ユーザーに確認メッセージを表示
    const isConfirmed = window.confirm(chrome.i18n.getMessage('confirmExport'))
    if (!isConfirmed) {
      isScraping = false
      return
    }

    const pathParts = window.location.pathname.split('/').filter(p => p)
    const category = pathParts[pathParts.length - 1] || 'all'

    reportProgress(chrome.i18n.getMessage('progressExtracting'))
    const data = extractData(document, category)
    
    reportProgress(chrome.i18n.getMessage('progressGenerating', [data.length.toString()]))
    downloadCSV(data, category)
    chrome.runtime.sendMessage({ type: 'COMPLETE' })
  } catch (error) {
    reportProgress(`Error: ${error instanceof Error ? error.message : 'Unknown error'}`)
    console.error(error)
  } finally {
    isScraping = false
  }
}

function reportProgress(message: string) {
  console.log('[BodogeExporter]', message)
  chrome.runtime.sendMessage({ type: 'PROGRESS', message })
}

function downloadCSV(data: any[], category: string) {
  if (data.length === 0) {
    reportProgress(chrome.i18n.getMessage('errorNoData'))
    return
  }

  const BOM = '\uFEFF'
  const header = [
    'JaTitle', 'EnTitle', 'URL', 'Rating', 'MinPlayers', 'MaxPlayers', 'PlayTime', 'Age', 'PublishYear',
    'Interested', 'Played', 'Favorite', 'Owned', 'Rated'
  ]

  const formatValue = (val: boolean | null) => {
    if (val === null) return '';
    return val ? 'True' : 'False';
  }

  const escapeCsv = (str: string) => `"${(str || '').split('"').join('""')}"`;

  const csvLines = data.map((row) => {
    return [
      escapeCsv(row.jaTitle),
      escapeCsv(row.enTitle),
      escapeCsv(row.url),
      escapeCsv(row.rating),
      escapeCsv(row.minPlayers),
      escapeCsv(row.maxPlayers),
      escapeCsv(row.playTime),
      escapeCsv(row.age),
      escapeCsv(row.publishYear),
      formatValue(row.isInterested),
      formatValue(row.isPlayed),
      formatValue(row.isFavorite),
      formatValue(row.isOwned),
      formatValue(row.isRated),
    ].join(',')
  })

  const csvContent = BOM + header.join(',') + '\n' + csvLines.join('\n')

  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.setAttribute('href', url)
  link.setAttribute('download', `bodoge_${category}_${new Date().toISOString().slice(0, 10)}.csv`)
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
}
