import {
  TrendingUp,
  BarChart3,
  PieChart,
  Target,
  Shield,
  Lightbulb,
  Users,
  ArrowUpRight,
  DollarSign,
  LineChart,
  Activity,
  Zap,
} from "lucide-react"

interface IconProps {
  className?: string
  size?: number
}

export const GrowthChart = ({ className = "", size = 24 }: IconProps) => (
  <div className={`relative ${className}`}>
    <TrendingUp size={size} className="text-primary-blue" />
    <div className="absolute -top-1 -right-1 w-2 h-2 bg-green-400 rounded-full animate-pulse" />
  </div>
)

export const DataVisualization = ({ className = "", size = 24 }: IconProps) => (
  <div className={`relative ${className}`}>
    <BarChart3 size={size} className="text-primary-blue" />
    <PieChart size={size * 0.4} className="absolute -bottom-1 -right-1 text-green-600" />
  </div>
)

export const TargetGrowth = ({ className = "", size = 24 }: IconProps) => (
  <div className={`relative ${className}`}>
    <Target size={size} className="text-primary-blue" />
    <ArrowUpRight size={size * 0.5} className="absolute top-0 right-0 text-green-500" />
  </div>
)

export const SecureShield = ({ className = "", size = 24 }: IconProps) => (
  <div className={`relative ${className}`}>
    <Shield size={size} className="text-primary-blue" />
    <div className="absolute inset-0 flex items-center justify-center">
      <div className="w-2 h-2 bg-green-400 rounded-full" />
    </div>
  </div>
)

export const InsightBulb = ({ className = "", size = 24 }: IconProps) => (
  <div className={`relative ${className}`}>
    <Lightbulb size={size} className="text-primary-blue" />
    <div className="absolute -top-1 left-1/2 transform -translate-x-1/2">
      <Zap size={size * 0.3} className="text-yellow-400" />
    </div>
  </div>
)

export const MarketActivity = ({ className = "", size = 24 }: IconProps) => (
  <div className={`relative ${className}`}>
    <Activity size={size} className="text-primary-blue" />
    <LineChart size={size * 0.6} className="absolute -bottom-1 -right-1 text-green-600" />
  </div>
)

export const FinancialSuccess = ({ className = "", size = 24 }: IconProps) => (
  <div className={`relative ${className}`}>
    <DollarSign size={size} className="text-primary-blue" />
    <TrendingUp size={size * 0.5} className="absolute -top-1 -right-1 text-green-500" />
  </div>
)

export const TeamGuidance = ({ className = "", size = 24 }: IconProps) => (
  <div className={`relative ${className}`}>
    <Users size={size} className="text-primary-blue" />
    <div className="absolute -top-1 -right-1 w-3 h-3 bg-green-400/80 rounded-full flex items-center justify-center">
      <div className="w-1 h-1 bg-white rounded-full" />
    </div>
  </div>
)
