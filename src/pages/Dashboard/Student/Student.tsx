import { MoreOutlined, PlusCircleOutlined } from "@ant-design/icons"
import { Button, Input } from "antd"
import { Caption, CustomSelect, CustomTable, QueryPATH } from "../../../components"
import { GetAll } from "../../../services"
import { useCookies } from "react-cookie"
import { useState } from "react"
import { debounce } from "../../../hooks"
import { useNavigate } from "react-router-dom"

const Students = () => {
  const navigate = useNavigate()
  const [cookies] = useCookies(["token"])

  const columns = [
    { title: "ID", dataIndex: "id" },
    { title: "First Name", dataIndex: "firstName" },
    { title: "Last Name", dataIndex: "lastName" },
    { title: "Phone", dataIndex: "phone" },
    { title: "Group", dataIndex: "groupName" },
    { title: "Actions", dataIndex: "actions" },
  ]

  const [groupId, setGroupId] = useState<number | string | null>(null)
  const [search, setSearch] = useState<string>("")
  const name = debounce(search, 1000)

  const { data = [], isLoading } = GetAll(
    [name, groupId],
    "/students",
    cookies.token,
    QueryPATH.students,
    { name, groupId }
  )

  const students = (data ?? []).map((item: any, index: number) => ({
    ...item,
    key: index + 1,
    groupName: item.group?.name,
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
        count={students.length}
        title="Students"
      />
      <div className="flex gap-3 my-5">
        <Input
          onChange={(e) => setSearch(e.target.value)}
          className="w-70!"
          size="large"
          allowClear
          placeholder="Search student by name"
        />
        <CustomSelect
          value={groupId}
          setValue={setGroupId}
          queryKey={QueryPATH.groups}
          requestTitle="/groups"
        />
      </div>
      <CustomTable loading={isLoading} columns={columns} data={students} />
    </div>
  )
}

export default Students