import { TypedUseSelectorHook, useDispatch, useSelector } from "react-redux";
import type { RootState, AppDispatch } from "./store";

// Dùng thay cho useDispatch bình thường, có type AppDispatch
export const useAppDispatch: () => AppDispatch = useDispatch;

// Dùng thay cho useSelector bình thường, có type RootState
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;
