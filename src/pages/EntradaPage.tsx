import { useForm, Controller } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { toast } from 'sonner'
import { Loader2, PackagePlus } from 'lucide-react'
import { useAuth } from '@/hooks/useAuth'
import { useItems } from '@/hooks/useItems'
import { useCreateMovement } from '@/hooks/useMovements'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'

const schema = z.object({
  item_id: z.string().min(1, 'Selecione um item'),
  quantity: z.coerce.number().int().min(1, 'Quantidade mínima é 1'),
  notes: z.string().optional(),
})

type TForm = z.infer<typeof schema>

export function EntradaPage() {
  const { profile } = useAuth()
  const { data: items } = useItems()
  const { mutateAsync: createMovement } = useCreateMovement()

  const {
    register,
    handleSubmit,
    control,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<TForm>({ resolver: zodResolver(schema) })

  const onSubmit = async (data: TForm) => {
    if (!profile) return

    try {
      await createMovement({
        movement: { ...data, type: 'entrada' },
        officeId: profile.office_id,
        userId: profile.id,
      })
      toast.success('Entrada registrada com sucesso!')
      reset()
    } catch (err) {
      console.error('Erro ao registrar entrada:', err)
      toast.error('Erro ao registrar entrada. Tente novamente.')
    }
  }

  return (
    <div className="mx-auto max-w-lg space-y-6">
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-100">
          <PackagePlus className="h-5 w-5 text-emerald-600" />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-foreground">Entrada de Material</h1>
          <p className="text-sm text-muted-foreground">Registrar recebimento de equipamentos</p>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Dados da entrada</CardTitle>
          <CardDescription>{profile?.office.city}</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={(e) => void handleSubmit(onSubmit)(e)} className="space-y-5">
            <div className="space-y-1.5">
              <Label htmlFor="item_id">Item *</Label>
              <Controller
                name="item_id"
                control={control}
                render={({ field }) => (
                  <Select onValueChange={field.onChange} value={field.value}>
                    <SelectTrigger id="item_id">
                      <SelectValue placeholder="Selecione o item..." />
                    </SelectTrigger>
                    <SelectContent>
                      {items?.map((item) => (
                        <SelectItem key={item.id} value={item.id}>
                          {item.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                )}
              />
              {errors.item_id && (
                <p className="text-xs text-destructive">{errors.item_id.message}</p>
              )}
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="quantity">Quantidade *</Label>
              <Input
                id="quantity"
                type="number"
                min={1}
                placeholder="0"
                className="font-mono"
                {...register('quantity')}
              />
              {errors.quantity && (
                <p className="text-xs text-destructive">{errors.quantity.message}</p>
              )}
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="notes">Observações</Label>
              <Textarea
                id="notes"
                placeholder="Ex: Nota fiscal nº 1234, fornecedor XYZ..."
                rows={3}
                {...register('notes')}
              />
            </div>

            <Button type="submit" className="w-full bg-emerald-600 hover:bg-emerald-700" disabled={isSubmitting}>
              {isSubmitting && <Loader2 className="h-4 w-4 animate-spin" />}
              {isSubmitting ? 'Registrando...' : 'Confirmar Entrada'}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
