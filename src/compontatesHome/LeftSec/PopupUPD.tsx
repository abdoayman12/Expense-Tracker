import { useState, type SubmitEvent } from "react";
import type { IExpense } from "../../compontatesAddExpense/AddExpense";
import { useExpenseContext } from "../../context/ExpenseContext/useExpenseContext";
import { useBudgetContext } from "../../context/BudgetContext/useBudgetContext";

function PopupUPD({
    Expense,
    funUPD,
}: {
    Expense: IExpense;
    funUPD: (value: boolean) => void;
}) {
    const [ExpenseUPD, setExpenseUPD] = useState<IExpense>({
        id: Expense.id,
        price: Expense.price,
        description: Expense.description,
        category: Expense.category,
        date: Expense.date,
        paymentMethod: Expense.paymentMethod,
        comments: Expense.comments,
    });
    const { state, dispath } = useExpenseContext();
    const { budget } = useBudgetContext();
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
    const Expenses = monthlyExpenses.reduce(
        (acc, item) => acc + +item.price,
        0,
    );
    function handleSubmit(e: SubmitEvent): void {
        e.preventDefault();
        if (+ExpenseUPD.price < +budget - Expenses) {
            dispath({ type: "UPD_EXPENSE", payloud: ExpenseUPD });
            funUPD(false);
        } else {
            alert(
                "لم تسطيع تغير ذالك المصروف لان المبلغ المصروف اكثر من الميزانيه",
            );
        }
    }
    return (
        <form className="UpdExpense_container" onSubmit={handleSubmit}>
            <h2 className="title">تعديل المصروف</h2>
            <div className="form_group">
                <label htmlFor="price">المبلغ (ج.م)</label>
                <input
                    type="number"
                    id="price"
                    placeholder="0.00"
                    value={ExpenseUPD.price}
                    onChange={(e) =>
                        setExpenseUPD({
                            ...ExpenseUPD,
                            price: +e.target.value,
                        })
                    }
                    required
                />
            </div>
            <div className="form_group">
                <label htmlFor="dec">الوصف</label>
                <input
                    type="text"
                    id="dec"
                    placeholder="مثال: شراء مستلزمات"
                    value={ExpenseUPD.description}
                    onChange={(e) =>
                        setExpenseUPD({
                            ...ExpenseUPD,
                            description: e.target.value,
                        })
                    }
                    required
                />
            </div>
            <div className="form_row">
                <div className="form_group">
                    <label htmlFor="Category">الفئة</label>
                    <select
                        name="Category"
                        id="Category"
                        value={ExpenseUPD.category}
                        onChange={(e) =>
                            setExpenseUPD({
                                ...ExpenseUPD,
                                category: e.target.value,
                            })
                        }
                    >
                        <option value="سكن">🏠 سكن</option>
                        <option value="طعام">🍔 طعام</option>
                        <option value="مواصلات">🚗 مواصلات</option>
                        <option value="ترفيه">🎬 ترفيه</option>
                        <option value="ملابس">👕 ملابس</option>
                        <option value="صحة">💊 صحة</option>
                        <option value="تعليم">📚 تعليم</option>
                        <option value="أخرى">🎁 أخرى</option>
                    </select>
                </div>
                <div className="form_group">
                    <label htmlFor="history">التاريخ</label>
                    <input
                        type="date"
                        id="history"
                        value={
                            typeof ExpenseUPD.date === "string"
                                ? ExpenseUPD.date
                                : ExpenseUPD.date.toISOString().split("T")[0]
                        }
                        onChange={(e) =>
                            setExpenseUPD({
                                ...ExpenseUPD,
                                date: e.target.value,
                            })
                        }
                        required
                    />
                </div>
            </div>
            <div className="form_group">
                <label htmlFor="">طريقة الدفع</label>
                <div className="payment_opt">
                    <div className="box">
                        <label htmlFor="transfer">🏦 تحويل</label>
                        <input
                            type="radio"
                            id="transfer"
                            name="payment"
                            onClick={() =>
                                setExpenseUPD({
                                    ...ExpenseUPD,
                                    paymentMethod: "transfer",
                                })
                            }
                            checked={ExpenseUPD.paymentMethod === "transfer"}
                        />
                    </div>
                    <div className="box">
                        <label htmlFor="cash">💵 نقدي</label>
                        <input
                            type="radio"
                            id="cash"
                            name="payment"
                            onClick={() =>
                                setExpenseUPD({
                                    ...ExpenseUPD,
                                    paymentMethod: "cash",
                                })
                            }
                            checked={ExpenseUPD.paymentMethod === "cash"}
                        />
                    </div>
                    <div className="box">
                        <label htmlFor="card">💳 بطاقة</label>
                        <input
                            type="radio"
                            id="card"
                            name="payment"
                            onClick={() =>
                                setExpenseUPD({
                                    ...ExpenseUPD,
                                    paymentMethod: "card",
                                })
                            }
                            checked={ExpenseUPD.paymentMethod === "card"}
                        />
                    </div>
                </div>
            </div>
            <div className="form_group">
                <label htmlFor="comments">ملاحظات (اختياري)</label>
                <textarea
                    id="comments"
                    value={ExpenseUPD.comments}
                    onChange={(e) =>
                        setExpenseUPD({
                            ...ExpenseUPD,
                            comments: e.target.value,
                        })
                    }
                    placeholder="أضف أي تفاصيل إضافية..."
                    rows={3}
                ></textarea>
            </div>
            <button type="submit" className="submit_button">
                حفظ المصروف
            </button>
            <button className="cancel_button" onClick={() => funUPD(false)}>
                الغاء
            </button>
        </form>
    );
}

export default PopupUPD;
