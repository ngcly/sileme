// 16 kHz mono PCM in 60 ms packets. The first byte selects the audio channel.
class SpeechInput extends AudioWorkletProcessor {
  constructor(){
    super()
    this.epoch=0
    this.port.onmessage=({data})=>{
      this.epoch=data
      this.phase=0
      this.offset=0
    }
    this.phase=0
    this.block=new Int16Array(960)
    this.offset=0
  }
  process(inputs){
    const input=inputs[0]?.[0]
    if(!this.epoch||!input)return true
    for(const sample of input){
      this.phase+=16000
      if(this.phase<sampleRate)continue
      this.phase-=sampleRate
      this.block[this.offset++]=Math.round(Math.max(-1,Math.min(1,sample))*32767)
      if(this.offset===this.block.length){
        const packet=new Uint8Array(1+this.offset*2)
        packet[0]=1
        packet.set(new Uint8Array(this.block.buffer),1)
        this.port.postMessage({epoch:this.epoch,packet},[packet.buffer])
        this.offset=0
      }
    }
    return true
  }
}
registerProcessor('speech-input',SpeechInput)
