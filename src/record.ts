import type { StreetAudio } from './audio'

// Record only the WebGL framebuffer and the locally synthesized mix. No
// access to the desktop, a webcam or a microphone is requested.
export function capture(
  canvas: HTMLCanvasElement,
  audio: StreetAudio,
  name: string,
  done: (saved: boolean) => void,
) {
  const type = ['video/webm;codecs=vp9,opus', 'video/webm;codecs=vp8,opus', 'video/mp4'].find((t) =>
    MediaRecorder.isTypeSupported(t),
  )
  const stream = canvas.captureStream(30)
  const tap = audio.recording(type?.includes('opus'))
  if (tap) stream.addTrack(tap.track)
  const data: Blob[] = []
  const release = () => {
    tap?.disconnect()
    stream.getTracks().forEach((track) => track.stop())
  }
  try {
    const recorder = new MediaRecorder(stream, {
      ...(type ? { mimeType: type } : {}),
      videoBitsPerSecond: 11000000,
    })
    recorder.ondataavailable = (e) => {
      if (e.data.size) data.push(e.data)
    }
    recorder.onstop = () => {
      release()
      if (!data.length) {
        done(false)
        return
      }
      const url = URL.createObjectURL(new Blob(data, { type: recorder.mimeType }))
      const a = document.createElement('a')
      a.href = url
      a.download =
        'Afterflare-' + name + '-' + Date.now() + (recorder.mimeType.startsWith('video/mp4') ? '.mp4' : '.webm')
      a.click()
      setTimeout(() => URL.revokeObjectURL(url), 60000)
      done(true)
    }
    recorder.start(1000)
    return () => {
      if (recorder.state !== 'inactive') recorder.stop()
    }
  } catch (err) {
    release()
    throw err
  }
}
