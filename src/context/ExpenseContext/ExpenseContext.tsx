import {
    createContext,
    useReducer,
    type Dispatch,
    type ReactNode,
} from "react";
import { AppReducer, initialState, type actionDispath } from "./AppReducer";
import type { IExpense } from "../../compontatesAddExpense/AddExpense";

interface IExpenseContext {
    state: IExpense[];
    dispath: Dispatch<actionDispath>;
}
const ExpenseContext = createContext<IExpenseContext | undefined>(undefined);
const ExpenseProvider = ({ children }: { children: ReactNode }) => {
    const [state, dispath] = useReducer(AppReducer, initialState);
    return (
        <ExpenseContext
            value={{
                state,
                dispath,
            }}
        >
            {children}
        </ExpenseContext>
    );
};

export default ExpenseProvider;
export { ExpenseContext };
