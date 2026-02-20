import "./RightSec.css";
import imgProfile from "../../img/IMG_٢٠٢٥٠٩١٥_٢٣١٤٤٤-modified.png";
import { Link } from "react-router-dom";
import { useBudgetContext } from "../../context/BudgetContext/useBudgetContext";
import { useState } from "react";
import { useExpenseContext } from "../../context/ExpenseContext/useExpenseContext";

function RightSec() {
    const { state } = useExpenseContext();
    const { budget, setBudget } = useBudgetContext();
    const [budgetInp, setBudgetInp] = useState(() => {
        return localStorage.getItem("budget")
            ? Number(localStorage.getItem("budget"))
            : 0;
    });
    function handleAddBudget() {
        const overlay = document.querySelector(".overlay") as HTMLElement;
        const DivAddOrUpdBudget = document.querySelector(
            ".Div_Add_Or_Upd_Budget",
        ) as HTMLElement;
        overlay.style.display = "flex";
        DivAddOrUpdBudget.style.display = "block";
    }
    function handleAddCloseBudget() {
        const overlay = document.querySelector(".overlay") as HTMLElement;
        const DivAddOrUpdBudget = document.querySelector(
            ".Div_Add_Or_Upd_Budget",
        ) as HTMLElement;
        overlay.style.display = "none";
        DivAddOrUpdBudget.style.display = "none";
    }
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
    return (
        <section className="RightSec">
            <div className="container_RightSec">
                <div className="profile">
                    <img src={imgProfile} alt="profile img" />
                    <h3>عبدالله ايمن</h3>
                </div>
                <div className="stat_card budget">
                    الميزانية: {budget}
                    <button
                        className="btn_Add_Or_Upd_Budget"
                        onClick={handleAddBudget}
                    >
                        {budget === 0 ? "اضف ميزانيه" : "تعديل الميزانيه"}
                    </button>
                </div>
                <div className="stat_card">المصروف: {Expenses}</div>
                <div className="stat_card">المتبقي: {+budget - Expenses}</div>
                <p className="progress">
                    نسبة الاستهلاك: {Math.ceil((Expenses * 100) / +budget) || 0}
                    %
                </p>
                <div className="progress_container">
                    <div
                        style={{
                            width: `${Math.ceil((Expenses * 100) / +budget) || 0}%`,
                        }}
                        className="progress_bar"
                    ></div>
                </div>
                <Link to={"/AddExpense"} className="btn_add">
                    + إضافة مصروف جديد
                </Link>
            </div>
            <form
                className="Div_Add_Or_Upd_Budget"
                onSubmit={(e) => {
                    e.preventDefault();
                    if (budgetInp > Expenses) {
                        setBudget(budgetInp);
                        handleAddCloseBudget();
                    } else {
                        alert("لم تسطيع تغير الميزانيه لان المصروفات اكثر من الميزانيه")
                    }
                }}
            >
                <input
                    type="number"
                    value={budgetInp}
                    onChange={(e) => setBudgetInp(+e.target.value)}
                    required
                    placeholder="ادخل الميزانية الخصة بك"
                />
                <button type="submit" className="btn_submit">
                    اضف الميزانيه
                </button>
                <button type="button" className="btn_cancel" onClick={handleAddCloseBudget}>
                    الغاء
                </button>
            </form>
            <div className="overlay"></div>
        </section>
    );
}

export default RightSec;
