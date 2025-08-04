import React, { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { 
  Globe, 
  Server, 
  Mail, 
  Search, 
  Rocket, 
  Shield, 
  CheckCircle, 
  Clock,
  ExternalLink,
  Settings,
  Plus,
  Trash2,
  Edit,
  Copy,
  Cloud,
  Database,
  Lock,
  Zap
} from 'lucide-react'

const DomainManager = () => {
  const [newDomain, setNewDomain] = useState('')
  const [selectedHost, setSelectedHost] = useState('')
  const [connectionType, setConnectionType] = useState('auto')
  const [isConnecting, setIsConnecting] = useState(false)
  const [connectedDomains, setConnectedDomains] = useState([
    {
      id: 1,
      domain: 'example1.com',
      host: 'Netlify',
      status: 'نشط',
      ssl: true,
      email: true,
      seo: true,
      lastUpdate: 'منذ ساعة',
      traffic: '1.2K',
      uptime: '99.9%'
    },
    {
      id: 2,
      domain: 'example2.com',
      host: 'Hostinger',
      status: 'نشط',
      ssl: true,
      email: false,
      seo: true,
      lastUpdate: 'منذ يومين',
      traffic: '856',
      uptime: '99.7%'
    }
  ])

  const hostingProviders = [
    {
      id: 'namecheap',
      name: 'Namecheap',
      type: 'مدفوع',
      features: ['SSL مجاني', 'بريد إلكتروني', 'دعم 24/7', 'نطاقات فرعية غير محدودة'],
      price: '$2.88/شهر',
      rating: 4.8,
      color: 'orange'
    },
    {
      id: 'hostinger',
      name: 'Hostinger',
      type: 'مدفوع',
      features: ['SSL مجاني', 'بريد إلكتروني', 'أداء عالي', 'دعم متعدد اللغات'],
      price: '$1.99/شهر',
      rating: 4.7,
      color: 'purple'
    },
    {
      id: 'netlify',
      name: 'Netlify',
      type: 'مجاني',
      features: ['SSL تلقائي', 'CDN عالمي', 'نشر تلقائي', 'دعم Git'],
      price: 'مجاني',
      rating: 4.9,
      color: 'green'
    },
    {
      id: 'vercel',
      name: 'Vercel',
      type: 'مجاني',
      features: ['SSL تلقائي', 'أداء فائق', 'نشر فوري', 'تحليلات مدمجة'],
      price: 'مجاني',
      rating: 4.8,
      color: 'blue'
    },
    {
      id: 'github',
      name: 'GitHub Pages',
      type: 'مجاني',
      features: ['SSL مجاني', 'تكامل Git', 'نطاقات مخصصة', 'سهولة الاستخدام'],
      price: 'مجاني',
      rating: 4.6,
      color: 'gray'
    },
    {
      id: 'cloudflare',
      name: 'Cloudflare Pages',
      type: 'مجاني',
      features: ['CDN عالمي', 'حماية DDoS', 'SSL متقدم', 'تحليلات مفصلة'],
      price: 'مجاني',
      rating: 4.7,
      color: 'cyan'
    }
  ]

  const publishingOptions = [
    {
      id: 'direct',
      name: 'نشر مباشر',
      description: 'نشر الموقع فوراً بدون ربط نطاق',
      icon: Rocket,
      color: 'blue'
    },
    {
      id: 'domain',
      name: 'نشر بعد ربط النطاق',
      description: 'ربط النطاق أولاً ثم نشر الموقع',
      icon: Globe,
      color: 'green'
    },
    {
      id: 'email',
      name: 'إعداد صناديق البريد',
      description: 'إنشاء وإدارة عناوين البريد الإلكتروني',
      icon: Mail,
      color: 'purple'
    },
    {
      id: 'seo',
      name: 'إضافة لمحركات البحث',
      description: 'تسجيل الموقع في محركات البحث الرئيسية',
      icon: Search,
      color: 'orange'
    }
  ]

  const handleDomainConnection = async () => {
    if (!newDomain || !selectedHost) return

    setIsConnecting(true)
    
    // محاكاة عملية الربط
    await new Promise(resolve => setTimeout(resolve, 3000))
    
    const newConnectedDomain = {
      id: Date.now(),
      domain: newDomain,
      host: hostingProviders.find(h => h.id === selectedHost)?.name || selectedHost,
      status: 'نشط',
      ssl: true,
      email: false,
      seo: false,
      lastUpdate: 'الآن',
      traffic: '0',
      uptime: '100%'
    }
    
    setConnectedDomains(prev => [...prev, newConnectedDomain])
    setNewDomain('')
    setSelectedHost('')
    setIsConnecting(false)
  }

  const getColorClasses = (color) => {
    const colors = {
      orange: 'from-orange-600/20 to-red-600/20 border-orange-500/30',
      purple: 'from-purple-600/20 to-pink-600/20 border-purple-500/30',
      green: 'from-green-600/20 to-emerald-600/20 border-green-500/30',
      blue: 'from-blue-600/20 to-cyan-600/20 border-blue-500/30',
      gray: 'from-gray-600/20 to-slate-600/20 border-gray-500/30',
      cyan: 'from-cyan-600/20 to-blue-600/20 border-cyan-500/30'
    }
    return colors[color] || colors.blue
  }

  return (
    <div className="space-y-6">
      {/* ربط نطاق جديد */}
      <Card className="bg-black/20 backdrop-blur-lg border-white/10">
        <CardHeader>
          <CardTitle className="text-white flex items-center">
            <Plus className="w-5 h-5 mr-2" />
            ربط نطاق جديد
          </CardTitle>
          <CardDescription className="text-gray-300">
            أضف نطاق جديد واربطه بخدمة الاستضافة المفضلة لديك
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="text-white text-sm font-medium block mb-2">اسم النطاق</label>
              <Input
                placeholder="example.com"
                value={newDomain}
                onChange={(e) => setNewDomain(e.target.value)}
                className="bg-white/10 border-white/20 text-white placeholder:text-gray-400"
              />
            </div>
            <div>
              <label className="text-white text-sm font-medium block mb-2">شركة الاستضافة</label>
              <Select value={selectedHost} onValueChange={setSelectedHost}>
                <SelectTrigger className="bg-white/10 border-white/20 text-white">
                  <SelectValue placeholder="اختر شركة الاستضافة" />
                </SelectTrigger>
                <SelectContent>
                  {hostingProviders.map((provider) => (
                    <SelectItem key={provider.id} value={provider.id}>
                      {provider.name} ({provider.type})
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="flex space-x-2 rtl:space-x-reverse">
            <Button 
              onClick={handleDomainConnection}
              disabled={isConnecting || !newDomain || !selectedHost}
              className="flex-1 bg-blue-600 hover:bg-blue-700"
            >
              {isConnecting ? (
                <>
                  <Clock className="w-4 h-4 mr-2 animate-spin" />
                  جاري الربط...
                </>
              ) : (
                <>
                  <Zap className="w-4 h-4 mr-2" />
                  ربط تلقائي
                </>
              )}
            </Button>
            <Button variant="outline" className="flex-1">
              <Settings className="w-4 h-4 mr-2" />
              ربط يدوي
            </Button>
          </div>

          {isConnecting && (
            <Alert className="bg-blue-500/20 border-blue-500/30">
              <AlertDescription className="text-blue-300">
                جاري ربط النطاق {newDomain} مع {hostingProviders.find(h => h.id === selectedHost)?.name}...
              </AlertDescription>
            </Alert>
          )}
        </CardContent>
      </Card>

      {/* شركات الاستضافة */}
      <Card className="bg-black/20 backdrop-blur-lg border-white/10">
        <CardHeader>
          <CardTitle className="text-white">شركات الاستضافة المتاحة</CardTitle>
          <CardDescription className="text-gray-300">
            اختر من بين أفضل شركات الاستضافة المدعومة
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {hostingProviders.map((provider) => (
              <Card 
                key={provider.id} 
                className={`bg-gradient-to-br ${getColorClasses(provider.color)} hover:scale-105 transition-all cursor-pointer`}
              >
                <CardHeader>
                  <CardTitle className={`text-${provider.color}-400 text-lg flex items-center justify-between`}>
                    <span>{provider.name}</span>
                    <Badge variant="secondary" className={`bg-${provider.color}-500/20 text-${provider.color}-400`}>
                      {provider.type}
                    </Badge>
                  </CardTitle>
                  <CardDescription className="text-gray-300">
                    <div className="flex items-center space-x-1 rtl:space-x-reverse">
                      <span className="text-yellow-400">★</span>
                      <span>{provider.rating}</span>
                      <span className="text-lg font-bold text-white ml-2">{provider.price}</span>
                    </div>
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="text-sm text-gray-300 space-y-1 mb-4">
                    {provider.features.map((feature, index) => (
                      <li key={index} className="flex items-center">
                        <CheckCircle className="w-3 h-3 mr-2 text-green-400" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <Button 
                    className="w-full"
                    variant={selectedHost === provider.id ? 'default' : 'outline'}
                    onClick={() => setSelectedHost(provider.id)}
                  >
                    {selectedHost === provider.id ? 'محدد' : 'اختيار'}
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* خيارات النشر */}
      <Card className="bg-black/20 backdrop-blur-lg border-white/10">
        <CardHeader>
          <CardTitle className="text-white">خيارات النشر والإدارة</CardTitle>
          <CardDescription className="text-gray-300">
            أدوات متقدمة لنشر وإدارة مواقعك
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {publishingOptions.map((option) => {
              const IconComponent = option.icon
              return (
                <Button
                  key={option.id}
                  variant="outline"
                  className="h-auto p-4 justify-start hover:bg-white/10"
                >
                  <div className="flex items-start space-x-3 rtl:space-x-reverse">
                    <IconComponent className={`w-6 h-6 text-${option.color}-400 mt-1`} />
                    <div className="text-left rtl:text-right">
                      <h3 className="font-medium text-white">{option.name}</h3>
                      <p className="text-sm text-gray-400">{option.description}</p>
                    </div>
                  </div>
                </Button>
              )
            })}
          </div>
        </CardContent>
      </Card>

      {/* النطاقات المربوطة */}
      <Card className="bg-black/20 backdrop-blur-lg border-white/10">
        <CardHeader>
          <CardTitle className="text-white flex items-center justify-between">
            <span>النطاقات المربوطة ({connectedDomains.length})</span>
            <Badge variant="secondary" className="bg-green-500/20 text-green-400">
              جميع النطاقات نشطة
            </Badge>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="list" className="w-full">
            <TabsList className="grid w-full grid-cols-3 bg-white/10">
              <TabsTrigger value="list">قائمة النطاقات</TabsTrigger>
              <TabsTrigger value="analytics">التحليلات</TabsTrigger>
              <TabsTrigger value="settings">الإعدادات</TabsTrigger>
            </TabsList>

            <TabsContent value="list" className="space-y-4">
              {connectedDomains.map((domain) => (
                <div key={domain.id} className="p-4 bg-white/5 rounded-lg border border-white/10 hover:bg-white/10 transition-colors">
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <div className="flex items-center space-x-3 rtl:space-x-reverse mb-2">
                        <h3 className="text-white font-medium text-lg">{domain.domain}</h3>
                        <Badge variant="secondary" className="bg-green-500/20 text-green-400">
                          <CheckCircle className="w-3 h-3 mr-1" />
                          {domain.status}
                        </Badge>
                        {domain.ssl && (
                          <Badge variant="secondary" className="bg-blue-500/20 text-blue-400">
                            <Shield className="w-3 h-3 mr-1" />
                            SSL
                          </Badge>
                        )}
                      </div>
                      
                      <div className="flex items-center space-x-6 rtl:space-x-reverse text-sm text-gray-400">
                        <span>الاستضافة: {domain.host}</span>
                        <span>آخر تحديث: {domain.lastUpdate}</span>
                        <span>الزيارات: {domain.traffic}</span>
                        <span>وقت التشغيل: {domain.uptime}</span>
                      </div>

                      <div className="flex items-center space-x-4 rtl:space-x-reverse mt-2">
                        {domain.email && (
                          <Badge variant="outline" className="text-purple-400 border-purple-400">
                            <Mail className="w-3 h-3 mr-1" />
                            بريد إلكتروني
                          </Badge>
                        )}
                        {domain.seo && (
                          <Badge variant="outline" className="text-orange-400 border-orange-400">
                            <Search className="w-3 h-3 mr-1" />
                            محركات البحث
                          </Badge>
                        )}
                      </div>
                    </div>

                    <div className="flex items-center space-x-2 rtl:space-x-reverse">
                      <Button size="sm" variant="outline" className="hover:bg-blue-500/20">
                        <ExternalLink className="w-4 h-4 mr-1" />
                        زيارة
                      </Button>
                      <Button size="sm" variant="outline" className="hover:bg-green-500/20">
                        <Edit className="w-4 h-4 mr-1" />
                        تحرير
                      </Button>
                      <Button size="sm" variant="outline" className="hover:bg-purple-500/20">
                        <Settings className="w-4 h-4 mr-1" />
                        إدارة
                      </Button>
                      <Button size="sm" variant="outline" className="hover:bg-red-500/20">
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </TabsContent>

            <TabsContent value="analytics" className="space-y-4">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="bg-gradient-to-br from-blue-600/20 to-cyan-600/20 p-4 rounded-lg border border-blue-500/30">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-blue-400">2.1K</div>
                    <div className="text-sm text-gray-300">إجمالي الزيارات</div>
                  </div>
                </div>
                <div className="bg-gradient-to-br from-green-600/20 to-emerald-600/20 p-4 rounded-lg border border-green-500/30">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-green-400">99.8%</div>
                    <div className="text-sm text-gray-300">وقت التشغيل</div>
                  </div>
                </div>
                <div className="bg-gradient-to-br from-purple-600/20 to-pink-600/20 p-4 rounded-lg border border-purple-500/30">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-purple-400">1.2s</div>
                    <div className="text-sm text-gray-300">سرعة التحميل</div>
                  </div>
                </div>
                <div className="bg-gradient-to-br from-orange-600/20 to-red-600/20 p-4 rounded-lg border border-orange-500/30">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-orange-400">95%</div>
                    <div className="text-sm text-gray-300">نتيجة الأداء</div>
                  </div>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="settings" className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <h3 className="text-white font-medium">إعدادات DNS</h3>
                  <div className="space-y-2">
                    <Button variant="outline" className="w-full justify-start">
                      <Database className="w-4 h-4 mr-2" />
                      إدارة سجلات DNS
                    </Button>
                    <Button variant="outline" className="w-full justify-start">
                      <Shield className="w-4 h-4 mr-2" />
                      إعدادات SSL
                    </Button>
                    <Button variant="outline" className="w-full justify-start">
                      <Cloud className="w-4 h-4 mr-2" />
                      إعدادات CDN
                    </Button>
                  </div>
                </div>

                <div className="space-y-4">
                  <h3 className="text-white font-medium">إعدادات البريد</h3>
                  <div className="space-y-2">
                    <Button variant="outline" className="w-full justify-start">
                      <Mail className="w-4 h-4 mr-2" />
                      إنشاء حساب بريد
                    </Button>
                    <Button variant="outline" className="w-full justify-start">
                      <Settings className="w-4 h-4 mr-2" />
                      إعدادات SMTP
                    </Button>
                    <Button variant="outline" className="w-full justify-start">
                      <Shield className="w-4 h-4 mr-2" />
                      مكافحة الرسائل المزعجة
                    </Button>
                  </div>
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  )
}

export default DomainManager

