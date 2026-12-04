import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { PlugZap, Plug, AlertCircle } from "lucide-react";
import React, { useState, useCallback, useEffect } from "react";
import { useWsStore } from "../hooks/useWs";
import { toast } from "@/components/ui/toast";
const RealtimeConnectionBar = () => {
  const {
    status,
    isConnected,
    error,
    url: connectedUrl,
    reconnectAttempts,
    maxReconnectAttempts,
    connect,
    disconnect,
  } = useWsStore();

  const [url, setUrl] = useState(connectedUrl || "");

  useEffect(() => {
    if (connectedUrl) {
      setUrl(connectedUrl);
    }
  }, [connectedUrl]);

  const getConnectionColor = () => {
    switch (status) {
      case "connected":
        return "bg-green-500 hover:bg-green-600";
      case "connecting":
        return "bg-yellow-500 hover:bg-yellow-600";
      case "reconnecting":
        return "bg-yellow-500 hover:bg-yellow-600";
      case "error":
        return "bg-red-500 hover:bg-red-600";
      default:
        return "bg-zinc-700 hover:bg-zinc-700";
    }
  };

  const getConnectionIcon = () => {
    switch (status) {
      case "connected":
        return <PlugZap className="w-4 h-4" />;
      case "connecting":
        return <Plug className="w-4 h-4" />;
      case "reconnecting":
        return <Plug className="w-4 h-4" />;
      case "error":
        return <AlertCircle className="w-4 h-4" />;
      default:
        return <PlugZap className="w-4 h-4" />;
    }
  };

  const getButtonText = () => {
    switch (status) {
      case "connected":
        return "Disconnect";
      case "connecting":
        return "Connecting...";
      case "reconnecting":
        return `Reconnecting... (${reconnectAttempts}/${maxReconnectAttempts})`;
      case "error":
        return "Retry";
      default:
        return "Connect";
    }
  };

  const getStatusText = () => {
    switch (status) {
      case "reconnecting":
        return `Reconnecting... (${reconnectAttempts}/${maxReconnectAttempts})`;
      default:
        return status;
    }
  };
  const onConnect = useCallback(() => {
    if (!url.trim()) {
      toast.info("Please enter a valid WebSocket URL");
    }
    if (isConnected) {
      disconnect();
    } else {
      connect(url, {
        onOpen: (event) => {
          console.log("Successfully connected to WebSocket server:", url);
        },
        onClose: (event) => {
          console.log("Disconnected from WebSocket");
        },
        onError: (error) => {
          console.error("WebSocket connection error:", error);
        },
        onMessage: (event) => {
          console.log("Received message:", event.data);
        },
        autoReconnect:true,
        reconnectDelay:3000
      });
    }
  }, [url, isConnected, connect, disconnect]);


  const handleKeyPress = useCallback((e:React.KeyboardEvent<HTMLInputElement>) => {
    if(e.key==="enter"){
      onConnect()
    }
  },[onConnect]);
  return (
    <div className="flex flex-row items-center justify-between bg-zinc-900 rounded-md px-2 py-2 w-full">
      <div className="flex flex-row items-center gap-2 flex-1">
        <Input
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          onKeyDown={handleKeyPress}
          placeholder="Enter WebSocket URL (e.g. ws://localhost:8080)"
          className="flex-1 bg-zinc-800 text-white placeholder:text-zinc-500"
          disabled={status === "connecting" || status === "reconnecting"}
        />
      </div>
      <div className="flex items-center gap-2">
        <div className="flex px-2 flex-col items-end text-xs text-zinc-400">
          <div className="flex items-center gap-1">
            <div
              className={`w-2 h-2 rounded-full ${status === "connected" ? "bg-green-500" : status === "connecting" || status === "reconnecting" ? "bg-yellow-500" : status === "error" ? "bg-red-500" : "bg-zinc-500"}`}
            >
              <span className="capitalize">{getStatusText()}</span>
            </div>
            {connectedUrl && (
              <div className="text-[10px] text-zinc-500 max-w-32 truncate">
                {connectedUrl}
              </div>
            )}
            {error && (
              <div className="text-[10px] text-red-400 max-w-32 truncate">
                {error}
              </div>
            )}
          </div>
          <Button
            type="button"
            onClick={onConnect}
            disabled={status === "connecting" || status === "reconnecting"}
            className={`ml-2 text-white font-bold transition-colors ${getConnectionColor()}`}
          >
            <span className="flex items-center gap-2">
              {getConnectionIcon()}
              {getButtonText()}
            </span>
          </Button>
        </div>
      </div>
    </div>
  );
};

export default RealtimeConnectionBar;
