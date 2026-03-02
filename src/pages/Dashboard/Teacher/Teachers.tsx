import { Button, Input } from "antd"
import { Caption, CustomSelect, CustomTable, QueryPATH } from "../../../components"
import { MoreOutlined, PlusCircleOutlined } from "@ant-design/icons"
import { GetAll } from "../../../services"
import { useCookies } from "react-cookie"
import { useState } from "react"
import { debounce } from "../../../hooks"
import { useNavigate } from "react-router-dom"

const Teachers = () => {
  const navigate = useNavigate()
  const [cookies] = useCookies(["token"])

  const columns = [
    { title: "ID",         dataIndex: "id" },
    { title: "First Name", dataIndex: "firstName" },
    { title: "Last Name",  dataIndex: "lastName" },
    { title: "Stack",      dataIndex: "stackName" },
    { title: "Actions",    dataIndex: "actions" },
  ]

  const [search,  setSearch]  = useState<string>("")
  const [stackId, setStackId] = useState<number | null>(null)

  // Debounce: foydalanuvchi yozishni to'xtatgandan 1 soniya keyin so'rov yuboriladi
  const debouncedName = debounce(search, 1000)

  const { data = [], isLoading } = GetAll(
    [debouncedName, stackId],
    "/teachers",
    cookies.token,
    QueryPATH.teachers,
    { name: debouncedName, stackId }
  )

  const teachers = (data ?? []).map((item: any, index: number) => ({
    ...item,
    key:       index + 1,
    stackName: item.stack?.name ?? "—",
    actions: (
      <Button
        onClick={() => navigate(`${item.id}`)}
        type="primary"
        icon={<MoreOutlined />}
      />
    ),
  }))

  return (
    <div className="p-5">
      <Caption
        icon={<PlusCircleOutlined />}
        count={teachers.length}
        title="Teachers"
      />

      <div className="flex gap-3 my-5">
        <Input
          onChange={(e) => setSearch(e.target.value)}
          className="w-70!"
          size="large"
          allowClear
          placeholder="Search by name"
        />
        <CustomSelect
          value={stackId}
          setValue={setStackId}
          queryKey={QueryPATH.stacks}
          requestTitle="/stacks"
        />
      </div>

      <CustomTable
        loading={isLoading}
        columns={columns}
        data={teachers}
      />
    </div>
  )
}

export default Teachers