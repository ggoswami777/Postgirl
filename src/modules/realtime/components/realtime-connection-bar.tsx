import {Button} from '@/components/ui/button'
import {Input} from '@/components/ui/input'
import {PlugZap,Plug,AlertCircle} from 'lucide-react'
import React,{useState,useCallback,useEffect} from 'react'
import {useWsStore} from '../hooks/useWs'
const RealtimeConnectionBar = () => {
  const {
    status,
    isConnected,
    error,
    url:connectedUrl,
    reconnectAttempts,
    maxReconnectAttempts,
    connect,
    disconnect,
  }=useWsStore()

  const [url,setUrl]=useState(connectedUrl||'')

  useEffect(()=>{
    if(connectedUrl){
      setUrl(connectedUrl)
    }
  },[connectedUrl])


  const getConnectionColor=()=>{
    switch(status){
      case 'connected':
        return 'bg-green-500 hover:bg-green-600'
      case 'connecting':
        return 'bg-yellow-500 hover:bg-yellow-600'
      case 'reconnecting':
        return 'bg-yellow-500 hover:bg-yellow-600'
      case 'error':
        return 'bg-red-500 hover:bg-red-600'
      default:
        return 'bg-zinc-700 hover:bg-zinc-700'
    }
  }


  const getConnectionIcon=()=>{
    switch(status){
      case 'connected':
        return <PlugZap className="w-4 h-4" />
      case 'connecting':
        return <Plug className="w-4 h-4" />
      case 'reconnecting':
        return <Plug className="w-4 h-4" />
      case 'error':
        return <AlertCircle className="w-4 h-4" />
      default:
        return <PlugZap className="w-4 h-4" />
    }
  }

  const getButtonText=()=>{
    switch(status){
      case 'connected':
        return 'Disconnect'
      case 'connecting':
        return 'Connecting...'
      case 'reconnecting':
        return `Reconnecting... (${reconnectAttempts}/${maxReconnectAttempts})`
      case 'error':
        return 'Retry'
      default:
        return 'Connect'
    } 
  }

  const getStatusText=()=>{
    switch(status){
      case 'reconnecting':
        return `Reconnecting... (${reconnectAttempts}/${maxReconnectAttempts})`
      default:
        return status
    }
  }

  const handleKeyPress=()={}
  return (
    <div className='flex flex-row items-center justify-between bg-zinc-900 rounded-md px-2 py-2 w-full'>
      <div className='flex flex-row items-center gap-2 flex-1'>
        <Input
          value={url}
          onChange={(e)=>setUrl(e.target.value)}
          onKeyDown={handleKeyPress}
          placeholder="Enter WebSocket URL (e.g. ws://localhost:8080)"
          className='flex-1 bg-zinc-800 text-white placeholder:text-zinc-500'
          disabled={status==='connecting'||status==='reconnecting'}
        />
      </div>
    </div>
  )
}

export default RealtimeConnectionBar
