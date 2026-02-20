import moment from "moment";
import { useExpenseContext } from "../../context/ExpenseContext/useExpenseContext";
import "./BottomSec.css";

function BottomSec() {
    const { state } = useExpenseContext();

    // دالة لحساب إجمالي المصروفات لكل يوم من الشهر الحالي
    const getMonthlyExpenses = (type: string) => {
        const today = new Date(
            `${new Date().getFullYear()}-${new Date().getMonth() + 1}-1`,
        );

        const monthDays = [];
        if (type === "last_month") {
            for (let i = 29; i >= 0; i--) {
                const date = new Date(today);
                date.setDate(today.getDate() - i);
                monthDays.push(date);
            }
        } else {
            for (let i = 0; i < 30; i++) {
                const date = new Date(today);
                date.setDate(today.getDate() + i);
                monthDays.push(date);
            }
        }
        // إنشاء مصفوفة للأيام الثالاثبن الماضيه
        // حساب إجمالي المصروفات لكل يوم
        const dailyExpenses = monthDays.map((date) => {
            const Expense = state.filter(
                (item) =>
                    moment(item.date).format("L") === moment(date).format("L"),
            );
            return {
                date,
                categoryPrice: Expense.map((item) => {
                    return {
                        category: item.category,
                        price: item.price,
                    };
                }),
            };
        });
        return dailyExpenses;
    };
    function calcTotalType(type: string, month: string): number {
        const arr = month === "last_month" ? lastMonthlyDate : thisMonthlyDate;
        const total = arr
            .map((item) => {
                for (let i = 0; i < item.categoryPrice.length; i++) {
                    if (item.categoryPrice[i].category === type) {
                        return {
                            date: item.date,
                            category: item.categoryPrice[i].category,
                            price: item.categoryPrice[i].price,
                        };
                    }
                }
            })
            .reduce((acc, item) => {
                if (item != undefined) {
                    return acc + +item.price;
                }
                return acc;
            }, 0);
        return total;
    }
    const lastMonthlyDate = getMonthlyExpenses("last_month");
    const thisMonthlyDate = getMonthlyExpenses("this_month");
    
    const housingTotalLastMonthly = calcTotalType("سكن", "last_month");
    const foodingTotalLastMonthly = calcTotalType("طعام", "last_month");
    const entertainmentingTotalLastMonthly = calcTotalType("ترفيه", "last_month");

    const housingTotalThisMonthly = calcTotalType("سكن", "this_month");
    const foodingTotalThisMonthly = calcTotalType("طعام", "this_month");
    const entertainmentingTotalThisMonthly = calcTotalType("ترفيه", "this_month");
        

    // دالة لحساب التغير بالنسبة المئوية بين الشهرين
    const computeChange = (last: number, current: number) => {
        if (last === 0) {
            if (current === 0)
                return { label: "— لا تغيير", className: "neutral" };
            return { label: "▲ جديد", className: "up" };
        }
        const diffPercent = ((current - last) / last) * 100;
        const rounded = Math.abs(Math.round(diffPercent));
        if (diffPercent > 0)
            return { label: `▲ ${rounded}% زيادة`, className: "up" };
        if (diffPercent < 0)
            return { label: `▼ ${rounded}% انخفاض`, className: "down" };
        return { label: "— لا تغيير", className: "neutral" };
    };
    const housingChange = computeChange(
        housingTotalLastMonthly,
        housingTotalThisMonthly,
    );
    const foodingChange = computeChange(
        foodingTotalLastMonthly,
        foodingTotalThisMonthly,
    );
    const entertainingChange = computeChange(
        entertainmentingTotalLastMonthly,
        entertainmentingTotalThisMonthly,
    );
    return (
        <section className="BottomSec">
            <table className="table_Ex">
                <thead>
                    <tr style={{ backgroundColor: "#f1f5f9" }}>
                        <th>الفئة</th>
                        <th>الحالة مقارنة بالشهر الماضي</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>🏠 السكن</td>
                        <td className={housingChange.className}>
                            {housingChange.label}
                        </td>
                    </tr>
                    <tr>
                        <td>🍔 الطعام</td>
                        <td className={foodingChange.className}>
                            {foodingChange.label}
                        </td>
                    </tr>
                    <tr>
                        <td>🎬 الترفيه</td>
                        <td className={entertainingChange.className}>
                            {entertainingChange.label}
                        </td>
                    </tr>
                </tbody>
            </table>
        </section>
    );
}

export default BottomSec;
