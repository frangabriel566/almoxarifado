import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { toast } from 'sonner'
import { Loader2, PackageMinus } from 'lucide-react'
import { useAuth } from '@/hooks/useAuth'
import { useItems, findOrCreateItem } from '@/hooks/useItems'
import { useStock } from '@/hooks/useStock'
import { useCreateMovement } from '@/hooks/useMovements'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'

const schema = z.object({
  item_name: z.string().min(1, 'Informe o nome do item'),
  quantity:  z.coerce.number().int().min(1, 'Quantidade mínima é 1'),
  taken_by:  z.string().min(2, 'Informe o nome de quem está retirando'),
  notes:     z.string().optional(),
})

type TForm = z.infer<typeof schema>

export function SaidaPage() {
  const { profile } = useAuth()
  const { data: items } = useItems()
  const { data: stock } = useStock(profile?.office_id ?? undefined)
  const { mutateAsync: createMovement } = useCreateMovement()

  const { register, handleSubmit, watch, reset, formState: { errors, isSubmitting } } =
    useForm<TForm>({ resolver: zodResolver(schema) })

  const itemName = watch('item_name') ?? ''
  const qty = watch('quantity')
  const matchedStock = stock?.find(
    (s) => s.item_name.toLowerCase() === itemName.trim().toLowerCase()
  )
  const isOverStock = matchedStock !== undefined && qty > 0 && qty > matchedStock.quantity

  const onSubmit = async (data: TForm) => {
    if (!profile) return
    if (matchedStock && data.quantity > matchedStock.quantity) {
      toast.error(`Estoque insuficiente. Disponível: ${matchedStock.quantity} unidade(s).`)
      return
    }
    try {
      const itemId = await findOrCreateItem(data.item_name)
      await createMovement({
        movement: { item_id: itemId, type: 'saida', quantity: data.quantity, taken_by: data.taken_by, notes: data.notes },
        officeId: profile.office_id!,
        userId:   profile.id,
      })
      toast.success(`Saída registrada. Retirado por: ${data.taken_by}`)
      reset()
    } catch (err) {
      console.error('Erro ao registrar saída:', err)
      toast.error('Erro ao registrar saída.')
    }
  }

  return (
    <div className="mx-auto max-w-lg space-y-6">
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-orange-100">
          <PackageMinus className="h-5 w-5 text-brand-orange" />
        </div>
        <div>
          <h1 className="text-xl font-bold text-foreground">Saída de Material</h1>
          <p className="text-sm text-muted-foreground">{profile?.office?.city}</p>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Dados da saída</CardTitle>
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
                {items?.map((item) => <option key={item.id} value={item.name} />)}
              </datalist>
              {matchedStock && (
                <p className="text-xs text-muted-foreground">
                  Disponível: <span className="font-mono font-semibold text-foreground">{matchedStock.quantity}</span> unidade(s)
                </p>
              )}
              {errors.item_name && <p className="text-xs text-destructive">{errors.item_name.message}</p>}
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="quantity">Quantidade *</Label>
              <Input
                id="quantity"
                type="number"
                min={1}
                placeholder="0"
                className={`font-mono ${isOverStock ? 'border-destructive' : ''}`}
                {...register('quantity')}
              />
              {isOverStock && <p className="text-xs text-destructive">Quantidade maior que o estoque disponível.</p>}
              {errors.quantity && <p className="text-xs text-destructive">{errors.quantity.message}</p>}
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="taken_by">Nome de quem está retirando *</Label>
              <Input id="taken_by" placeholder="Ex: João da Silva" {...register('taken_by')} />
              {errors.taken_by && <p className="text-xs text-destructive">{errors.taken_by.message}</p>}
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="notes">Observações</Label>
              <Textarea id="notes" placeholder="Ex: OS 4521, instalação..." rows={3} {...register('notes')} />
            </div>

            <Button type="submit" className="w-full" disabled={isSubmitting || isOverStock}>
              {isSubmitting && <Loader2 className="h-4 w-4 animate-spin" />}
              {isSubmitting ? 'Registrando...' : 'Confirmar Saída'}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
