'use client'

import { TrendingUp } from 'lucide-react'
import { Bar, BarChart, CartesianGrid, LabelList, XAxis } from 'recharts'

import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { ChartConfig, ChartContainer, ChartTooltip, ChartTooltipContent } from '@/components/ui/chart'
import { useQuery } from '@tanstack/react-query'
import orderApi from '@/apis/order.api'
import { useMemo } from 'react'
import { Order } from '@/types/order.type'
// const chartData = [
//   { month: 'January', profit: 186 },
//   { month: 'February', profit: 305 },
//   { month: 'March', profit: 237 },
//   { month: 'April', profit: 73 },
//   { month: 'May', profit: 209 },
//   { month: 'June', profit: 214 },
//   { month: 'July', profit: 76 },
//   { month: 'August', profit: 101 },
//   { month: 'September', profit: 500 },
//   { month: 'October', profit: 55 },
//   { month: 'November', profit: 214 },
//   { month: 'December', profit: 77 }
// ]

const chartConfig = {
  profit: {
    label: 'Profit',
    color: 'hsl(var(--chart-5))'
  }
} satisfies ChartConfig

const monthsOrder = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December'
]

interface AdminChartProps {
  purchaseOrderData: Order[]
}

export function AdminChart({ purchaseOrderData }: AdminChartProps) {
  const chartData: { month: string; profit: number }[] = useMemo(() => {
    if (!purchaseOrderData) return []

    return purchaseOrderData
      .filter((order) => order.order_status === 'completed') // Filter orders with 'completed' status
      .reduce<{ month: string; profit: number }[]>((acc, order) => {
        // Chuyển đổi chuỗi created_at thành đối tượng Date
        const date = new Date(order.updated_at)

        // Lấy tên tháng đầy đủ
        const month = date.toLocaleString('default', { month: 'long' })

        // Kiểm tra xem tháng đã tồn tại trong acc chưa
        const existingMonth = acc.find((item) => item.month === month)

        if (existingMonth) {
          // Nếu tháng đã tồn tại, cộng thêm profit
          existingMonth.profit += order.total_amount
          console.log(existingMonth.month)
        } else {
          // Nếu tháng chưa tồn tại, thêm mới tháng với profit là total_amount
          acc.push({
            month: month,
            profit: order.total_amount
          })
        }

        return acc
      }, [])
      .concat(
        // Mảng chứa tất cả các tháng trong năm, nếu tháng nào không có đơn hàng thì profit = 0
        monthsOrder
          .filter(
            (month) =>
              !purchaseOrderData.some(
                (item) => new Date(item.updated_at).toLocaleString('default', { month: 'long' }) === month
              )
          )
          .map((month) => ({ month, profit: 0 }))
      )
      .sort((a, b) => {
        // Sắp xếp theo thứ tự tháng (từ tháng 1 đến tháng 12)
        return monthsOrder.indexOf(a.month) - monthsOrder.indexOf(b.month)
      })
  }, [purchaseOrderData])

  console.log(chartData)

  return (
    <Card>
      <CardHeader>
        <CardTitle>Profit statistics</CardTitle>
        <CardDescription>January - December 2024</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig}>
          <BarChart
            accessibilityLayer
            data={chartData}
            margin={{
              top: 20
            }}
          >
            <CartesianGrid vertical={false} />
            <XAxis
              dataKey='month'
              tickLine={false}
              tickMargin={10}
              axisLine={false}
              tickFormatter={(value) => value.slice(0, 3)}
            />
            <ChartTooltip cursor={false} content={<ChartTooltipContent hideLabel />} />
            <Bar dataKey='profit' fill='hsl(var(--chart-5))' radius={8}>
              <LabelList position='top' offset={12} className='fill-foreground' fontSize={12} />
            </Bar>
          </BarChart>
        </ChartContainer>
      </CardContent>
      <CardFooter className='flex-col items-start gap-2 text-sm'>
        <div className='leading-none text-muted-foreground'>Showing total profit for the last 12 months</div>
      </CardFooter>
    </Card>
  )
}
