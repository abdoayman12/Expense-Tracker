import { useContext } from "react";
import { ExpenseContext } from "./ExpenseContext";

export const useExpenseContext = () => {
    const context = useContext(ExpenseContext);
    if (!context) {
        throw new Error("useExpenseContext must be used within a useExpenseContext");
    }
    return context;
};
