import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons'
import { DateTimePickerAndroid } from '@react-native-community/datetimepicker'
import { max } from 'd3-array'
import { scaleBand, scaleLinear } from 'd3-scale'
import { arc, pie } from 'd3-shape'
import { format } from 'date-fns'
import { useMemo, useState } from 'react'
import {
  ActivityIndicator,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from 'react-native'
import { G, Line, Path, Rect, Svg } from 'react-native-svg'
import { useGetDebtsPending } from '../../features/debts/api/queries'
import { useGetReports } from '../../features/payments/api/queries'
import { Wrapper } from '../../shared/components/wrapper'
import { useRefreshOnFocus } from '../../shared/hooks/use-refresh-on-focus'
import { formatCurrency } from '../../shared/utils'

const VIOLET_500 = '#8b5cf6'
const EMERALD_500 = '#10b981'
const YELLOW_500 = '#eab308'

type DataItem = {
  label: string
  value: number
  color: string
}

const GRAPH_ASPECT_RATIO = 9 / 16

export default function Reports() {
  const [date, setDate] = useState(new Date())
  const [width, setWidth] = useState(0)
  const { data: pendingStatus } = useGetDebtsPending()
  const { data, isLoading, refetch } = useGetReports(date)

  useRefreshOnFocus(refetch)
  const chartData = useMemo(() => {
    const height = width * GRAPH_ASPECT_RATIO
    const radius = height / 2

    if (!data?.reports) return null

    const pieGenerator = pie<DataItem>().value(d => d.value)
    const arcGenerator = arc<any>().innerRadius(40).outerRadius(radius)

    const arcs = pieGenerator(data?.reports)

    const x = scaleBand()
      .domain(data.dividerStrip.map(d => d.toString()))
      .range([30, width - 30])
      .padding(0.2)

    const maxValue = max(data.dividerStrip, d => d) || 0
    const y = scaleLinear()
      .domain([0, maxValue])
      .nice()
      .range([height - 30, 30])

    return { height, radius, arcs, arcGenerator, x, y }
  }, [data, width])

  if (!data?.reports || !chartData)
    return (
      <View className="flex-1 items-center justify-center">
        <TouchableOpacity
          onPress={() => {
            DateTimePickerAndroid.open({ value: date, onChange: onChangeData })
          }}
          className="w-fit rounded-xl flex-row gap-4 mx-4"
        >
          <Text className="text-white text-lg">
            {format(date, "dd 'de' MMMM 'de' yyyy")}
          </Text>
          <MaterialCommunityIcons name="chevron-down" color="white" size={24} />
        </TouchableOpacity>
        <Text className="text-white">Nenhum dado para esta data</Text>
      </View>
    )

  if (isLoading) {
    return (
      <View className="flex-1 items-center justify-center">
        <ActivityIndicator color={VIOLET_500} size="large" />
      </View>
    )
  }

  const { height, radius, arcs, arcGenerator, x, y } = chartData

  function onChangeData(_, selectedDate?: Date) {
    if (selectedDate) {
      setDate(selectedDate)
    }
  }
  return (
    <Wrapper>
      <View className="h-14 flex-row items-center justify-between px-4">
        <Text className="text-2xl text-white">Relatório</Text>
      </View>
      <ScrollView className="p-4 pb-10" contentContainerClassName="gap-4 pb-14">
        <TouchableOpacity
          onPress={() => {
            DateTimePickerAndroid.open({ value: date, onChange: onChangeData })
          }}
          className="w-fit rounded-xl flex-row gap-4 mx-4"
        >
          <Text className="text-white text-lg">
            {format(date, "dd 'de' MMMM 'de' yyyy")}
          </Text>
          <MaterialCommunityIcons name="chevron-down" color="white" size={24} />
        </TouchableOpacity>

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
                {arcs.map((arcData, index) => (
                  <Path
                    key={`arc-${arcData.data.label}-${index}`}
                    d={arcGenerator(arcData) ?? ''}
                    fill={arcData.data.color}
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
              {data.dividerStrip.map((value, index) => (
                <Rect
                  key={`bar-${value}-${index}`}
                  x={x(value.toString())}
                  y={y(value)}
                  width={x.bandwidth()}
                  height={height - 30 - y(value)}
                  fill={EMERALD_500}
                />
              ))}
            </Svg>
          </View>

          <View className="flex-row items-center gap-4">
            <View className="flex-row gap-2">
              <View
                className="size-3 rounded-full mt-1.5"
                style={{ backgroundColor: EMERALD_500 }}
              />
              <View>
                <Text className="text-white">Menor Divida</Text>
                <Text className="text-xl font-medium text-white">
                  {formatCurrency(data.dividerStrip[0])}
                </Text>
              </View>
            </View>
            <View className="flex-row gap-2">
              <View
                className="size-3 rounded-full mt-1.5"
                style={{ backgroundColor: YELLOW_500 }}
              />
              <View>
                <Text className="text-white">Maior Divida</Text>
                <Text className="text-xl font-medium text-white">
                  {formatCurrency(data.dividerStrip[1])}
                </Text>
              </View>
            </View>
          </View>
        </View>
      </ScrollView>
    </Wrapper>
  )
}
