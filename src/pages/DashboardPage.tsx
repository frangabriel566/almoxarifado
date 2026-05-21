import { Package, AlertTriangle } from 'lucide-react'
import { useAuth } from '@/hooks/useAuth'
import { useStock } from '@/hooks/useStock'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'

export function DashboardPage() {
  const { profile } = useAuth()
  const { data: stock, isLoading } = useStock(profile?.office_id ?? undefined)

  const totalItems = stock?.reduce((sum, row) => sum + row.quantity, 0) ?? 0
  const lowStockItems = stock?.filter((row) => row.quantity <= 5) ?? []

  if (isLoading) {
    return (
      <div className="flex h-64 items-center justify-center">
        <span className="text-sm text-muted-foreground">Carregando estoque...</span>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Estoque Atual</h1>
        <p className="text-sm text-muted-foreground">{profile?.office?.city}</p>
      </div>

      {/* Cards de resumo */}
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Total em estoque
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-foreground">{totalItems}</p>
            <p className="text-xs text-muted-foreground">unidades no almoxarifado</p>
          </CardContent>
        </Card>

        <Card className={lowStockItems.length > 0 ? 'border-brand-orange' : ''}>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Estoque baixo
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p
              className={`text-3xl font-bold ${lowStockItems.length > 0 ? 'text-brand-orange' : 'text-foreground'}`}
            >
              {lowStockItems.length}
            </p>
            <p className="text-xs text-muted-foreground">itens com ≤ 5 unidades</p>
          </CardContent>
        </Card>
      </div>

      {/* Tabela de estoque por item */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Itens no Almoxarifado</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          {!stock || stock.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-16 text-muted-foreground">
              <Package className="mb-2 h-8 w-8" />
              <p className="text-sm">Nenhum item cadastrado ainda.</p>
            </div>
          ) : (
            <div className="divide-y">
              {stock.map((row) => (
                <div
                  key={row.item_id}
                  className="flex items-center justify-between px-6 py-4 hover:bg-muted/30"
                >
                  <div className="flex items-center gap-3">
                    <Package className="h-5 w-5 text-brand-blue" />
                    <div>
                      <p className="font-medium text-foreground">{row.item_name}</p>
                      <p className="text-xs text-muted-foreground">{row.unit}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-xl font-bold text-foreground">
                      {row.quantity}
                    </span>
                    {row.quantity <= 5 && row.quantity > 0 && (
                      <Badge variant="warning" className="gap-1">
                        <AlertTriangle className="h-3 w-3" />
                        Baixo
                      </Badge>
                    )}
                    {row.quantity === 0 && (
                      <Badge variant="destructive" className="gap-1">
                        <AlertTriangle className="h-3 w-3" />
                        Zerado
                      </Badge>
                    )}
                    {row.quantity > 5 && <Badge variant="success">OK</Badge>}
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
