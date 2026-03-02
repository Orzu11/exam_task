import { createSlice, type PayloadAction } from "@reduxjs/toolkit"

interface IUser {
  id: number | null
  firstName: string
  lastName: string
  role: string
}

interface IMessageState {
  user: IUser
  isAuth: boolean
}

const initialState: IMessageState = {
  user: {
    id: null,
    firstName: "",
    lastName: "",
    role: "",
  },
  isAuth: false,
}

export const MessageSlice = createSlice({
  name: "MessageSlice",
  initialState,
  reducers: {
    setUser(state, action: PayloadAction<IUser>) {
      state.user = action.payload
      state.isAuth = true
    },
    clearUser(state) {
      state.user = initialState.user
      state.isAuth = false
    },
  },
})

export const { setUser, clearUser } = MessageSlice.actions
export default MessageSlice.reducer