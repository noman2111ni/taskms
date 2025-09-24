import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./Slices/authSilce";
import taskReducer from "./Slices/authSilce";

const store = configureStore({
  reducer: {
    auth: authReducer,
    task: taskReducer,
  },
});

export default store;
