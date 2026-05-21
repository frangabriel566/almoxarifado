import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useForm, Controller } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { toast } from 'sonner'
import { Loader2, Eye, EyeOff } from 'lucide-react'
import { useAuth } from '@/hooks/useAuth'
import { ConnectLogo } from '@/components/ConnectLogo'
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
  const navigate   = useNavigate()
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
    <div
      className="flex min-h-screen flex-col items-center justify-center p-4"
      style={{ background: 'linear-gradient(135deg, #0d1f35 0%, #0d2d5e 60%, #0984e3 100%)' }}
    >
      {/* Logo */}
      <div className="mb-8 flex flex-col items-center">
        <ConnectLogo variant="full" light className="h-16 w-auto drop-shadow-lg" />
        <div className="mt-3 flex items-center gap-2">
          <div className="h-px w-12 bg-white/20" />
          <span className="text-xs font-medium uppercase tracking-widest text-white/50">
            Setor Almoxarifado
          </span>
          <div className="h-px w-12 bg-white/20" />
        </div>
      </div>

      {/* Card de login */}
      <Card className="w-full max-w-sm shadow-2xl">
        <CardHeader className="pb-4">
          <CardTitle className="text-xl">Acesso ao sistema</CardTitle>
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
                      {OFFICES.slice(0, 4).map((o) => (
                        <SelectItem key={o.email} value={o.email}>{o.label}</SelectItem>
                      ))}
                      <SelectItem value="admin@connect.com" className="border-t mt-1 pt-1 text-brand-blue font-medium">
                        🔐 Administrador
                      </SelectItem>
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

            <Button
              type="submit"
              className="w-full font-semibold"
              style={{ background: 'linear-gradient(90deg, #0984e3, #1565c0)' }}
              disabled={loading}
            >
              {loading && <Loader2 className="h-4 w-4 animate-spin" />}
              {loading ? 'Entrando...' : 'Entrar'}
            </Button>
          </form>
        </CardContent>
      </Card>

      <p className="mt-6 text-center text-xs text-white/30">
        Connect Provedor de Internet © {new Date().getFullYear()}
      </p>
    </div>
  )
}
