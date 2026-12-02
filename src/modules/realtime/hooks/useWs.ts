import {create} from "zustand";
import {subscribeWithSelector} from "zustand/middleware";

type ConnectionStatus= "connecting" | "connected" | "disconnected" | "error" | "reconnecting";

type WsMessage={
    id:string
    type:"sent" | "recevied"
    data:any
    timestamp:Date
    raw?:string
}

type WsOptions={
    onOpen?:(ev:Event)=>void;
    onMessage?:(ev:MessageEvent)=>void;
    onClose?:(ev:CloseEvent)=>void;
    onError?:(ev:Event)=>void;
    autoReconnect?:boolean;
    reconnectDelay?:number;
}

interface WsStore{
    // connecting state
    ws:WebSocket | null;
    url:string | null;
    status:ConnectionStatus;
    error:string | null;

    // messages
    messages:WsMessage[];

    // Connection Options
    options:WsOptions;

    // Reconnection state
    reconnectAttempts:number;
    maxReconnectAttempts:number;
    reconnectTimeoutId:number | null;

    draftMessage:string;
    
    isConnected:boolean;
    isConnecting:boolean;
    isReconnecting:boolean;


    // Actions
    connect:(url:string,options?:WsOptions)=>void;
    disconnect:(code?:number,reason?:string)=>void;
    send:(data:string | object)=>boolean;
    clearMessages:()=>void;
    setError:(error:string | null)=>void;
    setDraftMessage:(message:string)=>void;


    // internal actions
    setStatus:(status:ConnectionStatus)=>void;
    addMessage:(message:Omit<WsMessage,"id" | "timestamp">)=>void;
    handleReconnect:()=>void;
    getReadyState:()=>number;
}


const getInitialState=()=>({
    ws:null,
    url:null,
    status:"disconnected" as ConnectionStatus,
    error:null,
    messages:[],
    isConnected:false,
    draftMessage:"",
    options:{},
    reconnectAttempts:0,
    maxReconnectAttempts:5,
    reconnectTimeoutId:null
})