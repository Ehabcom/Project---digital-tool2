import React, { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Badge } from '@/components/ui/badge'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { 
  Edit3, 
  FileText, 
  Image, 
  Code, 
  Palette, 
  Plus, 
  Trash2, 
  Save, 
  Eye,
  Type,
  Layout,
  Layers,
  Settings,
  Monitor,
  Smartphone,
  Tablet
} from 'lucide-react'

const AdvancedEditor = () => {
  const [selectedSite, setSelectedSite] = useState(null)
  const [editorMode, setEditorMode] = useState('visual')
  const [previewMode, setPreviewMode] = useState('desktop')
  const [currentPage, setCurrentPage] = useState('home')
  
  const mockSites = [
    {
      id: 1,
      name: 'موقع التجارة الإلكترونية',
      url: 'https://example-store.com',
      pages: ['home', 'products', 'about', 'contact'],
      lastModified: 'منذ ساعة'
    },
    {
      id: 2,
      name: 'موقع الشركة',
      url: 'https://company-site.com',
      pages: ['home', 'services', 'team', 'contact'],
      lastModified: 'منذ يومين'
    }
  ]

  const editorTools = [
    {
      category: 'النصوص والمحتوى',
      tools: [
        { id: 'text', name: 'تحرير النصوص', icon: FileText, description: 'تعديل النصوص والعناوين' },
        { id: 'typography', name: 'الخطوط والتنسيق', icon: Type, description: 'تغيير الخطوط والأحجام' },
        { id: 'content', name: 'إدارة المحتوى', icon: Layers, description: 'إضافة وحذف المحتوى' }
      ]
    },
    {
      category: 'الوسائط والصور',
      tools: [
        { id: 'images', name: 'إدارة الصور', icon: Image, description: 'رفع وتعديل الصور' },
        { id: 'gallery', name: 'معرض الصور', icon: Layout, description: 'إنشاء معارض الصور' },
        { id: 'media', name: 'الوسائط المتعددة', icon: Monitor, description: 'فيديوهات وملفات صوتية' }
      ]
    },
    {
      category: 'التصميم والألوان',
      tools: [
        { id: 'colors', name: 'الألوان والخطوط', icon: Palette, description: 'تخصيص الألوان والخطوط' },
        { id: 'layout', name: 'تخطيط الصفحة', icon: Layout, description: 'تعديل تخطيط العناصر' },
        { id: 'themes', name: 'القوالب والثيمات', icon: Settings, description: 'تطبيق قوالب جاهزة' }
      ]
    },
    {
      category: 'الأكواد والتطوير',
      tools: [
        { id: 'html', name: 'تحرير HTML', icon: Code, description: 'تعديل كود HTML مباشرة' },
        { id: 'css', name: 'تحرير CSS', icon: Code, description: 'تخصيص الأنماط' },
        { id: 'js', name: 'تحرير JavaScript', icon: Code, description: 'إضافة وظائف تفاعلية' }
      ]
    }
  ]

  const arabicFonts = [
    'Cairo', 'Amiri', 'Noto Sans Arabic', 'Tajawal', 'Almarai', 'Changa', 'Markazi Text'
  ]

  const englishFonts = [
    'Arial', 'Helvetica', 'Times New Roman', 'Georgia', 'Verdana', 'Roboto', 'Open Sans'
  ]

  const colorPalettes = [
    { name: 'الأزرق الكلاسيكي', colors: ['#1e40af', '#3b82f6', '#60a5fa', '#93c5fd'] },
    { name: 'الأخضر الطبيعي', colors: ['#166534', '#16a34a', '#4ade80', '#86efac'] },
    { name: 'البنفسجي الأنيق', colors: ['#7c3aed', '#8b5cf6', '#a78bfa', '#c4b5fd'] },
    { name: 'البرتقالي الدافئ', colors: ['#ea580c', '#f97316', '#fb923c', '#fdba74'] }
  ]

  return (
    <div className="space-y-6">
      {/* اختيار الموقع للتحرير */}
      <Card className="bg-black/20 backdrop-blur-lg border-white/10">
        <CardHeader>
          <CardTitle className="text-white flex items-center">
            <Edit3 className="w-5 h-5 mr-2" />
            اختيار الموقع للتحرير
          </CardTitle>
          <CardDescription className="text-gray-300">
            اختر الموقع المنسوخ الذي تريد تحريره
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-3">
            {mockSites.map((site) => (
              <div 
                key={site.id}
                className={`p-4 rounded-lg border cursor-pointer transition-all ${
                  selectedSite?.id === site.id 
                    ? 'bg-blue-500/20 border-blue-500/50' 
                    : 'bg-white/5 border-white/10 hover:bg-white/10'
                }`}
                onClick={() => setSelectedSite(site)}
              >
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-white font-medium">{site.name}</h3>
                    <p className="text-gray-400 text-sm">{site.url}</p>
                    <p className="text-gray-500 text-xs">آخر تعديل: {site.lastModified}</p>
                  </div>
                  <div className="flex items-center space-x-2 rtl:space-x-reverse">
                    <Badge variant="secondary" className="bg-green-500/20 text-green-400">
                      {site.pages.length} صفحات
                    </Badge>
                    {selectedSite?.id === site.id && (
                      <Badge variant="secondary" className="bg-blue-500/20 text-blue-400">
                        محدد
                      </Badge>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {selectedSite && (
        <>
          {/* شريط أدوات المحرر */}
          <Card className="bg-black/20 backdrop-blur-lg border-white/10">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4 rtl:space-x-reverse">
                  <Select value={currentPage} onValueChange={setCurrentPage}>
                    <SelectTrigger className="w-40 bg-white/10 border-white/20 text-white">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {selectedSite.pages.map((page) => (
                        <SelectItem key={page} value={page}>
                          {page === 'home' ? 'الصفحة الرئيسية' : 
                           page === 'products' ? 'المنتجات' :
                           page === 'about' ? 'من نحن' :
                           page === 'contact' ? 'اتصل بنا' :
                           page === 'services' ? 'الخدمات' :
                           page === 'team' ? 'الفريق' : page}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>

                  <div className="flex items-center space-x-2 rtl:space-x-reverse">
                    <Button
                      size="sm"
                      variant={previewMode === 'desktop' ? 'default' : 'outline'}
                      onClick={() => setPreviewMode('desktop')}
                    >
                      <Monitor className="w-4 h-4" />
                    </Button>
                    <Button
                      size="sm"
                      variant={previewMode === 'tablet' ? 'default' : 'outline'}
                      onClick={() => setPreviewMode('tablet')}
                    >
                      <Tablet className="w-4 h-4" />
                    </Button>
                    <Button
                      size="sm"
                      variant={previewMode === 'mobile' ? 'default' : 'outline'}
                      onClick={() => setPreviewMode('mobile')}
                    >
                      <Smartphone className="w-4 h-4" />
                    </Button>
                  </div>
                </div>

                <div className="flex items-center space-x-2 rtl:space-x-reverse">
                  <Button size="sm" variant="outline">
                    <Eye className="w-4 h-4 mr-1" />
                    معاينة
                  </Button>
                  <Button size="sm" className="bg-green-600 hover:bg-green-700">
                    <Save className="w-4 h-4 mr-1" />
                    حفظ
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* واجهة المحرر */}
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
            {/* لوحة الأدوات */}
            <div className="lg:col-span-1">
              <Card className="bg-black/20 backdrop-blur-lg border-white/10">
                <CardHeader>
                  <CardTitle className="text-white text-lg">أدوات التحرير</CardTitle>
                </CardHeader>
                <CardContent>
                  <Tabs defaultValue="tools" className="w-full">
                    <TabsList className="grid w-full grid-cols-2 bg-white/10">
                      <TabsTrigger value="tools">الأدوات</TabsTrigger>
                      <TabsTrigger value="styles">الأنماط</TabsTrigger>
                    </TabsList>
                    
                    <TabsContent value="tools" className="space-y-4">
                      {editorTools.map((category) => (
                        <div key={category.category}>
                          <h4 className="text-white font-medium text-sm mb-2">{category.category}</h4>
                          <div className="space-y-1">
                            {category.tools.map((tool) => {
                              const IconComponent = tool.icon
                              return (
                                <Button
                                  key={tool.id}
                                  variant="ghost"
                                  size="sm"
                                  className="w-full justify-start text-gray-300 hover:text-white hover:bg-white/10"
                                >
                                  <IconComponent className="w-4 h-4 mr-2" />
                                  {tool.name}
                                </Button>
                              )
                            })}
                          </div>
                        </div>
                      ))}
                    </TabsContent>
                    
                    <TabsContent value="styles" className="space-y-4">
                      <div>
                        <h4 className="text-white font-medium text-sm mb-2">الخطوط العربية</h4>
                        <Select>
                          <SelectTrigger className="bg-white/10 border-white/20 text-white">
                            <SelectValue placeholder="اختر خط عربي" />
                          </SelectTrigger>
                          <SelectContent>
                            {arabicFonts.map((font) => (
                              <SelectItem key={font} value={font}>{font}</SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>

                      <div>
                        <h4 className="text-white font-medium text-sm mb-2">الخطوط الإنجليزية</h4>
                        <Select>
                          <SelectTrigger className="bg-white/10 border-white/20 text-white">
                            <SelectValue placeholder="اختر خط إنجليزي" />
                          </SelectTrigger>
                          <SelectContent>
                            {englishFonts.map((font) => (
                              <SelectItem key={font} value={font}>{font}</SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>

                      <div>
                        <h4 className="text-white font-medium text-sm mb-2">لوحات الألوان</h4>
                        <div className="space-y-2">
                          {colorPalettes.map((palette) => (
                            <div key={palette.name} className="p-2 bg-white/5 rounded border border-white/10">
                              <p className="text-xs text-gray-300 mb-1">{palette.name}</p>
                              <div className="flex space-x-1 rtl:space-x-reverse">
                                {palette.colors.map((color, index) => (
                                  <div
                                    key={index}
                                    className="w-6 h-6 rounded cursor-pointer border border-white/20"
                                    style={{ backgroundColor: color }}
                                  />
                                ))}
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </TabsContent>
                  </Tabs>
                </CardContent>
              </Card>
            </div>

            {/* منطقة المعاينة */}
            <div className="lg:col-span-3">
              <Card className="bg-black/20 backdrop-blur-lg border-white/10">
                <CardHeader>
                  <CardTitle className="text-white flex items-center justify-between">
                    <span>معاينة مباشرة - {currentPage}</span>
                    <Badge variant="secondary" className="bg-blue-500/20 text-blue-400">
                      {previewMode === 'desktop' ? 'سطح المكتب' : 
                       previewMode === 'tablet' ? 'تابلت' : 'موبايل'}
                    </Badge>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className={`bg-white rounded-lg border-2 border-gray-300 mx-auto ${
                    previewMode === 'desktop' ? 'w-full h-96' :
                    previewMode === 'tablet' ? 'w-3/4 h-80' :
                    'w-1/2 h-96'
                  }`}>
                    <div className="p-6 h-full flex flex-col">
                      <div className="flex items-center justify-between mb-4">
                        <h1 className="text-2xl font-bold text-gray-800">
                          {selectedSite.name}
                        </h1>
                        <div className="flex space-x-2">
                          <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                          <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                          <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                        </div>
                      </div>
                      
                      <div className="flex-1 bg-gray-50 rounded p-4">
                        <div className="text-center">
                          <h2 className="text-xl font-semibold text-gray-700 mb-2">
                            {currentPage === 'home' ? 'مرحباً بكم في موقعنا' :
                             currentPage === 'products' ? 'منتجاتنا المميزة' :
                             currentPage === 'about' ? 'من نحن' :
                             'صفحة ' + currentPage}
                          </h2>
                          <p className="text-gray-600 mb-4">
                            هذا نص تجريبي يمكن تحريره من خلال المحرر المرئي
                          </p>
                          <div className="grid grid-cols-2 gap-4">
                            <div className="bg-blue-100 p-3 rounded">
                              <h3 className="font-medium text-blue-800">عنصر 1</h3>
                              <p className="text-sm text-blue-600">وصف العنصر</p>
                            </div>
                            <div className="bg-green-100 p-3 rounded">
                              <h3 className="font-medium text-green-800">عنصر 2</h3>
                              <p className="text-sm text-green-600">وصف العنصر</p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="mt-4 text-center">
                    <p className="text-gray-400 text-sm">
                      انقر على أي عنصر في المعاينة لتحريره مباشرة
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </>
      )}
    </div>
  )
}

export default AdvancedEditor

