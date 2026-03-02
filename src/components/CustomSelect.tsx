import { useQuery } from '@tanstack/react-query'
import { Select } from 'antd'
import { type FC } from 'react'
import { instance } from '../hooks'
import { useCookies } from 'react-cookie'

interface CustomSelectType {
    extraClass?: string,
    requestTitle: `/teachers` | "/students" | "/groups" | "/rooms" | "/stacks",
    stackId?: string | number | null,
    queryKey: string,
    setValue: any,
    value: any,
    disabled?: boolean
}

const CustomSelect: FC<CustomSelectType> = ({ extraClass, requestTitle, stackId, queryKey, setValue, value, disabled }) => {
    const [cookies] = useCookies(['token'])
    const { data = [] } = useQuery({
        queryKey: [queryKey, stackId],
        queryFn: () => instance(cookies.token).get(requestTitle, {
            params: stackId ? { stackId } : {}
        }).then(res => res.data.data.map((item: any) => {
            const data = {
                label: requestTitle == "/teachers" || requestTitle == "/students"
                    ? `${item.firstName} ${item.lastName}`
                    : `${item.name}`,
                value: item.id
            }
            return data
        }))
    })

    return (
        <Select
            disabled={disabled}
            value={value}
            onChange={(val) => setValue(val)}   // ✅ TUZATILDI: to'g'ri onChange
            className={`w-70! ${extraClass}`}
            allowClear
            onClear={() => setValue(null)}       // ✅ TUZATILDI: clear qilganda null
            size="large"
            showSearch                           // ✅ TUZATILDI: to'g'ri showSearch
            filterOption={(input, option) =>     // ✅ TUZATILDI: filter to'g'ri ishlaydi
                (option?.label as string)?.toLowerCase().includes(input.toLowerCase())
            }
            placeholder={`Choose ${requestTitle.split("").splice(1).join("")}`}
            options={data}
        />
    )
}

export default CustomSelect