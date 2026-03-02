import { ArrowLeftOutlined, SaveFilled } from "@ant-design/icons"
import { Button, Input } from "antd"
import { CustomSelect, QueryPATH } from "../../../components"
import { useEffect, useState } from "react"
import { useQueryClient } from "@tanstack/react-query"
import { Create, GetById, Update } from "../../../services"
import { useCookies } from "react-cookie"
import { useNavigate, useParams } from "react-router-dom"

const TeacherCruds = () => {
  const { teacherId } = useParams()           // Mavjud bo'lsa — Update rejimi
  const [cookies]     = useCookies(["token"])
  const navigate      = useNavigate()
  const queryClient   = useQueryClient()

  const [firstName, setFirstName] = useState<string>("")
  const [lastName,  setLastName]  = useState<string>("")
  const [stackId,   setStackId]   = useState<number | null>(null)

  const { mutate: CreateTeacher, isPending: isCreating } = Create(
    "/teachers",
    cookies.token,
    navigate,
    queryClient,
    QueryPATH.teachers
  )

  const { mutate: UpdateTeacher, isPending: isUpdating } = Update(
    "/teachers",
    cookies.token,
    teacherId,
    navigate,
    queryClient,
    QueryPATH.teachers,
    QueryPATH.teacherMore
  )

  const { data: teacherData = {} } = teacherId
    ? GetById(QueryPATH.teacherMore, teacherId, cookies.token, "/teachers")
    : { data: {} }

  useEffect(() => {
    if (teacherData && teacherId) {
      setFirstName(teacherData.firstName ?? "")
      setLastName(teacherData.lastName   ?? "")
      setStackId(teacherData?.stack?.id ? Number(teacherData.stack.id) : null)
    }
  }, [teacherData, teacherId])

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()

    const body: Record<string, any> = {
      firstName: firstName.trim(),
      lastName:  lastName.trim(),
    }

    if (stackId !== null && !isNaN(Number(stackId))) {
      body.stackId = Number(stackId)
    }

    teacherId ? UpdateTeacher(body) : CreateTeacher(body)
  }

  const isLoading = isCreating || isUpdating

  return (
    <form onSubmit={handleSubmit} autoComplete="off" className="p-5">

      <div className="flex items-center justify-between">
        <div className="flex gap-2 items-center">
          <button type="button" onClick={() => navigate(-1)}>
            <ArrowLeftOutlined className="cursor-pointer hover:scale-[1.2] duration-300 text-[25px]" />
          </button>
          <h2 className="font-bold text-[25px]">
            Teacher {teacherId ? "Update" : "Create"}
          </h2>
        </div>

        <Button
          loading={isLoading}
          htmlType="submit"
          icon={<SaveFilled />}
          size="large"
          type="primary"
        >
          Save
        </Button>
      </div>

      {/* Form maydonlari */}
      <div className="flex justify-center gap-5 m-5">
        <div className="w-[50%] flex flex-col gap-5">

          <Input
            value={firstName}
            onChange={(e) => setFirstName(e.target.value)}
            size="large"
            allowClear
            placeholder="Enter first name"
            required
          />

          <Input
            value={lastName}
            onChange={(e) => setLastName(e.target.value)}
            size="large"
            allowClear
            placeholder="Enter last name"
            required
          />

          <CustomSelect
            value={stackId}
            setValue={setStackId}
            extraClass="w-full!"
            queryKey={QueryPATH.stacks}
            requestTitle="/stacks"
          />

        </div>
      </div>
    </form>
  )
}

export default TeacherCruds