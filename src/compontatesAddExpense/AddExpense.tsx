import { useState, type SubmitEvent } from "react";
import { v4 as uuidv4 } from "uuid";
import "./AddExpense.css";
import { useExpenseContext } from "../context/ExpenseContext/useExpenseContext";
import { useBudgetContext } from "../context/BudgetContext/useBudgetContext";

export type Category =
    | "سكن"
    | "طعام"
    | "مواصلات"
    | "ترفيه"
    | "ملابس"
    | "صحة"
    | "تعليم"
    | "أخرى";
export interface IExpense {
    id: string;
    price: number | string;
    description: string;
    category: Category | string;
    date: Date | string;
    paymentMethod: string;
    comments?: string;
}
function AddExpense() {
    const [newExpense, setNewExpense] = useState<IExpense>({
        id: uuidv4(),
        price: "",
        description: "",
        category: "سكن",
        date: new Date().toISOString().split("T")[0],
        paymentMethod: "transfer",
        comments: "",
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
        if (+budget - Expenses >= +newExpense.price && +newExpense.price > 0) {
            dispath({ type: "ADD_EXPENSE", payloud: newExpense });
            setNewExpense({
                id: uuidv4(),
                price: "",
                description: "",
                category: "سكن",
                date: new Date().toISOString().split("T")[0],
                paymentMethod: "transfer",
                comments: "",
            });
        } else if (+newExpense.price <= 0) {
            alert("يجب ان يكون السعر اكبر من صفر");
        } else {
            alert("لقد انتهت الميزانيه الخاصه بك");
        }
    }
    return (
        <div className="AddExpense">
            <form className="AddExpense_container" onSubmit={handleSubmit}>
                <h2 className="title">إضافة مصروف جديد</h2>
                <div className="form_group">
                    <label htmlFor="price">المبلغ (ج.م)</label>
                    <input
                        type="number"
                        id="price"
                        placeholder="0.00"
                        value={newExpense.price}
                        onChange={(e) =>
                            setNewExpense({
                                ...newExpense,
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
                        value={newExpense.description}
                        onChange={(e) =>
                            setNewExpense({
                                ...newExpense,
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
                            value={newExpense.category}
                            onChange={(e) =>
                                setNewExpense({
                                    ...newExpense,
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
                                typeof newExpense.date === "string"
                                    ? newExpense.date
                                    : newExpense.date
                                        .toISOString()
                                        .split("T")[0]
                            }
                            onChange={(e) =>
                                setNewExpense({
                                    ...newExpense,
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
                                    setNewExpense({
                                        ...newExpense,
                                        paymentMethod: "transfer",
                                    })
                                }
                                checked={
                                    newExpense.paymentMethod === "transfer"
                                }
                            />
                        </div>
                        <div className="box">
                            <label htmlFor="cash">💵 نقدي</label>
                            <input
                                type="radio"
                                id="cash"
                                name="payment"
                                onClick={() =>
                                    setNewExpense({
                                        ...newExpense,
                                        paymentMethod: "cash",
                                    })
                                }
                                checked={newExpense.paymentMethod === "cash"}
                            />
                        </div>
                        <div className="box">
                            <label htmlFor="card">💳 بطاقة</label>
                            <input
                                type="radio"
                                id="card"
                                name="payment"
                                onClick={() =>
                                    setNewExpense({
                                        ...newExpense,
                                        paymentMethod: "card",
                                    })
                                }
                                checked={newExpense.paymentMethod === "card"}
                            />
                        </div>
                    </div>
                </div>
                <div className="form_group">
                    <label htmlFor="comments">ملاحظات (اختياري)</label>
                    <textarea
                        id="comments"
                        value={newExpense.comments}
                        onChange={(e) =>
                            setNewExpense({
                                ...newExpense,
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
            </form>
        </div>
    );
}

export default AddExpense;
