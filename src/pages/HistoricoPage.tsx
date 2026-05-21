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
  const [itemFilter, setItemFilter] = useState<string>('todos')

  const { data: movements, isLoading } = useMovements({
    officeId: profile?.office_id,
    type: typeFilter === 'todos' ? undefined : typeFilter,
    itemId: itemFilter === 'todos' ? undefined : itemFilter,
  })

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-100">
          <History className="h-5 w-5 text-brand-blue" />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-foreground">Histórico</h1>
          <p className="text-sm text-muted-foreground">{profile?.office.city}</p>
        </div>
      </div>

      {/* Filtros */}
      <div className="flex flex-wrap gap-4">
        <div className="space-y-1.5">
          <Label>Tipo</Label>
          <Select value={typeFilter} onValueChange={(v) => setTypeFilter(v as TFilter)}>
            <SelectTrigger className="w-40">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="todos">Todos</SelectItem>
              <SelectItem value="entrada">Entrada</SelectItem>
              <SelectItem value="saida">Saída</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-1.5">
          <Label>Item</Label>
          <Select value={itemFilter} onValueChange={setItemFilter}>
            <SelectTrigger className="w-48">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="todos">Todos os itens</SelectItem>
              {items?.map((item) => (
                <SelectItem key={item.id} value={item.id}>
                  {item.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">
            Movimentações{' '}
            <span className="text-sm font-normal text-muted-foreground">
              ({movements?.length ?? 0} registros)
            </span>
          </CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          {isLoading ? (
            <div className="flex h-40 items-center justify-center">
              <span className="text-sm text-muted-foreground">Carregando...</span>
            </div>
          ) : !movements || movements.length === 0 ? (
            <div className="flex h-40 flex-col items-center justify-center text-muted-foreground">
              <History className="mb-2 h-8 w-8" />
              <p className="text-sm">Nenhuma movimentação encontrada.</p>
            </div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Data</TableHead>
                  <TableHead>Tipo</TableHead>
                  <TableHead>Item</TableHead>
                  <TableHead className="text-right">Qtd</TableHead>
                  <TableHead>Retirado por</TableHead>
                  <TableHead>Observações</TableHead>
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
                        <Badge variant="success" className="gap-1">
                          <ArrowDownCircle className="h-3 w-3" />
                          Entrada
                        </Badge>
                      ) : (
                        <Badge variant="warning" className="gap-1">
                          <ArrowUpCircle className="h-3 w-3" />
                          Saída
                        </Badge>
                      )}
                    </TableCell>
                    <TableCell className="font-medium">{mov.item?.name ?? '—'}</TableCell>
                    <TableCell className="text-right font-mono font-semibold">
                      {mov.type === 'saida' ? '-' : '+'}
                      {mov.quantity}
                    </TableCell>
                    <TableCell>{mov.taken_by ?? <span className="text-muted-foreground">—</span>}</TableCell>
                    <TableCell className="max-w-xs truncate text-xs text-muted-foreground">
                      {mov.notes ?? '—'}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
