import React, { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Textarea } from '@/components/ui/textarea'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { 
  Copy, 
  Edit3, 
  Settings, 
  Globe, 
  Download, 
  Eye, 
  Zap, 
  Shield, 
  MessageSquare, 
  Trash2,
  ExternalLink,
  Lock,
  Unlock,
  Brain,
  Cpu,
  Database,
  Network,
  FileText,
  Image,
  Code,
  Palette,
  Search,
  Server,
  Cloud,
  Mail,
  CheckCircle,
  AlertCircle,
  Clock,
  Star,
  Rocket,
  Target,
  Monitor,
  Smartphone
} from 'lucide-react'

// استيراد المكونات الجديدة
import WebsiteCloner from './components/WebsiteCloner'
import AdvancedEditor from './components/AdvancedEditor'
import SmartOptimizer from './components/SmartOptimizer'
import DomainManager from './components/DomainManager'

import './App.css'

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [password, setPassword] = useState('')
  const [currentTab, setCurrentTab] = useState('clone')
  const [chatMessage, setChatMessage] = useState('')
  const [chatHistory, setChatHistory] = useState([])
  const [results, setResults] = useState([
    {
      id: 1,
      type: 'clone',
      title: 'نسخ موقع example.com',
      description: 'مكتمل بنجاح • منذ ساعة',
      status: 'نجح',
      icon: Copy
    },
    {
      id: 2,
      type: 'edit',
      title: 'تحرير موقع التجارة',
      description: 'مكتمل بنجاح • منذ ساعتين',
      status: 'نجح',
      icon: Edit3
    },
    {
      id: 3,
      type: 'domain',
      title: 'ربط نطاق mydomain.com',
      description: 'مكتمل بنجاح • منذ 3 ساعات',
      status: 'نجح',
      icon: Globe
    }
  ])

  const handleLogin = () => {
    if (password === 'PRIVATE_AI_2024_SECURE') {
      setIsLoggedIn(true)
    } else {
      alert('كلمة مرور خاطئة')
    }
  }

  const handleChatSubmit = () => {
    if (!chatMessage.trim()) return
    
    setChatHistory(prev => [...prev, {
      type: 'user',
      message: chatMessage,
      timestamp: new Date().toLocaleTimeString('ar-SA')
    }])
    
    // محاكاة رد الذكي
    setTimeout(() => {
      setChatHistory(prev => [...prev, {
        type: 'ai',
        message: 'تم فهم طلبك. سأقوم بتنفيذه الآن...',
        timestamp: new Date().toLocaleTimeString('ar-SA')
      }])
    }, 1000)
    
    setChatMessage('')
  }

  const deleteResult = (id) => {
    setResults(prev => prev.filter(result => result.id !== id))
  }

  const clearAllResults = () => {
    setResults([])
  }

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 flex items-center justify-center p-4">
        <Card className="w-full max-w-md bg-white/10 backdrop-blur-lg border-white/20">
          <CardHeader className="text-center">
            <div className="mx-auto w-16 h-16 bg-blue-500 rounded-full flex items-center justify-center mb-4">
              <Brain className="w-8 h-8 text-white" />
            </div>
            <CardTitle className="text-2xl text-white">أداة ذكاء رقمية</CardTitle>
            <CardDescription className="text-gray-300">منصة ذكية متقدمة وآمنة</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <label className="text-sm text-gray-300 block mb-2">كلمة المرور</label>
              <Input
                type="password"
                placeholder="أدخل كلمة المرور"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="bg-white/10 border-white/20 text-white placeholder:text-gray-400"
                onKeyPress={(e) => e.key === 'Enter' && handleLogin()}
              />
            </div>
            <Button onClick={handleLogin} className="w-full bg-blue-600 hover:bg-blue-700">
              دخول
            </Button>
            <p className="text-xs text-gray-400 text-center">محمي ومشفر</p>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-900 to-purple-900">
      {/* Header */}
      <header className="bg-black/20 backdrop-blur-lg border-b border-white/10">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-3 rtl:space-x-reverse">
            <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
              <Brain className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-white">AI WebCloner</h1>
              <p className="text-sm text-gray-300">أداة النسخ الذكية</p>
            </div>
          </div>
          <div className="flex items-center space-x-4 rtl:space-x-reverse">
            <Badge variant="secondary" className="bg-green-500/20 text-green-400">
              <Lock className="w-3 h-3 mr-1" />
              محمي
            </Badge>
            <Button variant="outline" size="sm" onClick={() => setIsLoggedIn(false)}>
              خروج آمن
            </Button>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <Tabs value={currentTab} onValueChange={setCurrentTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-8 bg-black/20 backdrop-blur-lg">
            <TabsTrigger value="clone" className="data-[state=active]:bg-blue-600">
              <Copy className="w-4 h-4 mr-2" />
              نسخ المواقع
            </TabsTrigger>
            <TabsTrigger value="editor" className="data-[state=active]:bg-purple-600">
              <Edit3 className="w-4 h-4 mr-2" />
              محرر المواقع
            </TabsTrigger>
            <TabsTrigger value="optimizer" className="data-[state=active]:bg-green-600">
              <Zap className="w-4 h-4 mr-2" />
              التحسين الذكي
            </TabsTrigger>
            <TabsTrigger value="domains" className="data-[state=active]:bg-orange-600">
              <Globe className="w-4 h-4 mr-2" />
              إدارة النطاقات
            </TabsTrigger>
            <TabsTrigger value="projects" className="data-[state=active]:bg-indigo-600">
              <FileText className="w-4 h-4 mr-2" />
              إدارة المشاريع
            </TabsTrigger>
            <TabsTrigger value="chat" className="data-[state=active]:bg-pink-600">
              <MessageSquare className="w-4 h-4 mr-2" />
              محادثة ذكية
            </TabsTrigger>
            <TabsTrigger value="results" className="data-[state=active]:bg-cyan-600">
              <Target className="w-4 h-4 mr-2" />
              نتائج الموقع
            </TabsTrigger>
            <TabsTrigger value="settings" className="data-[state=active]:bg-gray-600">
              <Settings className="w-4 h-4 mr-2" />
              الإعدادات
            </TabsTrigger>
          </TabsList>

          {/* نسخ المواقع */}
          <TabsContent value="clone">
            <WebsiteCloner />
          </TabsContent>

          {/* محرر المواقع */}
          <TabsContent value="editor">
            <AdvancedEditor />
          </TabsContent>

          {/* التحسين الذكي */}
          <TabsContent value="optimizer">
            <SmartOptimizer />
          </TabsContent>

          {/* إدارة النطاقات */}
          <TabsContent value="domains">
            <DomainManager />
          </TabsContent>

          {/* إدارة المشاريع */}
          <TabsContent value="projects" className="space-y-6">
            <Card className="bg-black/20 backdrop-blur-lg border-white/10">
              <CardHeader>
                <CardTitle className="text-white flex items-center">
                  <FileText className="w-5 h-5 mr-2" />
                  إدارة المشاريع
                </CardTitle>
                <CardDescription className="text-gray-300">
                  إدارة جميع مشاريعك ومواقعك المنسوخة والمحررة
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid gap-4">
                  <div className="flex items-center justify-between p-4 bg-white/5 rounded-lg border border-white/10">
                    <div>
                      <h3 className="text-white font-medium">مشروع التجارة الإلكترونية</h3>
                      <p className="text-gray-400 text-sm">تم النسخ والتحرير • 5 صفحات</p>
                      <p className="text-gray-500 text-xs">آخر تحديث: منذ ساعتين</p>
                    </div>
                    <div className="flex items-center space-x-2 rtl:space-x-reverse">
                      <Badge variant="secondary" className="bg-blue-500/20 text-blue-400">قيد التطوير</Badge>
                      <Button size="sm" variant="outline">
                        <Eye className="w-4 h-4 mr-1" />
                        معاينة
                      </Button>
                      <Button size="sm" variant="outline">
                        <Edit3 className="w-4 h-4 mr-1" />
                        تحرير
                      </Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* محادثة ذكية */}
          <TabsContent value="chat" className="space-y-6">
            <Card className="bg-black/20 backdrop-blur-lg border-white/10">
              <CardHeader>
                <CardTitle className="text-white flex items-center">
                  <MessageSquare className="w-5 h-5 mr-2" />
                  محادثة ذكية
                </CardTitle>
                <CardDescription className="text-gray-300">
                  تنفيذ الأوامر والطلبات من خلال المحادثة الذكية
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="h-64 bg-white/5 rounded-lg border border-white/10 p-4 overflow-y-auto">
                  {chatHistory.length === 0 ? (
                    <p className="text-gray-400 text-center">ابدأ محادثة جديدة...</p>
                  ) : (
                    <div className="space-y-3">
                      {chatHistory.map((msg, index) => (
                        <div key={index} className={`flex ${msg.type === 'user' ? 'justify-end' : 'justify-start'}`}>
                          <div className={`max-w-xs p-3 rounded-lg ${
                            msg.type === 'user' 
                              ? 'bg-blue-600 text-white' 
                              : 'bg-white/10 text-gray-300'
                          }`}>
                            <p className="text-sm">{msg.message}</p>
                            <p className="text-xs opacity-70 mt-1">{msg.timestamp}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
                <div className="flex space-x-2 rtl:space-x-reverse">
                  <Input
                    placeholder="اكتب أمرك هنا... (مثل: انسخ موقع example.com)"
                    value={chatMessage}
                    onChange={(e) => setChatMessage(e.target.value)}
                    className="bg-white/10 border-white/20 text-white placeholder:text-gray-400"
                    onKeyPress={(e) => e.key === 'Enter' && handleChatSubmit()}
                  />
                  <Button onClick={handleChatSubmit} className="bg-blue-600 hover:bg-blue-700">
                    إرسال
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* نتائج الموقع */}
          <TabsContent value="results" className="space-y-6">
            <Card className="bg-black/20 backdrop-blur-lg border-white/10">
              <CardHeader>
                <CardTitle className="text-white flex items-center">
                  <Target className="w-5 h-5 mr-2" />
                  نتائج الموقع وخدماته
                </CardTitle>
                <CardDescription className="text-gray-300">
                  عرض شامل لجميع العمليات والنتائج مع إمكانية الحذف
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                  <div className="bg-gradient-to-br from-blue-600/20 to-cyan-600/20 p-4 rounded-lg border border-blue-500/30">
                    <div className="text-2xl font-bold text-blue-400">12</div>
                    <div className="text-sm text-gray-300">مواقع منسوخة</div>
                  </div>
                  <div className="bg-gradient-to-br from-green-600/20 to-emerald-600/20 p-4 rounded-lg border border-green-500/30">
                    <div className="text-2xl font-bold text-green-400">8</div>
                    <div className="text-sm text-gray-300">مواقع محررة</div>
                  </div>
                  <div className="bg-gradient-to-br from-purple-600/20 to-pink-600/20 p-4 rounded-lg border border-purple-500/30">
                    <div className="text-2xl font-bold text-purple-400">5</div>
                    <div className="text-sm text-gray-300">نطاقات مربوطة</div>
                  </div>
                  <div className="bg-gradient-to-br from-orange-600/20 to-red-600/20 p-4 rounded-lg border border-orange-500/30">
                    <div className="text-2xl font-bold text-orange-400">3</div>
                    <div className="text-sm text-gray-300">مواقع منشورة</div>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="text-white font-medium">سجل العمليات</h3>
                    <Button variant="outline" size="sm" onClick={clearAllResults}>
                      <Trash2 className="w-4 h-4 mr-1" />
                      حذف الكل
                    </Button>
                  </div>
                  
                  <div className="space-y-3">
                    {results.map((result) => {
                      const IconComponent = result.icon
                      return (
                        <div key={result.id} className="flex items-center justify-between p-4 bg-white/5 rounded-lg border border-white/10">
                          <div className="flex items-center space-x-3 rtl:space-x-reverse">
                            <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center">
                              <IconComponent className="w-4 h-4 text-white" />
                            </div>
                            <div>
                              <h4 className="text-white font-medium">{result.title}</h4>
                              <p className="text-gray-400 text-sm">{result.description}</p>
                            </div>
                          </div>
                          <div className="flex items-center space-x-2 rtl:space-x-reverse">
                            <Badge variant="secondary" className="bg-green-500/20 text-green-400">{result.status}</Badge>
                            <Button size="sm" variant="outline" onClick={() => deleteResult(result.id)}>
                              <Trash2 className="w-4 h-4" />
                            </Button>
                          </div>
                        </div>
                      )
                    })}
                    
                    {results.length === 0 && (
                      <div className="text-center py-8">
                        <p className="text-gray-400">لا توجد نتائج لعرضها</p>
                      </div>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* الإعدادات */}
          <TabsContent value="settings" className="space-y-6">
            <Card className="bg-black/20 backdrop-blur-lg border-white/10">
              <CardHeader>
                <CardTitle className="text-white flex items-center">
                  <Settings className="w-5 h-5 mr-2" />
                  الإعدادات العامة
                </CardTitle>
                <CardDescription className="text-gray-300">
                  إعدادات النظام والأمان والتخصيص
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <h3 className="text-white font-medium">إعدادات الأمان</h3>
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <label className="text-gray-300">تفعيل المصادقة الثنائية</label>
                        <input type="checkbox" className="rounded" />
                      </div>
                      <div className="flex items-center justify-between">
                        <label className="text-gray-300">تشفير البيانات</label>
                        <input type="checkbox" defaultChecked className="rounded" />
                      </div>
                      <div className="flex items-center justify-between">
                        <label className="text-gray-300">حماية من التتبع</label>
                        <input type="checkbox" defaultChecked className="rounded" />
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <h3 className="text-white font-medium">إعدادات النسخ</h3>
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <label className="text-gray-300">نسخ تلقائي للصور</label>
                        <input type="checkbox" defaultChecked className="rounded" />
                      </div>
                      <div className="flex items-center justify-between">
                        <label className="text-gray-300">تحسين تلقائي</label>
                        <input type="checkbox" className="rounded" />
                      </div>
                      <div className="flex items-center justify-between">
                        <label className="text-gray-300">نسخ عميق افتراضي</label>
                        <input type="checkbox" className="rounded" />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <h3 className="text-white font-medium">تغيير كلمة المرور</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Input
                      type="password"
                      placeholder="كلمة المرور الحالية"
                      className="bg-white/10 border-white/20 text-white placeholder:text-gray-400"
                    />
                    <Input
                      type="password"
                      placeholder="كلمة المرور الجديدة"
                      className="bg-white/10 border-white/20 text-white placeholder:text-gray-400"
                    />
                  </div>
                  <Button className="bg-blue-600 hover:bg-blue-700">تحديث كلمة المرور</Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}

export default App

