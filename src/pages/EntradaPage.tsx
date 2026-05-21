import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { toast } from 'sonner'
import { Loader2, PackagePlus } from 'lucide-react'
import { useAuth } from '@/hooks/useAuth'
import { useItems, findOrCreateItem } from '@/hooks/useItems'
import { useCreateMovement } from '@/hooks/useMovements'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'

const schema = z.object({
  item_name: z.string().min(1, 'Informe o nome do item'),
  quantity:  z.coerce.number().int().min(1, 'Quantidade mínima é 1'),
  notes:     z.string().optional(),
})

type TForm = z.infer<typeof schema>

export function EntradaPage() {
  const { profile } = useAuth()
  const { data: items } = useItems()
  const { mutateAsync: createMovement } = useCreateMovement()

  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } =
    useForm<TForm>({ resolver: zodResolver(schema) })

  const onSubmit = async (data: TForm) => {
    if (!profile) return
    try {
      const itemId = await findOrCreateItem(data.item_name)
      await createMovement({
        movement: { item_id: itemId, type: 'entrada', quantity: data.quantity, notes: data.notes },
        officeId: profile.office_id!,
        userId:   profile.id,
      })
      toast.success('Entrada registrada!')
      reset()
    } catch (err) {
      console.error('Erro ao registrar entrada:', err)
      toast.error('Erro ao registrar entrada.')
    }
  }

  return (
    <div className="mx-auto max-w-lg space-y-6">
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-100">
          <PackagePlus className="h-5 w-5 text-emerald-600" />
        </div>
        <div>
          <h1 className="text-xl font-bold text-foreground">Entrada de Material</h1>
          <p className="text-sm text-muted-foreground">{profile?.office?.city}</p>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Dados da entrada</CardTitle>
          <CardDescription>Registrado por {profile?.full_name}</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={(e) => void handleSubmit(onSubmit)(e)} className="space-y-5">

            <div className="space-y-1.5">
              <Label htmlFor="item_name">Item / Equipamento *</Label>
              <Input
                id="item_name"
                placeholder="Ex: Roteador, Drop, Cabo..."
                list="items-list"
                autoComplete="off"
                {...register('item_name')}
              />
              <datalist id="items-list">
                {items?.map((item) => (
                  <option key={item.id} value={item.name} />
                ))}
              </datalist>
              {errors.item_name && <p className="text-xs text-destructive">{errors.item_name.message}</p>}
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="quantity">Quantidade *</Label>
              <Input id="quantity" type="number" min={1} placeholder="0" className="font-mono" {...register('quantity')} />
              {errors.quantity && <p className="text-xs text-destructive">{errors.quantity.message}</p>}
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="notes">Observações</Label>
              <Textarea id="notes" placeholder="Ex: NF nº 1234, fornecedor..." rows={3} {...register('notes')} />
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
