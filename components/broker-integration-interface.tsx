"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Settings, LinkIcon, CheckCircle, Key, Shield, Wifi, WifiOff } from "lucide-react"

interface BrokerConfig {
  id: string
  name: string
  status: "connected" | "disconnected" | "error"
  apiKey?: string
  secretKey?: string
  userId?: string
  lastConnected?: string
}

const supportedBrokers = [
  { id: "zerodha", name: "Zerodha Kite", logo: "🟢", apiDocs: "https://kite.trade/docs/" },
  { id: "upstox", name: "Upstox", logo: "🟠", apiDocs: "https://upstox.com/developer/" },
  { id: "angelone", name: "Angel One", logo: "🔵", apiDocs: "https://smartapi.angelbroking.com/" },
  { id: "fyers", name: "Fyers", logo: "🟡", apiDocs: "https://myapi.fyers.in/" },
  { id: "aliceblue", name: "Alice Blue", logo: "🔷", apiDocs: "https://a3.aliceblueonline.com/" },
  { id: "iifl", name: "IIFL Securities", logo: "🟣", apiDocs: "https://www.iiflsecurities.com/" },
]

export default function BrokerIntegrationInterface() {
  const [brokerConfigs, setBrokerConfigs] = useState<BrokerConfig[]>([
    {
      id: "zerodha",
      name: "Zerodha Kite",
      status: "disconnected",
    },
  ])
  const [selectedBroker, setSelectedBroker] = useState<string>("")
  const [apiKey, setApiKey] = useState<string>("")
  const [secretKey, setSecretKey] = useState<string>("")
  const [userId, setUserId] = useState<string>("")
  const [isConfigOpen, setIsConfigOpen] = useState(false)
  const [testMode, setTestMode] = useState(true)

  const connectBroker = () => {
    // This is where you would implement actual broker API connection
    // For now, we'll simulate the connection

    const newConfig: BrokerConfig = {
      id: selectedBroker,
      name: supportedBrokers.find((b) => b.id === selectedBroker)?.name || "",
      status: "connected",
      apiKey: apiKey.substring(0, 8) + "...",
      secretKey: "***hidden***",
      userId,
      lastConnected: new Date().toLocaleString(),
    }

    setBrokerConfigs((prev) => {
      const existing = prev.findIndex((config) => config.id === selectedBroker)
      if (existing >= 0) {
        const updated = [...prev]
        updated[existing] = newConfig
        return updated
      }
      return [...prev, newConfig]
    })

    // Reset form
    setApiKey("")
    setSecretKey("")
    setUserId("")
    setSelectedBroker("")
    setIsConfigOpen(false)
  }

  const disconnectBroker = (brokerId: string) => {
    setBrokerConfigs((prev) =>
      prev.map((config) => (config.id === brokerId ? { ...config, status: "disconnected" as const } : config)),
    )
  }

  const testConnection = (brokerId: string) => {
    // Simulate connection test
    setBrokerConfigs((prev) =>
      prev.map((config) =>
        config.id === brokerId
          ? { ...config, status: "connected" as const, lastConnected: new Date().toLocaleString() }
          : config,
      ),
    )
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <LinkIcon className="h-5 w-5 mr-2" />
            Broker Integration
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex justify-between items-center mb-6">
            <div>
              <h3 className="text-lg font-medium">Connected Brokers</h3>
              <p className="text-sm text-gray-600">Manage your broker API connections for automated trading</p>
            </div>
            <Dialog open={isConfigOpen} onOpenChange={setIsConfigOpen}>
              <DialogTrigger asChild>
                <Button className="bg-blue-600 hover:bg-blue-700">
                  <LinkIcon className="h-4 w-4 mr-2" />
                  Add Broker
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-2xl">
                <DialogHeader>
                  <DialogTitle>Connect Broker API</DialogTitle>
                </DialogHeader>

                <Alert className="mb-4">
                  <Shield className="h-4 w-4" />
                  <AlertDescription>
                    Your API credentials are encrypted and stored securely. We never store your trading passwords.
                  </AlertDescription>
                </Alert>

                <div className="space-y-4">
                  <div>
                    <Label htmlFor="broker-select">Select Broker</Label>
                    <Select value={selectedBroker} onValueChange={setSelectedBroker}>
                      <SelectTrigger>
                        <SelectValue placeholder="Choose your broker" />
                      </SelectTrigger>
                      <SelectContent>
                        {supportedBrokers.map((broker) => (
                          <SelectItem key={broker.id} value={broker.id}>
                            <div className="flex items-center">
                              <span className="mr-2">{broker.logo}</span>
                              {broker.name}
                            </div>
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  {selectedBroker && (
                    <>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <Label htmlFor="api-key">API Key</Label>
                          <Input
                            id="api-key"
                            type="password"
                            placeholder="Enter your API key"
                            value={apiKey}
                            onChange={(e) => setApiKey(e.target.value)}
                          />
                        </div>
                        <div>
                          <Label htmlFor="secret-key">Secret Key</Label>
                          <Input
                            id="secret-key"
                            type="password"
                            placeholder="Enter your secret key"
                            value={secretKey}
                            onChange={(e) => setSecretKey(e.target.value)}
                          />
                        </div>
                      </div>

                      <div>
                        <Label htmlFor="user-id">User ID / Client ID</Label>
                        <Input
                          id="user-id"
                          placeholder="Enter your user/client ID"
                          value={userId}
                          onChange={(e) => setUserId(e.target.value)}
                        />
                      </div>

                      <div className="flex items-center space-x-2">
                        <Switch id="test-mode" checked={testMode} onCheckedChange={setTestMode} />
                        <Label htmlFor="test-mode">Enable Test Mode (Paper Trading)</Label>
                      </div>

                      <Alert>
                        <Key className="h-4 w-4" />
                        <AlertDescription>
                          <strong>How to get API credentials:</strong>
                          <br />
                          1. Log in to your broker's developer portal
                          <br />
                          2. Create a new API app
                          <br />
                          3. Copy the API key and secret
                          <br />
                          <a
                            href={supportedBrokers.find((b) => b.id === selectedBroker)?.apiDocs}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-blue-600 hover:underline"
                          >
                            View {supportedBrokers.find((b) => b.id === selectedBroker)?.name} API Documentation →
                          </a>
                        </AlertDescription>
                      </Alert>
                    </>
                  )}
                </div>

                <div className="flex justify-end space-x-2 mt-6">
                  <Button variant="outline" onClick={() => setIsConfigOpen(false)}>
                    Cancel
                  </Button>
                  <Button
                    onClick={connectBroker}
                    disabled={!selectedBroker || !apiKey || !secretKey || !userId}
                    className="bg-blue-600 hover:bg-blue-700"
                  >
                    Connect Broker
                  </Button>
                </div>
              </DialogContent>
            </Dialog>
          </div>

          <div className="space-y-4">
            {brokerConfigs.map((config) => (
              <Card key={config.id} className="border">
                <CardContent className="pt-6">
                  <div className="flex justify-between items-start">
                    <div className="flex items-center space-x-3">
                      <div className="text-2xl">{supportedBrokers.find((b) => b.id === config.id)?.logo}</div>
                      <div>
                        <h4 className="font-medium">{config.name}</h4>
                        <div className="flex items-center space-x-2 mt-1">
                          <Badge
                            className={
                              config.status === "connected"
                                ? "bg-green-500"
                                : config.status === "error"
                                  ? "bg-red-500"
                                  : "bg-gray-500"
                            }
                          >
                            {config.status === "connected" ? (
                              <Wifi className="h-3 w-3 mr-1" />
                            ) : (
                              <WifiOff className="h-3 w-3 mr-1" />
                            )}
                            {config.status}
                          </Badge>
                          {config.lastConnected && (
                            <span className="text-xs text-gray-500">Last connected: {config.lastConnected}</span>
                          )}
                        </div>
                      </div>
                    </div>

                    <div className="flex space-x-2">
                      {config.status === "connected" ? (
                        <>
                          <Button size="sm" variant="outline" onClick={() => testConnection(config.id)}>
                            Test
                          </Button>
                          <Button size="sm" variant="outline" onClick={() => disconnectBroker(config.id)}>
                            Disconnect
                          </Button>
                        </>
                      ) : (
                        <Button
                          size="sm"
                          onClick={() => testConnection(config.id)}
                          className="bg-blue-600 hover:bg-blue-700"
                        >
                          Connect
                        </Button>
                      )}
                      <Button size="sm" variant="outline">
                        <Settings className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>

                  {config.status === "connected" && (
                    <div className="mt-4 grid grid-cols-3 gap-4 text-sm">
                      <div>
                        <span className="text-gray-500">API Key:</span>
                        <p className="font-mono">{config.apiKey}</p>
                      </div>
                      <div>
                        <span className="text-gray-500">User ID:</span>
                        <p>{config.userId}</p>
                      </div>
                      <div>
                        <span className="text-gray-500">Mode:</span>
                        <Badge variant="outline">{testMode ? "Paper Trading" : "Live Trading"}</Badge>
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>

          {brokerConfigs.length === 0 && (
            <div className="text-center py-12 border-2 border-dashed border-gray-200 rounded-lg">
              <LinkIcon className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">No Brokers Connected</h3>
              <p className="text-gray-600 mb-4">Connect your broker to start automated trading</p>
              <Button onClick={() => setIsConfigOpen(true)} className="bg-blue-600 hover:bg-blue-700">
                Connect Your First Broker
              </Button>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Integration Status */}
      <Card>
        <CardHeader>
          <CardTitle>Integration Status</CardTitle>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="status">
            <TabsList>
              <TabsTrigger value="status">Connection Status</TabsTrigger>
              <TabsTrigger value="logs">Activity Logs</TabsTrigger>
              <TabsTrigger value="settings">Settings</TabsTrigger>
            </TabsList>

            <TabsContent value="status" className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Card>
                  <CardContent className="pt-6">
                    <div className="flex items-center">
                      <CheckCircle className="h-8 w-8 text-green-600" />
                      <div className="ml-4">
                        <p className="text-sm font-medium text-gray-600">API Status</p>
                        <p className="text-2xl font-bold">Active</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="pt-6">
                    <div className="flex items-center">
                      <Wifi className="h-8 w-8 text-blue-600" />
                      <div className="ml-4">
                        <p className="text-sm font-medium text-gray-600">Latency</p>
                        <p className="text-2xl font-bold">12ms</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="pt-6">
                    <div className="flex items-center">
                      <Shield className="h-8 w-8 text-purple-600" />
                      <div className="ml-4">
                        <p className="text-sm font-medium text-gray-600">Security</p>
                        <p className="text-2xl font-bold">Secure</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="logs" className="space-y-4">
              <div className="space-y-2">
                {[
                  { time: "10:30:45", message: "Zerodha API connection established", type: "success" },
                  { time: "10:30:42", message: "Authenticating with broker API", type: "info" },
                  { time: "10:30:40", message: "Initializing connection to Zerodha", type: "info" },
                  { time: "10:25:15", message: "Bot 'Momentum Trader' started", type: "success" },
                  { time: "10:20:30", message: "Market data feed connected", type: "success" },
                ].map((log, index) => (
                  <div key={index} className="flex items-center space-x-3 p-3 bg-gray-50 rounded">
                    <span className="text-xs text-gray-500 font-mono">{log.time}</span>
                    <span
                      className={`w-2 h-2 rounded-full ${
                        log.type === "success" ? "bg-green-500" : log.type === "error" ? "bg-red-500" : "bg-blue-500"
                      }`}
                    ></span>
                    <span className="text-sm">{log.message}</span>
                  </div>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="settings" className="space-y-4">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <Label>Auto-reconnect on disconnect</Label>
                    <p className="text-sm text-gray-600">Automatically reconnect if connection is lost</p>
                  </div>
                  <Switch defaultChecked />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <Label>Enable order confirmations</Label>
                    <p className="text-sm text-gray-600">Require manual confirmation for each trade</p>
                  </div>
                  <Switch />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <Label>Real-time notifications</Label>
                    <p className="text-sm text-gray-600">Get notified of trades and alerts</p>
                  </div>
                  <Switch defaultChecked />
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  )
}
