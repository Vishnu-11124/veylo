import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";
import type { RootState } from "./store";
import { UserSchemaInfo } from "@/models/user.model";

export interface UserState {
  userData: UserSchemaInfo | null;
}

const initialState: UserState = {
  userData: null,
};

export const userSlice = createSlice({
  name: "user",
  initialState,
  reducers: {
    setUserData: (state, action) => {
      state.userData = action.payload;
    },
  },
});

export const { setUserData } = userSlice.actions;

// export const selectCount = (state: RootState) => state.user.value;

export default userSlice.reducer;
