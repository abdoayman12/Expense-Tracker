import { useBudgetContext } from "../../context/BudgetContext/useBudgetContext";
import { useExpenseContext } from "../../context/ExpenseContext/useExpenseContext";
import "./TopSec.css";

function TopSec() {
    const { state } = useExpenseContext();
    const { budget } = useBudgetContext();
    const getMonthlyExpenses = () => {
        const today = new Date(
            `${new Date().getFullYear()}-${new Date().getMonth() + 1}-1`,
        );
        const Expense = state.filter(
            (item) => {
                if (new Date(item.date).getMonth() == today.getMonth()) {
                    return item
                }
            }
        );
        return [...Expense];
    };
    const monthlyExpenses = getMonthlyExpenses();
    const Expenses = monthlyExpenses.reduce((acc, item) => acc + +item.price, 0);

    const categoryTotals = monthlyExpenses.reduce(
        (acc, item) => {
            acc[item.category] = (acc[item.category] || 0) + +item.price;
            return acc;
        },
        {} as Record<string, number>,
    );
    const mostExpensiveCategory =
        Object.entries(categoryTotals).length > 0
            ? Object.entries(categoryTotals).reduce((max, [category, total]) =>
                    total > max[1] ? [category, total] : max,
                )[0]
            : "لا توجد";

    return (
        <section className="TopSec">
            <div className="card">
                <h4>إجمالي المصروفات</h4>
                <p>{Expenses} ج</p>
            </div>
            <div className="card">
                <h4>متوسط اليوم</h4>
                <p>{Math.ceil(Number(budget) / 30)} ج</p>
            </div>
            <div className="card">
                <h4>أكثر فئة</h4>
                <p>{mostExpensiveCategory}</p>
            </div>
        </section>
    );
}

export default TopSec;
