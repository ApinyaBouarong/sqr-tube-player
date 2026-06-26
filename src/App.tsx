import { useState } from 'react'
import { VideoPlayer } from 'sqr-tube-player'
import 'sqr-tube-player/dist/style.css'

function App() {
  const [inputUrl, setInputUrl] = useState('https://storage-studio.sqr.in.th/sqr-studio-storage/68ee4e1e-ac87-43e6-ace2-cff4cc5eb969/1e643970-6a6b-49df-aaed-f49bd9f13d2c/content/index.m3u8')
  const [inputAltUrl, setInputAltUrl] = useState('https://storage-studio.sqr.in.th/sqr-studio-storage/68ee4e1e-ac87-43e6-ace2-cff4cc5eb969/1e643970-6a6b-49df-aaed-f49bd9f13d2c/alternate/index.m3u8')

  const [playUrl, setPlayUrl] = useState('https://storage-studio.sqr.in.th/sqr-studio-storage/68ee4e1e-ac87-43e6-ace2-cff4cc5eb969/1e643970-6a6b-49df-aaed-f49bd9f13d2c/content/index.m3u8')
  const [playAltUrl, setPlayAltUrl] = useState('https://storage-studio.sqr.in.th/sqr-studio-storage/68ee4e1e-ac87-43e6-ace2-cff4cc5eb969/1e643970-6a6b-49df-aaed-f49bd9f13d2c/alternate/index.m3u8')

  const handlePlay = () => {
    setPlayUrl(inputUrl)
    setPlayAltUrl(inputAltUrl)
  }

  return (
    <div style={{ maxWidth: '1000px', margin: '0 auto', padding: '2rem', fontFamily: 'sans-serif' }}>
      <h1 style={{ textAlign: 'center', marginBottom: '2rem' }}>SQR Tube Player Test</h1>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '15px', marginBottom: '30px', background: '#f5f5f5', padding: '20px', borderRadius: '8px' }}>
        <div style={{ display: 'flex', gap: '10px' }}>
          <label style={{ width: '120px', alignSelf: 'center', fontWeight: 'bold' }}>Main Video:</label>
          <input
            type="text"
            value={inputUrl}
            onChange={(e) => setInputUrl(e.target.value)}
            placeholder="Enter Main Video URL (.m3u8 or .mp4)"
            style={{ flex: 1, padding: '10px', borderRadius: '4px', border: '1px solid #ccc', fontSize: '16px' }}
          />
        </div>

        <div style={{ display: 'flex', gap: '10px' }}>
          <label style={{ width: '120px', alignSelf: 'center', fontWeight: 'bold' }}>Interpreter:</label>
          <input
            type="text"
            value={inputAltUrl}
            onChange={(e) => setInputAltUrl(e.target.value)}
            placeholder="Enter Interpreter Video URL (.m3u8 or .mp4) - Leave blank if none"
            style={{ flex: 1, padding: '10px', borderRadius: '4px', border: '1px solid #ccc', fontSize: '16px' }}
          />
        </div>

        <button
          onClick={handlePlay}
          style={{ alignSelf: 'flex-end', padding: '10px 20px', borderRadius: '4px', border: 'none', background: '#007BFF', color: 'white', fontSize: '16px', cursor: 'pointer', marginTop: '10px' }}
        >
          Play Both
        </button>
      </div>

      <div style={{ width: '100%', aspectRatio: '16/9', background: '#000', position: 'relative', display: 'flex' }}>
        <VideoPlayer
          videoUrl={playUrl}
          isHls={playUrl.includes('.m3u8')}
          alternateVideoUrl={playAltUrl}
          isAlternateHls={playAltUrl.includes('.m3u8')}
          autoplay={true}
          enableFullscreenMode={true}
          enableFloatingMode={true}
          enableTheaterMode={false}
          enableWatchLog={false}
        />
      </div>
    </div>
  )
}

export default App

