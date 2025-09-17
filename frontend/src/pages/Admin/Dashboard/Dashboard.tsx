import { ListFilter } from 'lucide-react'

import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger
} from '@/components/ui/dropdown-menu'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { AdminChart } from '@/components/ui/admin-chart'
import orderApi from '@/apis/order.api'
import { useQuery } from '@tanstack/react-query'
import { formatCurrency, GMTToLocalStingTime } from '@/utils/utils'
import { useMemo, useState } from 'react'

export default function Dashboard() {
  const [selectedStatuses, setSelectedStatuses] = useState<string[]>(['all'])
  const [selectedTimeFrame, setSelectedTimeFrame] = useState<'week' | 'month' | 'year'>('year')
  const { data: purchaseOrderData } = useQuery({
    queryKey: ['purchaseOrderDashboard'],
    queryFn: () => orderApi.getAdminOrders()
  })

  const getDateRange = (timeFrame: 'week' | 'month' | 'year') => {
    const today = new Date()
    let startDate, endDate

    if (timeFrame === 'week') {
      // Lấy ngày bắt đầu của tuần (Thứ Hai) và ngày kết thúc (Chủ Nhật)
      const dayOfWeek = today.getDay() // 0 = Chủ Nhật, 1 = Thứ Hai, ... 6 = Thứ Bảy
      const diff = today.getDate() - dayOfWeek + (dayOfWeek == 0 ? -6 : 1) // Tính ngày thứ Hai
      startDate = new Date(today.setDate(diff))

      endDate = new Date(startDate)
      endDate.setDate(startDate.getDate() + 6) // Chủ Nhật
    } else if (timeFrame === 'month') {
      // Lấy ngày bắt đầu và kết thúc của tháng hiện tại
      startDate = new Date(today.getFullYear(), today.getMonth(), 1) // Ngày đầu tháng
      endDate = new Date(today.getFullYear(), today.getMonth() + 1, 0) // Ngày cuối tháng
    } else if (timeFrame === 'year') {
      // Lấy ngày bắt đầu và kết thúc của năm hiện tại
      startDate = new Date(today.getFullYear(), 0, 1) // Ngày đầu năm
      endDate = new Date(today.getFullYear(), 11, 31) // Ngày cuối năm
    }

    return { startDate, endDate }
  }

  // Tính toán phạm vi ngày dựa trên tab hiện tại
  const filteredOrders = useMemo(() => {
    const { startDate, endDate } = getDateRange(selectedTimeFrame)
    return (
      purchaseOrderData?.data.data.filter((order) => {
        const orderDate = new Date(order.created_at)
        // Kiểm tra nếu đơn hàng nằm trong phạm vi ngày đã tính toán và có trạng thái hợp lệ
        const isDateInRange = startDate && endDate ? orderDate >= startDate && orderDate <= endDate : true
        const isStatusValid = selectedStatuses.includes('all') || selectedStatuses.includes(order.order_status)

        console.log(isDateInRange, isStatusValid)
        return isDateInRange && isStatusValid
      }) ?? []
    )
  }, [purchaseOrderData?.data.data, selectedTimeFrame, selectedStatuses])

  console.log(filteredOrders)
  return (
    <div className='flex flex-col sm:gap-4 sm:py-4'>
      <main className='grid flex-1 items-start gap-4 p-4 sm:px-6 sm:py-0 md:gap-8 lg:grid-cols-3 xl:grid-cols-5'>
        <div className='grid auto-rows-max items-start gap-4 md:gap-8 lg:col-span-3'>
          {/* <div className='grid gap-4 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4'>
            <Card className='sm:col-span-2' x-chunk='dashboard-05-chunk-0'>
              <CardHeader className='pb-3'>
                <CardTitle>Your Orders</CardTitle>
                <CardDescription className='text-balance max-w-lg leading-relaxed'>
                  Introducing Our Dynamic Orders Dashboard for Seamless Management and Insightful Analysis.
                </CardDescription>
              </CardHeader>
              <CardFooter>
                <Button>Create New Order</Button>
              </CardFooter>
            </Card>
            <Card x-chunk='dashboard-05-chunk-1'>
              <CardHeader className='pb-2'>
                <CardDescription>This Week</CardDescription>
                <CardTitle className='text-4xl'>$1,329</CardTitle>
              </CardHeader>
              <CardContent>
                <div className='text-xs text-muted-foreground'>+25% from last week</div>
              </CardContent>
              <CardFooter>
                <Progress value={25} aria-label='25% increase' />
              </CardFooter>
            </Card>
            <Card x-chunk='dashboard-05-chunk-2'>
              <CardHeader className='pb-2'>
                <CardDescription>This Month</CardDescription>
                <CardTitle className='text-4xl'>$5,329</CardTitle>
              </CardHeader>
              <CardContent>
                <div className='text-xs text-muted-foreground'>+10% from last month</div>
              </CardContent>
              <CardFooter>
                <Progress value={12} aria-label='12% increase' />
              </CardFooter>
            </Card>
          </div> */}
          <Tabs defaultValue='year'>
            <div className='flex items-center'>
              <TabsList>
                <TabsTrigger value='week' onClick={() => setSelectedTimeFrame('week')}>
                  Week
                </TabsTrigger>
                <TabsTrigger value='month' onClick={() => setSelectedTimeFrame('month')}>
                  Month
                </TabsTrigger>
                <TabsTrigger value='year' onClick={() => setSelectedTimeFrame('year')}>
                  Year
                </TabsTrigger>
              </TabsList>
              <div className='ml-auto flex items-center gap-2'>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant='outline' size='sm' className='h-7 gap-1 text-sm'>
                      <ListFilter className='h-3.5 w-3.5' />
                      <span className='sr-only sm:not-sr-only'>Filter</span>
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align='end'>
                    <DropdownMenuLabel>Filter by</DropdownMenuLabel>
                    <DropdownMenuSeparator />
                    {['all', 'pending', 'confirmed', 'shipping', 'completed', 'cancelled'].map((status) => (
                      <DropdownMenuCheckboxItem
                        key={status}
                        checked={selectedStatuses.includes(status)}
                        onCheckedChange={(checked) => {
                          console.log(checked)
                          setSelectedStatuses((prev) =>
                            checked
                              ? status === 'all'
                                ? ['all']
                                : [...prev.filter((s) => s !== 'all'), status]
                              : prev.filter((s) => s !== status)
                          )
                        }}
                      >
                        {status}
                      </DropdownMenuCheckboxItem>
                    ))}
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            </div>
            <TabsContent value={selectedTimeFrame}>
              <Card x-chunk='dashboard-05-chunk-3'>
                <CardHeader className='px-7'>
                  <CardTitle>Orders</CardTitle>
                  <CardDescription>Recent orders from your store.</CardDescription>
                </CardHeader>
                <CardContent>
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Customer</TableHead>
                        <TableHead className='hidden sm:table-cell'>Type</TableHead>
                        <TableHead className='hidden sm:table-cell'>Status</TableHead>
                        <TableHead className='hidden md:table-cell'>Date</TableHead>
                        <TableHead className='text-right'>Amount</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {filteredOrders.map((order) => (
                        <TableRow key={order.id} className='bg-white'>
                          <TableCell>
                            <div className='font-medium'>{order.name}</div>
                            <div className='hidden text-sm text-muted-foreground md:inline'>{order.phone}</div>
                          </TableCell>
                          <TableCell className='hidden sm:table-cell'>Sale</TableCell>
                          <TableCell className='hidden sm:table-cell'>
                            <Badge className='text-xs' variant='secondary'>
                              {order.order_status}
                            </Badge>
                          </TableCell>
                          <TableCell className='hidden md:table-cell'>
                            {GMTToLocalStingTime(order.created_at)}
                          </TableCell>
                          <TableCell className='text-right'>{formatCurrency(order.total_amount)}</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
        <div className='pt-11 lg:col-span-2'>
          <AdminChart purchaseOrderData={purchaseOrderData?.data.data ?? []} />
        </div>
      </main>
    </div>
  )
}
