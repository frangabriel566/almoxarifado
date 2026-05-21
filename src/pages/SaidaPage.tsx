import { useForm, Controller } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { toast } from 'sonner'
import { Loader2, PackageMinus } from 'lucide-react'
import { useAuth } from '@/hooks/useAuth'
import { useItems } from '@/hooks/useItems'
import { useStock } from '@/hooks/useStock'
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
  taken_by: z.string().min(2, 'Informe o nome de quem está retirando'),
  notes: z.string().optional(),
})

type TForm = z.infer<typeof schema>

export function SaidaPage() {
  const { profile } = useAuth()
  const { data: items } = useItems()
  const { data: stock } = useStock(profile?.office_id)
  const { mutateAsync: createMovement } = useCreateMovement()

  const {
    register,
    handleSubmit,
    control,
    watch,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<TForm>({ resolver: zodResolver(schema) })

  const selectedItemId = watch('item_id')
  const selectedStock = stock?.find((s) => s.item_id === selectedItemId)
  const quantityRequested = watch('quantity')

  const isOverStock =
    selectedStock !== undefined &&
    quantityRequested > 0 &&
    quantityRequested > selectedStock.quantity

  const onSubmit = async (data: TForm) => {
    if (!profile) return

    if (selectedStock && data.quantity > selectedStock.quantity) {
      toast.error(
        `Estoque insuficiente. Disponível: ${selectedStock.quantity} ${selectedStock.unit}.`,
      )
      return
    }

    try {
      await createMovement({
        movement: { ...data, type: 'saida' },
        officeId: profile.office_id,
        userId: profile.id,
      })
      toast.success(`Saída registrada. Retirado por: ${data.taken_by}`)
      reset()
    } catch (err) {
      console.error('Erro ao registrar saída:', err)
      toast.error('Erro ao registrar saída. Tente novamente.')
    }
  }

  return (
    <div className="mx-auto max-w-lg space-y-6">
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-orange-100">
          <PackageMinus className="h-5 w-5 text-brand-orange" />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-foreground">Saída de Material</h1>
          <p className="text-sm text-muted-foreground">Registrar retirada de equipamentos</p>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Dados da saída</CardTitle>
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
                      {items?.map((item) => {
                        const itemStock = stock?.find((s) => s.item_id === item.id)
                        return (
                          <SelectItem key={item.id} value={item.id}>
                            {item.name}
                            {itemStock !== undefined && (
                              <span className="ml-2 text-muted-foreground">
                                ({itemStock.quantity} disponíveis)
                              </span>
                            )}
                          </SelectItem>
                        )
                      })}
                    </SelectContent>
                  </Select>
                )}
              />
              {errors.item_id && (
                <p className="text-xs text-destructive">{errors.item_id.message}</p>
              )}
              {selectedStock && (
                <p className="text-xs text-muted-foreground">
                  Disponível em estoque:{' '}
                  <span className="font-mono font-semibold text-foreground">
                    {selectedStock.quantity}
                  </span>{' '}
                  {selectedStock.unit}
                </p>
              )}
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="quantity">Quantidade *</Label>
              <Input
                id="quantity"
                type="number"
                min={1}
                max={selectedStock?.quantity}
                placeholder="0"
                className={`font-mono ${isOverStock ? 'border-destructive ring-destructive' : ''}`}
                {...register('quantity')}
              />
              {errors.quantity && (
                <p className="text-xs text-destructive">{errors.quantity.message}</p>
              )}
              {isOverStock && (
                <p className="text-xs text-destructive">
                  Quantidade maior que o estoque disponível ({selectedStock?.quantity}).
                </p>
              )}
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="taken_by">Nome de quem está retirando *</Label>
              <Input
                id="taken_by"
                placeholder="Ex: João da Silva"
                {...register('taken_by')}
              />
              {errors.taken_by && (
                <p className="text-xs text-destructive">{errors.taken_by.message}</p>
              )}
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="notes">Observações</Label>
              <Textarea
                id="notes"
                placeholder="Ex: OS 4521, instalação em Rua XV..."
                rows={3}
                {...register('notes')}
              />
            </div>

            <Button
              type="submit"
              className="w-full"
              variant="default"
              disabled={isSubmitting || isOverStock}
            >
              {isSubmitting && <Loader2 className="h-4 w-4 animate-spin" />}
              {isSubmitting ? 'Registrando...' : 'Confirmar Saída'}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
