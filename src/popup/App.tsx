import { useState, useEffect, useRef } from 'react'
import './App.css'

function App() {
  const [status, setStatus] = useState<string>(chrome.i18n.getMessage('statusReady'))
  const [isSupportedPage, setIsSupportedPage] = useState<boolean | null>(null)
  const [selectedFiles, setSelectedFiles] = useState<FileList | null>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    const checkUrl = async () => {
      const [tab] = await chrome.tabs.query({ active: true, currentWindow: true })
      const url = tab?.url || ''
      const supportedPattern = /^https:\/\/bodoge\.hoobby\.net\/(users|friends)\/[^/]+\/boardgames/
      setIsSupportedPage(supportedPattern.test(url))
    }
    checkUrl()
  }, [])

  const handleStart = async () => {
    setStatus(chrome.i18n.getMessage('statusInitializing'))
    const [tab] = await chrome.tabs.query({ active: true, currentWindow: true })
    if (!tab.id) {
      setStatus(chrome.i18n.getMessage('errorNoTab'))
      return
    }
    setStatus(chrome.i18n.getMessage('statusProcessing'))
    chrome.tabs.sendMessage(tab.id, { type: 'START_SCRAPE' }, (response) => {
      if (chrome.runtime.lastError) {
        const msg = chrome.runtime.lastError.message
        if (msg?.includes('Could not establish connection')) {
           setStatus(chrome.i18n.getMessage('errorReload'))
        } else {
           setStatus('Error: ' + msg)
        }
        return
      }
      if (response && response.status === 'started') {
        setStatus(chrome.i18n.getMessage('statusStarted'))
      }
    })
  }

  const handleMerge = async () => {
    if (!selectedFiles || selectedFiles.length === 0) {
      alert(chrome.i18n.getMessage('errorMergeNoFiles'))
      return
    }

    const header = ['JaTitle', 'EnTitle', 'URL', 'Rating', 'MinPlayers', 'MaxPlayers', 'PlayTime', 'Age', 'PublishYear', 'Interested', 'Played', 'Favorite', 'Owned', 'Rated']
    const BOM = '\uFEFF'
    const itemsMap = new Map<string, any[]>()

    for (let i = 0; i < selectedFiles.length; i++) {
      const file = selectedFiles[i]
      const content = await file.text()
      const lines = content.split(/\r?\n/).filter(line => line.trim())
      
      lines.slice(1).forEach(line => {
        const columns = line.split(/,(?=(?:(?:[^""]*\"){2})*[^\"]*$)/)
        const url = columns[2]?.replace(/"/g, '')
        if (!url) return

        if (!itemsMap.has(url)) {
          itemsMap.set(url, columns)
        } else {
          const existing = itemsMap.get(url)!
          for (let j = 9; j <= 13; j++) {
            if (columns[j] === 'True') existing[j] = 'True'
            else if (columns[j] === 'False' && existing[j] !== 'True') existing[j] = 'False'
          }
        }
      })
    }

    const csvContent = BOM + header.join(',') + '\n' + Array.from(itemsMap.values()).map(cols => cols.join(',')).join('\n')
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = `bodoge_merged_${new Date().toISOString().slice(0, 10)}.csv`
    link.click()
    URL.revokeObjectURL(url)
  }

  useEffect(() => {
    const listener = (message: any) => {
      if (message.type === 'PROGRESS') setStatus(message.message)
      if (message.type === 'COMPLETE') setStatus(chrome.i18n.getMessage('statusComplete'))
    }
    chrome.runtime.onMessage.addListener(listener)
    return () => chrome.runtime.onMessage.removeListener(listener)
  }, [])

  if (isSupportedPage === null) {
    return <div className="App"><p>{chrome.i18n.getMessage('loading')}</p></div>
  }

  const completeMsg = chrome.i18n.getMessage('statusComplete')
  const isProcessing = !status.includes(completeMsg) && 
                       status !== chrome.i18n.getMessage('statusReady') && 
                       !status.startsWith('Error') && 
                       !status.startsWith('エラー')

  const renderMainSection = () => {
    if (isSupportedPage === false) {
      return (
        <div className="card">
          <p className="error-message">{chrome.i18n.getMessage('errorNotSupported')}</p>
          <p className="info-message">{chrome.i18n.getMessage('infoInstruction')}</p>
        </div>
      )
    }
    return (
      <div className="card">
        <div className="status-container">
          {isProcessing && <div className="spinner"></div>}
          <p>{chrome.i18n.getMessage('statusLabel')}{status}</p>
        </div>
        <button onClick={handleStart} disabled={isProcessing || status === completeMsg}>
          {status === completeMsg ? chrome.i18n.getMessage('completedButton') : chrome.i18n.getMessage('exportButton')}
        </button>
      </div>
    )
  }

  return (
    <div className="App">
      <h1>{chrome.i18n.getMessage('appName')}</h1>
      {renderMainSection()}
      <div className="merge-section">
        <hr />
        <h2>{chrome.i18n.getMessage('mergeSectionTitle')}</h2>
        <p className="info-message">{chrome.i18n.getMessage('mergeDescription')}</p>
        <input type="file" multiple accept=".csv" onChange={(e) => setSelectedFiles(e.target.files)} style={{ display: 'none' }} ref={fileInputRef} />
        <div className="merge-controls">
          <button className="secondary-button" onClick={() => fileInputRef.current?.click()}>{chrome.i18n.getMessage('selectFilesButton')}</button>
          <button onClick={handleMerge} disabled={!selectedFiles || selectedFiles.length === 0}>{chrome.i18n.getMessage('mergeButton')}</button>
        </div>
        {selectedFiles && <p className="file-count">{selectedFiles.length} files selected</p>}
      </div>
    </div>
  )
}

export default App