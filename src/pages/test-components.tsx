import type { NextPage } from 'next'
import Head from 'next/head'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Checkbox } from '@/components/ui/checkbox'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { CheckCircle, AlertTriangle } from 'lucide-react'

const ComponentsTest: NextPage = () => {
  return (
    <>
      <Head>
        <title>Teste de Componentes - NexaVerse</title>
      </Head>
      <main className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-8">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-4xl font-bold mb-2">✅ Teste de Componentes</h1>
          <p className="text-slate-600 mb-8">Página para validar se todos os componentes estão funcionando</p>

          {/* Alert de Sucesso */}
          <Alert className="mb-8 border-green-200 bg-green-50">
            <CheckCircle className="h-4 w-4 text-green-600" />
            <AlertDescription className="text-green-800">
              Todos os componentes foram importados com sucesso!
            </AlertDescription>
          </Alert>

          {/* Botões */}
          <Card className="mb-6">
            <CardHeader>
              <CardTitle>Botões</CardTitle>
              <CardDescription>Diferentes variantes de botões</CardDescription>
            </CardHeader>
            <CardContent className="flex flex-wrap gap-4">
              <Button>Default Button</Button>
              <Button variant="secondary">Secondary</Button>
              <Button variant="destructive">Destructive</Button>
              <Button variant="outline">Outline</Button>
              <Button variant="ghost">Ghost</Button>
              <Button disabled>Disabled</Button>
            </CardContent>
          </Card>

          {/* Badges */}
          <Card className="mb-6">
            <CardHeader>
              <CardTitle>Badges</CardTitle>
              <CardDescription>Diferentes estilos de badges</CardDescription>
            </CardHeader>
            <CardContent className="flex flex-wrap gap-4">
              <Badge>Default</Badge>
              <Badge variant="secondary">Secondary</Badge>
              <Badge variant="destructive">Destructive</Badge>
              <Badge variant="outline">Outline</Badge>
            </CardContent>
          </Card>

          {/* Form Elements */}
          <Card className="mb-6">
            <CardHeader>
              <CardTitle>Elementos de Formulário</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="input">Input Text</Label>
                <Input id="input" placeholder="Digite algo..." />
              </div>

              <div className="flex items-center space-x-2">
                <Checkbox id="terms" />
                <Label htmlFor="terms">Aceitar termos</Label>
              </div>

              <div className="space-y-2">
                <Label htmlFor="select">Seletor</Label>
                <Select>
                  <SelectTrigger id="select">
                    <SelectValue placeholder="Selecione uma opção" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="opt1">Opção 1</SelectItem>
                    <SelectItem value="opt2">Opção 2</SelectItem>
                    <SelectItem value="opt3">Opção 3</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          {/* Tabs */}
          <Card className="mb-6">
            <CardHeader>
              <CardTitle>Abas (Tabs)</CardTitle>
            </CardHeader>
            <CardContent>
              <Tabs defaultValue="tab1">
                <TabsList>
                  <TabsTrigger value="tab1">Tab 1</TabsTrigger>
                  <TabsTrigger value="tab2">Tab 2</TabsTrigger>
                  <TabsTrigger value="tab3">Tab 3</TabsTrigger>
                </TabsList>
                <TabsContent value="tab1" className="mt-4">
                  Conteúdo da primeira aba
                </TabsContent>
                <TabsContent value="tab2" className="mt-4">
                  Conteúdo da segunda aba
                </TabsContent>
                <TabsContent value="tab3" className="mt-4">
                  Conteúdo da terceira aba
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>

          {/* Icons */}
          <Card className="mb-6">
            <CardHeader>
              <CardTitle>Ícones (Lucide React)</CardTitle>
            </CardHeader>
            <CardContent className="flex gap-4 text-2xl">
              <CheckCircle className="text-green-600" />
              <AlertTriangle className="text-yellow-600" />
            </CardContent>
          </Card>

          {/* Status */}
          <Card className="bg-gradient-to-r from-green-50 to-emerald-50">
            <CardHeader>
              <CardTitle className="text-green-900">✨ Resultado</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-green-800 font-semibold">
                🎉 Todos os componentes estão importados e funcionando corretamente!
              </p>
              <p className="text-sm text-green-700 mt-2">
                Se esta página carregou sem erros, todos os componentes do shadcn/ui estão prontos para uso.
              </p>
            </CardContent>
          </Card>
        </div>
      </main>
    </>
  )
}

export default ComponentsTest
