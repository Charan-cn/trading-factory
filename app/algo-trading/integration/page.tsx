import BrokerIntegrationInterface from "@/components/broker-integration-interface"
import { Badge } from "@/components/ui/badge"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Shield, AlertTriangle } from "lucide-react"

export default function BrokerIntegrationPage() {
  return (
    <div className="min-h-screen bg-white">
      <div className="py-8 bg-gradient-to-r from-blue-50 to-indigo-50">
        <div className="container mx-auto px-4">
          <Badge className="mb-4 bg-blue-100 text-blue-800 hover:bg-blue-100">
            <Shield className="h-4 w-4 mr-2" />
            Broker Integration
          </Badge>
          <h1 className="text-3xl font-bold text-gray-900 mb-4">Connect Your Broker</h1>
          <p className="text-lg text-gray-600">
            Securely connect your trading account to enable automated trading with our algorithms.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <Alert className="mb-8 border-orange-200 bg-orange-50">
          <AlertTriangle className="h-4 w-4 text-orange-600" />
          <AlertDescription className="text-orange-800">
            <strong>Security Notice:</strong> We use bank-level encryption to protect your API credentials. Your trading
            passwords are never stored or transmitted. Always enable 2FA on your broker account.
          </AlertDescription>
        </Alert>

        <BrokerIntegrationInterface />
      </div>
    </div>
  )
}
