import { useEffect, useRef, useState } from 'react'
import ReactPlayer from 'react-player'
import './App.css'

function App() {
  const [playing, setPlaying] = useState(true)
  const [showOverlay, setShowOverlay] = useState(true)
  const startRef = useRef(null)
  const overlayTimeoutRef = useRef(null)
  
  const handleReady = () => {
    console.log('onReady')
  }

  const handlePlay = () => {
    console.log('onPlay')
    setPlaying(true)
    // Avvia il timer per rimuovere l'overlay dopo 2 secondi
    if (showOverlay) {
      overlayTimeoutRef.current = setTimeout(() => {
        setShowOverlay(false)
        console.log('Overlay rimosso dopo 5 secondi')
      }, 5000)
    }
  }

  const handlePause = () => {
    setPlaying(false)
    // Se il video viene messo in pausa, cancella il timer
    if (overlayTimeoutRef.current) {
      clearTimeout(overlayTimeoutRef.current)
      overlayTimeoutRef.current = null
    }
  }

  const handleError = (error) => {
    console.log('onError', error)
    // Prova a ricaricare o usa un URL diverso
  }

  useEffect(() => {
    // setTimeout(() => {
    //   if (startRef.current) {
    //     startRef.current.click()
    //   }
    // }, 100)
    
    // Cleanup del timeout quando il componente viene smontato
    return () => {
      if (overlayTimeoutRef.current) {
        clearTimeout(overlayTimeoutRef.current)
      }
    }
  }, []);

  return (
    <>
    <div style={{ width: 1440, border: '1px solid black', position: 'relative', background: 'black', pointerEvents: 'none' }}>
      {/* Overlay rosso */}
      {showOverlay && (
        <div 
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: 'rgba(255, 0, 0, 1)', // Rosso trasparente
            zIndex: 10,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'white',
            fontSize: '24px',
            fontWeight: 'bold',
            textShadow: '2px 2px 4px rgba(0,0,0,0.8)',
            transition: 'opacity 0.3s ease-out',
          }}
        >
          {/* {playing ? 'Video in riproduzione...' : 'Pronto per la riproduzione'} */}
        </div>
      )}
      
      <ReactPlayer 
        src='https://www.youtube.com/watch?v=zARJgccbIEk' 
        width="640"
        height="360"
        playing={playing}
        // controls={true}
        // autoPlay
        muted
        onReady={handleReady}
        onPlay={handlePlay}
        onPause={handlePause}
        onError={handleError}
        onLoadStart={() => console.log('onLoadStart')}
        onStart={(e) => console.log('onStart', e)}
        style={{ width: '100%', height: 'auto', aspectRatio: '16/9' }}
        config={{
          youtube: {
            playerVars: {
              autoplay: 1,
              rel: 0,
              iv_load_policy: 3, // Disabilita le annotazioni
            }
          }
        }}
      />
    </div>
    <button 
      onClick={() => setPlaying(!playing)} 
      style={{ marginTop: 10 }}
      ref={startRef}
    >
      {playing ? 'Pause' : 'Play'}
    </button>
  </>
  )
}

export default App
