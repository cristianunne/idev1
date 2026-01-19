import { useEffect } from "react";
import { useAppDispatch } from "./hooks"
import { restoreSession } from "../../store/authSlice";

export const useAuthBootstrap = () => {

    const dispatch = useAppDispatch();

    useEffect(() => {

        dispatch(restoreSession());
    }, [])
}