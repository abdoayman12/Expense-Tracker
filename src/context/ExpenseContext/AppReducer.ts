import type { IExpense } from "../../compontatesAddExpense/AddExpense";

export const initialState: IExpense[] = [];

type ADD_EXPENSE = { type: "ADD_EXPENSE"; payloud: IExpense };
type DELETE_EXPENSE = { type: "DElETE_EXPENSE"; payloud: string };
type UPD_EXPENSE = { type: "UPD_EXPENSE"; payloud: IExpense };
type LOACLSTORAGE_EXPENSE = { type: "LOACLSTORAGE_EXPENSE" };
export type actionDispath =
    | ADD_EXPENSE
    | DELETE_EXPENSE
    | UPD_EXPENSE
    | LOACLSTORAGE_EXPENSE;

export const AppReducer = (state: IExpense[], action: actionDispath) => {
    switch (action.type) {
        case "ADD_EXPENSE": {
            const newArr = [...state, action.payloud];
            localStorage.setItem("expense", JSON.stringify([...newArr]));
            return [...newArr];
        }
        case "DElETE_EXPENSE": {
            const newArr = state.filter((item) => item.id !== action.payloud);
            localStorage.setItem("expense", JSON.stringify([...newArr]));
            return [...newArr];
        }
        case "UPD_EXPENSE": {
            const newArr = state.map((item) =>
                item.id === action.payloud.id ? action.payloud : item,
            );
            localStorage.setItem("expense", JSON.stringify([...newArr]));
            return [...newArr];
        }
        case "LOACLSTORAGE_EXPENSE": {
            const newArr = JSON.parse(localStorage.getItem("expense") || "[]");
            return [...newArr];
        }
        default:
            return state;
    }
};
