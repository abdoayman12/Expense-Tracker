import { useExpenseContext } from "../../context/ExpenseContext/useExpenseContext";
import "./CenterSec.css";
import MyPie from "./MyPie";

function CenterSec() {
    const { state } = useExpenseContext();
    const getMonthlyExpenses = () => {
        const today = new Date(
            `${new Date().getFullYear()}-${new Date().getMonth() + 1}-1`,
        );
        const Expense = state.filter((item) => {
            if (new Date(item.date).getMonth() == today.getMonth()) {
                return item;
            }
        });
        return [...Expense];
    };
    const monthlyExpenses = getMonthlyExpenses();
    const data = [
        {
            id: "سكن",
            label: "سكن",
            value: monthlyExpenses
                .filter((item) => item.category === "سكن")
                .reduce((acc, item) => acc + +item.price, 0),
            color: "hsl(0, 84%, 60%)",
        },
        {
            id: "طعام",
            label: "طعام",
            value: monthlyExpenses
                .filter((item) => item.category === "طعام")
                .reduce((acc, item) => acc + +item.price, 0),
            color: "hsl(142, 71%, 45%)",
        },
        {
            id: "مواصلات",
            label: "مواصلات",
            value: monthlyExpenses
                .filter((item) => item.category === "مواصلات")
                .reduce((acc, item) => acc + +item.price, 0),
            color: "hsl(217, 91%, 60%)",
        },
        {
            id: "ترفيه",
            label: "ترفيه",
            value: monthlyExpenses
                .filter((item) => item.category === "ترفيه")
                .reduce((acc, item) => acc + +item.price, 0),
            color: "hsl(38, 92%, 50%)",
        },
        {
            id: "اخرى",
            label: "اخرى",
            value: monthlyExpenses
                .filter((item) => item.category === "أخرى")
                .reduce((acc, item) => acc + +item.price, 0),
            color: "hsl(215, 20%, 65%)",
        },
    ];
    return (
        <section className="CenterSec">
            <div className="CenterSec_container">
                <h2>توزيع المصروفات</h2>
                {state.length === 0 ? (
                    <p className="not_Expense">لا يوجد مصروفات حتى الان</p>
                ) : (
                    <MyPie data={data} />
                )}
            </div>
        </section>
    );
}

export default CenterSec;
