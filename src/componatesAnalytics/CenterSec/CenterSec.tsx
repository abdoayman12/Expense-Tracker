import "./CenterSec.css";
import { useExpenseContext } from "../../context/ExpenseContext/useExpenseContext";
import { useBudgetContext } from "../../context/BudgetContext/useBudgetContext";
import { useState } from "react";
import ListExpense from "./ListExpense";

function CenterSec() {
    const { state } = useExpenseContext();
    const { budget } = useBudgetContext();
    const [showListExpense, setShowListExpense] = useState({
        show: false,
        date: new Date(),
        dayName: "",
    });
    // دالة لحساب إجمالي المصروفات لكل يوم من الأسبوع الحالي
    const getWeeklyExpenses = () => {
        const today = new Date();

        // إنشاء مصفوفة للأيام السبعة الماضية
        const weekDays = [];
        for (let i = 6; i >= 0; i--) {
            const date = new Date(today);
            date.setDate(today.getDate() - i);
            weekDays.push(date);
        }
        // حساب إجمالي المصروفات لكل يوم
        const dailyExpenses = weekDays.map((date) => {
            const dayStart = new Date(date);
            dayStart.setHours(0, 0, 0, 0);

            const dayEnd = new Date(date);
            dayEnd.setHours(23, 59, 59, 999);

            const dailyTotal = state
                .filter((expense) => {
                    const expenseDate = new Date(expense.date);
                    return expenseDate >= dayStart && expenseDate <= dayEnd;
                })
                .reduce((sum, expense) => sum + Number(expense.price), 0);

            return {
                date,
                total: dailyTotal,
                dayName: getDayName(date.getDay()),
            };
        });

        return dailyExpenses;
    };
    // دالة لتحويل رقم اليوم إلى اسم عربي
    const getDayName = (dayIndex: number): string => {
        const days = [
            "الأحد",
            "الاثنين",
            "الثلاثاء",
            "الأربعاء",
            "الخميس",
            "الجمعة",
            "السبت",
        ];
        return days[dayIndex];
    };
    function handleCloseList(){
        setShowListExpense({...showListExpense, show: false});
    }
    // حساب أعلى قيمة للمصروفات لتحديد المقياس
    const weeklyData = getWeeklyExpenses();
    const maxExpense = Math.max(...weeklyData.map((day) => day.total), 1);
    const dailyBudget = Number(budget) / 30; // ميزانية يومية (تقريبية)
    const weeklyAverage =
        weeklyData.reduce((sum, day) => sum + day.total, 0) / 7;

    // حساب ارتفاع كل عمود كنسبة مئوية
    const getBarHeight = (amount: number): string => {
        if (maxExpense === 0) return "0%";
        const height = (amount / maxExpense) * 100;
        return `${Math.min(height, 100)}%`;
    };

    return (
        <section className="CenterSec">
            <div
                className="line-avg"
                style={{ top: `${(weeklyAverage / maxExpense) * 100}%` }}
                title={`متوسط الإنفاق: ${weeklyAverage.toFixed(0)} ج`}
            ></div>
            <div className="container_bar">
                {weeklyData.map((day, index) => (
                    <div
                        key={index}
                        className="bar"
                        style={{
                            height: getBarHeight(day.total),
                            backgroundColor:
                                day.total > dailyBudget
                                    ? "var(--red)"
                                    : "var(--chart-bar)",
                        }}
                        onClick={() =>
                            setShowListExpense({
                                show: true,
                                date: day.date,
                                dayName: day.dayName,
                            })
                        }
                        title={`${day.dayName}: ${day.total.toFixed(0)} ج`}
                    >
                        <span
                            style={{
                                position: "absolute",
                                bottom: "-25px",
                                left: "50%",
                                transform: "translateX(-50%)",
                                fontSize: "12px",
                                whiteSpace: "nowrap",
                            }}
                        >
                            {day.dayName}
                        </span>
                    </div>
                ))}
            </div>
            {showListExpense.show ? (
                <ListExpense
                    dayName={showListExpense.dayName}
                    date={showListExpense.date}
                    funClose={handleCloseList}
                />
            ) : (
                ""
            )}
            {showListExpense.show ? <div className="overlayDiv"></div> : ""}
        </section>
    );
}

export default CenterSec;
