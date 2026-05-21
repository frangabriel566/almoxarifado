import { useState } from 'react'
import { useForm, Controller } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { toast } from 'sonner'
import { Users, Plus, Pencil, KeyRound, Loader2, Eye, EyeOff } from 'lucide-react'
import { useAllUsers, useAllOffices, useCreateUser, useUpdateUser, useResetPassword } from '@/hooks/useAdmin'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'

// ── schemas ──────────────────────────────────────────────────
const createSchema = z.object({
  fullName: z.string().min(2, 'Informe o nome'),
  officeId: z.string().min(1, 'Selecione a cidade'),
  email:    z.string().email('E-mail inválido'),
  password: z.string().min(6, 'Mínimo 6 caracteres'),
})

const editSchema = z.object({
  fullName: z.string().min(2, 'Informe o nome'),
  officeId: z.string(),
})

const passSchema = z.object({
  password: z.string().min(6, 'Mínimo 6 caracteres'),
})

type TCreateForm = z.infer<typeof createSchema>
type TEditForm   = z.infer<typeof editSchema>
type TPassForm   = z.infer<typeof passSchema>

// ── componente principal ──────────────────────────────────────
export function AdminPage() {
  const { data: users, isLoading } = useAllUsers()
  const { data: offices } = useAllOffices()
  const createUser   = useCreateUser()
  const updateUser   = useUpdateUser()
  const resetPass    = useResetPassword()

  const [mode, setMode] = useState<'list' | 'create' | 'edit' | 'pass'>('list')
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const [showPass, setShowPass] = useState(false)

  const createForm = useForm<TCreateForm>({ resolver: zodResolver(createSchema) })
  const editForm   = useForm<TEditForm>({ resolver: zodResolver(editSchema) })
  const passForm   = useForm<TPassForm>({ resolver: zodResolver(passSchema) })

  const selectedUser = users?.find((u) => u.id === selectedId)

  // ── handlers ──────────────────────────────────────────────
  const handleCreate = async (data: TCreateForm) => {
    try {
      await createUser.mutateAsync({ email: data.email, password: data.password, fullName: data.fullName, officeId: data.officeId })
      toast.success('Usuário criado com sucesso!')
      createForm.reset()
      setMode('list')
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Erro ao criar usuário.'
      if (msg.includes('Chave de serviço')) {
        toast.error('Configure VITE_SUPABASE_SERVICE_KEY no .env.local para criar usuários.')
      } else {
        toast.error(msg)
      }
    }
  }

  const handleEdit = async (data: TEditForm) => {
    if (!selectedId) return
    try {
      await updateUser.mutateAsync({ id: selectedId, fullName: data.fullName, officeId: data.officeId || null })
      toast.success('Usuário atualizado!')
      setMode('list')
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Erro ao atualizar.')
    }
  }

  const handlePass = async (data: TPassForm) => {
    if (!selectedId) return
    try {
      await resetPass.mutateAsync({ id: selectedId, password: data.password })
      toast.success('Senha alterada com sucesso!')
      passForm.reset()
      setMode('list')
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Erro ao alterar senha.'
      if (msg.includes('Chave de serviço')) {
        toast.error('Configure VITE_SUPABASE_SERVICE_KEY no .env.local para alterar senhas.')
      } else {
        toast.error(msg)
      }
    }
  }

  // ── render ────────────────────────────────────────────────
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-brand-blue/10">
            <Users className="h-5 w-5 text-brand-blue" />
          </div>
          <div>
            <h1 className="text-xl font-bold">Gerenciar Usuários</h1>
            <p className="text-sm text-muted-foreground">Adicionar e editar acessos</p>
          </div>
        </div>
        {mode === 'list' && (
          <Button size="sm" onClick={() => setMode('create')} className="gap-2">
            <Plus className="h-4 w-4" /> Novo usuário
          </Button>
        )}
        {mode !== 'list' && (
          <Button size="sm" variant="ghost" onClick={() => setMode('list')}>← Voltar</Button>
        )}
      </div>

      {/* ── LISTA ── */}
      {mode === 'list' && (
        <Card>
          <CardContent className="p-0">
            {isLoading ? (
              <div className="flex h-40 items-center justify-center text-sm text-muted-foreground">Carregando...</div>
            ) : (
              <div className="divide-y">
                {users?.map((user) => (
                  <div key={user.id} className="flex items-center justify-between px-4 py-3 hover:bg-muted/30">
                    <div>
                      <p className="font-medium text-foreground">{user.full_name}</p>
                      <p className="text-xs text-muted-foreground">
                        {user.office?.city ?? 'Sem cidade'} ·{' '}
                        <Badge variant={user.role === 'admin' ? 'default' : 'secondary'} className="text-[10px]">
                          {user.role === 'admin' ? 'Admin' : 'Atendente'}
                        </Badge>
                      </p>
                    </div>
                    <div className="flex gap-2">
                      <Button
                        size="sm" variant="ghost"
                        onClick={() => {
                          setSelectedId(user.id)
                          editForm.reset({ fullName: user.full_name, officeId: user.office_id ?? '' })
                          setMode('edit')
                        }}
                      >
                        <Pencil className="h-4 w-4" />
                      </Button>
                      <Button
                        size="sm" variant="ghost"
                        onClick={() => { setSelectedId(user.id); passForm.reset(); setMode('pass') }}
                      >
                        <KeyRound className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      )}

      {/* ── CRIAR ── */}
      {mode === 'create' && (
        <Card>
          <CardHeader><CardTitle className="text-base">Novo Usuário</CardTitle></CardHeader>
          <CardContent>
            <form onSubmit={(e) => void createForm.handleSubmit(handleCreate)(e)} className="space-y-4">
              <div className="space-y-1.5">
                <Label>Nome completo</Label>
                <Input placeholder="Ex: Maria Silva" {...createForm.register('fullName')} />
                {createForm.formState.errors.fullName && <p className="text-xs text-destructive">{createForm.formState.errors.fullName.message}</p>}
              </div>
              <div className="space-y-1.5">
                <Label>Cidade / Escritório</Label>
                <Controller name="officeId" control={createForm.control} render={({ field }) => (
                  <Select onValueChange={field.onChange} value={field.value}>
                    <SelectTrigger><SelectValue placeholder="Selecione..." /></SelectTrigger>
                    <SelectContent>
                      {offices?.map((o) => <SelectItem key={o.id} value={o.id}>{o.city}</SelectItem>)}
                    </SelectContent>
                  </Select>
                )} />
                {createForm.formState.errors.officeId && <p className="text-xs text-destructive">{createForm.formState.errors.officeId.message}</p>}
              </div>
              <div className="space-y-1.5">
                <Label>E-mail de acesso</Label>
                <Input type="email" placeholder="atendente@connect.com" {...createForm.register('email')} />
                {createForm.formState.errors.email && <p className="text-xs text-destructive">{createForm.formState.errors.email.message}</p>}
              </div>
              <div className="space-y-1.5">
                <Label>Senha</Label>
                <div className="relative">
                  <Input type={showPass ? 'text' : 'password'} placeholder="Mínimo 6 caracteres" className="pr-10" {...createForm.register('password')} />
                  <button type="button" onClick={() => setShowPass(v => !v)} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground">
                    {showPass ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
                {createForm.formState.errors.password && <p className="text-xs text-destructive">{createForm.formState.errors.password.message}</p>}
              </div>
              <Button type="submit" className="w-full" disabled={createUser.isPending}>
                {createUser.isPending && <Loader2 className="h-4 w-4 animate-spin" />}
                {createUser.isPending ? 'Criando...' : 'Criar Usuário'}
              </Button>
            </form>
          </CardContent>
        </Card>
      )}

      {/* ── EDITAR ── */}
      {mode === 'edit' && selectedUser && (
        <Card>
          <CardHeader><CardTitle className="text-base">Editar — {selectedUser.full_name}</CardTitle></CardHeader>
          <CardContent>
            <form onSubmit={(e) => void editForm.handleSubmit(handleEdit)(e)} className="space-y-4">
              <div className="space-y-1.5">
                <Label>Nome completo</Label>
                <Input {...editForm.register('fullName')} />
                {editForm.formState.errors.fullName && <p className="text-xs text-destructive">{editForm.formState.errors.fullName.message}</p>}
              </div>
              <div className="space-y-1.5">
                <Label>Cidade / Escritório</Label>
                <Controller name="officeId" control={editForm.control} render={({ field }) => (
                  <Select onValueChange={field.onChange} value={field.value}>
                    <SelectTrigger><SelectValue placeholder="Selecione..." /></SelectTrigger>
                    <SelectContent>
                      {offices?.map((o) => <SelectItem key={o.id} value={o.id}>{o.city}</SelectItem>)}
                    </SelectContent>
                  </Select>
                )} />
              </div>
              <Button type="submit" className="w-full" disabled={updateUser.isPending}>
                {updateUser.isPending && <Loader2 className="h-4 w-4 animate-spin" />}
                Salvar alterações
              </Button>
            </form>
          </CardContent>
        </Card>
      )}

      {/* ── TROCAR SENHA ── */}
      {mode === 'pass' && selectedUser && (
        <Card>
          <CardHeader><CardTitle className="text-base">Nova senha — {selectedUser.full_name}</CardTitle></CardHeader>
          <CardContent>
            <form onSubmit={(e) => void passForm.handleSubmit(handlePass)(e)} className="space-y-4">
              <div className="space-y-1.5">
                <Label>Nova senha</Label>
                <div className="relative">
                  <Input type={showPass ? 'text' : 'password'} placeholder="Mínimo 6 caracteres" className="pr-10" {...passForm.register('password')} />
                  <button type="button" onClick={() => setShowPass(v => !v)} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground">
                    {showPass ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
                {passForm.formState.errors.password && <p className="text-xs text-destructive">{passForm.formState.errors.password.message}</p>}
              </div>
              <Button type="submit" className="w-full" disabled={resetPass.isPending}>
                {resetPass.isPending && <Loader2 className="h-4 w-4 animate-spin" />}
                Alterar senha
              </Button>
            </form>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
