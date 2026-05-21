import { useState } from 'react'
import { History, ArrowDownCircle, ArrowUpCircle } from 'lucide-react'
import { useAuth } from '@/hooks/useAuth'
import { useMovements } from '@/hooks/useMovements'
import { useItems } from '@/hooks/useItems'
import { formatDate } from '@/lib/utils'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Label } from '@/components/ui/label'

type TFilter = 'todos' | 'entrada' | 'saida'

export function HistoricoPage() {
  const { profile } = useAuth()
  const { data: items } = useItems()
  const [typeFilter, setTypeFilter] = useState<TFilter>('todos')
  const [itemFilter, setItemFilter] = useState('todos')

  const { data: movements, isLoading } = useMovements({
    officeId: profile?.office_id ?? undefined,
    type:     typeFilter === 'todos' ? undefined : typeFilter,
    itemId:   itemFilter === 'todos' ? undefined : itemFilter,
  })

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-100">
          <History className="h-5 w-5 text-brand-blue" />
        </div>
        <div>
          <h1 className="text-xl font-bold">Histórico</h1>
          <p className="text-sm text-muted-foreground">{profile?.office?.city}</p>
        </div>
      </div>

      {/* Filtros */}
      <div className="flex flex-wrap gap-3">
        <div className="space-y-1">
          <Label className="text-xs">Tipo</Label>
          <Select value={typeFilter} onValueChange={(v) => setTypeFilter(v as TFilter)}>
            <SelectTrigger className="h-8 w-32 text-xs">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="todos">Todos</SelectItem>
              <SelectItem value="entrada">Entrada</SelectItem>
              <SelectItem value="saida">Saída</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-1">
          <Label className="text-xs">Item</Label>
          <Select value={itemFilter} onValueChange={setItemFilter}>
            <SelectTrigger className="h-8 w-44 text-xs">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="todos">Todos os itens</SelectItem>
              {items?.map((item) => (
                <SelectItem key={item.id} value={item.id}>{item.name}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      <Card>
        <CardHeader className="py-3">
          <CardTitle className="text-sm font-medium text-muted-foreground">
            {movements?.length ?? 0} registro(s)
          </CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          {isLoading ? (
            <div className="flex h-40 items-center justify-center text-sm text-muted-foreground">Carregando...</div>
          ) : !movements?.length ? (
            <div className="flex h-40 flex-col items-center justify-center text-muted-foreground">
              <History className="mb-2 h-8 w-8" />
              <p className="text-sm">Nenhuma movimentação encontrada.</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Data</TableHead>
                    <TableHead>Tipo</TableHead>
                    <TableHead>Item</TableHead>
                    <TableHead className="text-right">Qtd</TableHead>
                    <TableHead>Retirado por</TableHead>
                    <TableHead>Registrado por</TableHead>
                    <TableHead>Obs.</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {movements.map((mov) => (
                    <TableRow key={mov.id}>
                      <TableCell className="whitespace-nowrap text-xs text-muted-foreground">
                        {formatDate(mov.created_at)}
                      </TableCell>
                      <TableCell>
                        {mov.type === 'entrada' ? (
                          <Badge variant="success" className="gap-1 whitespace-nowrap">
                            <ArrowDownCircle className="h-3 w-3" /> Entrada
                          </Badge>
                        ) : (
                          <Badge variant="warning" className="gap-1 whitespace-nowrap">
                            <ArrowUpCircle className="h-3 w-3" /> Saída
                          </Badge>
                        )}
                      </TableCell>
                      <TableCell className="font-medium">{mov.item?.name ?? '—'}</TableCell>
                      <TableCell className="text-right font-mono font-semibold">
                        {mov.type === 'saida' ? '-' : '+'}{mov.quantity}
                      </TableCell>
                      <TableCell className="text-sm">{mov.taken_by ?? <span className="text-muted-foreground">—</span>}</TableCell>
                      <TableCell className="text-xs text-muted-foreground">{mov.registered_by}</TableCell>
                      <TableCell className="max-w-[160px] truncate text-xs text-muted-foreground">
                        {mov.notes ?? '—'}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
