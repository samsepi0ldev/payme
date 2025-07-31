import * as d3 from 'd3'
import { useState } from 'react'
import { ActivityIndicator, ScrollView, Text, View } from 'react-native'
import { G, Line, Path, Rect, Svg } from 'react-native-svg'
import colors from 'tailwindcss/colors'
import { useGetDebtsPending } from '../../features/debts/api/queries'
import { useGetReports } from '../../features/payments/api/queries'
import { Wrapper } from '../../shared/components/wrapper'
import { useRefreshOnFocus } from '../../shared/hooks/use-refresh-on-focus'
import { formatCurrency } from '../../shared/utils'

type DataItem = {
  label: string
  value: number
  color: string
}

const GRAPH_ASPECT_RATIO = 9 / 16

export default function Reports() {
  const { data: pendingStatus } = useGetDebtsPending()
  const { data, isLoading, refetch } = useGetReports()
  const [width, setWidth] = useState(0)
  const height = width * GRAPH_ASPECT_RATIO

  useRefreshOnFocus(refetch)

  if (isLoading) {
    return (
      <View className="flex-1 items-center justify-center">
        <ActivityIndicator color={colors.violet[500]} size="large" />
      </View>
    )
  }

  const radius = height / 2

  const pieGenerator = d3.pie<DataItem>().value(d => d.value)
  const arcGenerator = d3
    .arc<d3.PieArcDatum<DataItem>>()
    .innerRadius(40)
    .outerRadius(radius)

  const arcs = pieGenerator(data?.reports)

  const x = d3
    .scaleBand()
    .domain(data?.dividerStrip.map(d => d.toString()))
    .range([30, width - 30])
    .padding(0.2)

  const y = d3
    .scaleLinear()
    // biome-ignore lint/style/noNonNullAssertion: <Needed for d3 lib>
    .domain([0, d3.max(data?.dividerStrip, d => d)!])
    .nice()
    .range([height - 30, 30])

  return (
    <Wrapper>
      <View className="h-14 flex-row items-center justify-between px-4">
        <Text className="text-2xl text-white">Relatório</Text>
      </View>
      <ScrollView className="p-4 pb-10" contentContainerClassName="gap-4 pb-14">
        <View className="bg-zinc-800/30 p-4 rounded-2xl shadow-black">
          <Text className="font-bold text-xl text-violet-600">
            Resumo Geral
          </Text>
          <Text className="mt-6 text-white">Divida Total</Text>
          <Text className="text-xl mt-1 font-medium text-white">
            {formatCurrency(data.totalDebts)}
          </Text>

          <View
            className="items-center justify-center pb-10"
            onLayout={ev => setWidth(ev.nativeEvent.layout.width)}
          >
            <Svg className="mx-auto" width={height} height={height}>
              <G transform={`translate(${radius}, ${radius})`}>
                {arcs.map((arc, i) => (
                  <Path
                    key={i}
                    d={arcGenerator(arc) ?? ''}
                    fill={arc.data.color}
                  />
                ))}
              </G>
            </Svg>
          </View>

          <View className="flex-row items-center gap-4">
            <View className="flex-row gap-2">
              <View
                className="size-3 rounded-full mt-1.5"
                style={{ backgroundColor: data.reports[0].color }}
              />
              <View>
                <Text className="text-white">Total pago</Text>
                <Text className="text-xl font-medium text-white">
                  {formatCurrency(data.reports[0].value)}
                </Text>
              </View>
            </View>
            <View className="flex-row gap-2">
              <View
                className="size-3 rounded-full mt-1.5"
                style={{ backgroundColor: data.reports[1].color }}
              />
              <View>
                <Text className="text-white">Total pendente</Text>
                <Text className="text-xl font-medium text-white">
                  {formatCurrency(data.reports[1].value)}
                </Text>
              </View>
            </View>
          </View>
        </View>

        <View className="bg-zinc-800/30 p-4 rounded-2xl shadow-black">
          <Text className="font-bold text-xl text-violet-600">
            Faixa de Dividas
          </Text>
          <Text className="mt-6 text-white">Dividas Pendentes</Text>
          <Text className="text-xl mt-1 font-medium text-white">
            {pendingStatus.stats?.totalDebts ?? 0}
          </Text>

          <View>
            <Svg width={width} height={height}>
              <Line
                x1={30}
                y1={30}
                x2={30}
                y2={height - 30}
                stroke="white"
                strokeWidth="1"
              />
              <Line
                x1={30}
                y1={height - 30}
                x2={width - 30}
                y2={height - 30}
                stroke="white"
                strokeWidth="1"
              />
              {data?.dividerStrip.map((d, i) => (
                <Rect
                  key={i}
                  x={x(d.toString())}
                  y={y(d)}
                  width={x.bandwidth()}
                  height={height - 30 - y(d)}
                  fill="#4caf50"
                />
              ))}
            </Svg>
          </View>

          <View className="flex-row items-center gap-4">
            <View className="flex-row gap-2">
              <View className="size-3 rounded-full bg-emerald-500 mt-1.5" />
              <View>
                <Text className="text-white">Menor Divida</Text>
                <Text className="text-xl font-medium text-white">
                  {formatCurrency(data?.dividerStrip[0])}
                </Text>
              </View>
            </View>
            <View className="flex-row gap-2">
              <View className="size-3 rounded-full bg-yellow-500 mt-1.5" />
              <View>
                <Text className="text-white">Maior Divida</Text>
                <Text className="text-xl font-medium text-white">
                  {formatCurrency(data?.dividerStrip[1])}
                </Text>
              </View>
            </View>
          </View>
        </View>
      </ScrollView>
    </Wrapper>
  )
}
