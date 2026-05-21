import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useForm, Controller } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { toast } from 'sonner'
import { Loader2, Eye, EyeOff } from 'lucide-react'
import { useAuth } from '@/hooks/useAuth'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'

const OFFICES = [
  { label: 'Nossa Senhora dos Remédios', email: 'nossasenhora@connect.com' },
  { label: 'Porto',                      email: 'porto@connect.com' },
  { label: 'Miguel Alves',               email: 'miguelalves@connect.com' },
  { label: 'Barras',                     email: 'barras@connect.com' },
  { label: 'Administrador',              email: 'admin@connect.com' },
]

const schema = z.object({
  office:   z.string().min(1, 'Selecione o escritório'),
  password: z.string().min(1, 'Informe a senha'),
})

type TForm = z.infer<typeof schema>

export function LoginPage() {
  const { login } = useAuth()
  const navigate = useNavigate()
  const [loading, setLoading]   = useState(false)
  const [showPass, setShowPass] = useState(false)

  const { register, handleSubmit, control, formState: { errors } } =
    useForm<TForm>({ resolver: zodResolver(schema) })

  const onSubmit = async (data: TForm) => {
    const office = OFFICES.find((o) => o.email === data.office)
    if (!office) return
    setLoading(true)
    try {
      await login(office.email, data.password)
      void navigate(office.email === 'admin@connect.com' ? '/admin/dashboard' : '/dashboard')
    } catch {
      toast.error('Usuário ou senha incorretos.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-brand-navy p-4">
      <div className="w-full max-w-sm">

        {/* Logo / identidade */}
        <div className="mb-8 flex flex-col items-center gap-3 text-center">
          {/* placeholder — troque por <img src="/logo.png" className="h-16 w-auto" /> */}
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-brand-orange text-2xl font-bold text-white shadow-lg">
            C
          </div>
          <div>
            <h1 className="text-2xl font-bold text-white">Connect</h1>
            <p className="text-sm text-blue-300">Setor Almoxarifado</p>
          </div>
        </div>

        <Card>
          <CardHeader className="pb-4">
            <CardTitle>Entrar</CardTitle>
            <CardDescription>Selecione seu escritório e informe a senha.</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={(e) => void handleSubmit(onSubmit)(e)} className="space-y-4">

              <div className="space-y-1.5">
                <Label>Escritório / Cidade</Label>
                <Controller
                  name="office"
                  control={control}
                  render={({ field }) => (
                    <Select onValueChange={field.onChange} value={field.value}>
                      <SelectTrigger>
                        <SelectValue placeholder="Selecione..." />
                      </SelectTrigger>
                      <SelectContent>
                        {OFFICES.map((o) => (
                          <SelectItem key={o.email} value={o.email}>
                            {o.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  )}
                />
                {errors.office && <p className="text-xs text-destructive">{errors.office.message}</p>}
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="password">Senha</Label>
                <div className="relative">
                  <Input
                    id="password"
                    type={showPass ? 'text' : 'password'}
                    autoComplete="current-password"
                    className="pr-10"
                    {...register('password')}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPass((v) => !v)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                    tabIndex={-1}
                  >
                    {showPass ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
                {errors.password && <p className="text-xs text-destructive">{errors.password.message}</p>}
              </div>

              <Button type="submit" className="w-full" disabled={loading}>
                {loading && <Loader2 className="h-4 w-4 animate-spin" />}
                {loading ? 'Entrando...' : 'Entrar'}
              </Button>
            </form>
          </CardContent>
        </Card>

        <p className="mt-6 text-center text-xs text-blue-400">
          Connect Provedor de Internet · Almoxarifado
        </p>
      </div>
    </div>
  )
}
