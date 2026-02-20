import { createContext, useState, type Dispatch, type ReactNode } from "react";

interface IBudgetContext {
    budget: number | string;
    setBudget: Dispatch<number>;
}
const BudgetContext = createContext<IBudgetContext | undefined>(undefined);
const BudgetProvider = ({ children }: { children: ReactNode }) => {
    const [budget, setBudget] = useState(() => {
        return localStorage.getItem("budget")
            ? Number(localStorage.getItem("budget"))
            : 0;
    });
    return (
        <BudgetContext
            value={{
                budget,
                setBudget,
            }}
        >
            {children}
        </BudgetContext>
    );
};

export default BudgetProvider;
export { BudgetContext };
