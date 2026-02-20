import { useExpenseContext } from "../../context/ExpenseContext/useExpenseContext";
import moment from "moment";
import { useEffect, useState } from "react";
import "./LeftSec.css";
import { RiDeleteBin5Line, RiEdit2Line } from "react-icons/ri";
import PopupDelet from "./PopupDelet";
import PopupUPD from "./PopupUPD";
import type { IExpense } from "../../compontatesAddExpense/AddExpense";

// تعريف اللغة العربية
moment.defineLocale("ar", {
    months: "يناير_فبراير_مارس_أبريل_مايو_يونيو_يوليو_أغسطس_سبتمبر_أكتوبر_نوفمبر_ديسمبر".split(
        "_",
    ),
    monthsShort:
        "يناير_فبراير_مارس_أبريل_مايو_يونيو_يوليو_أغسطس_سبتمبر_أكتوبر_نوفمبر_ديسمبر".split(
            "_",
        ),
    weekdays: "الأحد_الإثنين_الثلاثاء_الأربعاء_الخميس_الجمعة_السبت".split("_"),
    weekdaysShort: "الأحد_الإثنين_الثلاثاء_الأربعاء_الخميس_الجمعة_السبت".split(
        "_",
    ),
    weekdaysMin: "ح_ن_ث_ر_خ_ج_س".split("_"),
    meridiem: function () {
        return "";
    },
    postformat: function (string: string) {
        return string;
    },
});

function LeftSec() {
    useEffect(() => {
        moment.locale("ar");
    }, []);
    const { state } = useExpenseContext();
    const [popupDel, setPopupDel] = useState({
        popup: false,
        id: "",
    });
    const [popupUpd, setPopupUpd] = useState<{
        popup: boolean;
        Expense: IExpense;
    }>({
        popup: false,
        Expense: {
            id: "",
            price: 0,
            description: "",
            category: "",
            date: new Date(),
            paymentMethod: "",
            comments: "",
        },
    });
    function handleSetPopupDelete(value: boolean): void {
        setPopupDel({ ...popupDel, popup: value });
    }
    function handleSetPopupUpd(value: boolean): void {
        setPopupUpd({ ...popupUpd, popup: value });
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
    return (
        <section className="LeftSec">
            <div className="LeftSec_container">
                <h2>أحدث المصروفات</h2>
                <div className="cards">
                    {monthlyExpenses.map((Expense) => (
                        <div className="card" key={Expense.id}>
                            <div className="info">
                                <h4 className="title">{Expense.description}</h4>
                                <p className="data">{`${moment(Expense.date).format("ll").split(",")[0].split(" ")[1]} ${moment(Expense.date).format("ll").split(",")[0].split(" ")[0]}`}</p>
                            </div>
                            <div className="icons">
                                <RiEdit2Line
                                    className="edit_icon"
                                    onClick={() => {
                                        setPopupUpd({
                                            popup: true,
                                            Expense: { ...Expense },
                                        });
                                    }}
                                    title="تعديل"
                                />
                                <RiDeleteBin5Line
                                    className="delete_icon"
                                    onClick={() => {
                                        setPopupDel({
                                            popup: true,
                                            id: Expense.id,
                                        });
                                    }}
                                    title="حذف"
                                />
                            </div>
                            <div>
                                <span className="salary">
                                    {Expense.price} ج
                                </span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
            {popupDel.popup ? (
                <PopupDelet id={popupDel.id} funSet={handleSetPopupDelete} />
            ) : (
                ""
            )}
            {popupUpd.popup ? (
                <PopupUPD
                    Expense={popupUpd.Expense}
                    funUPD={handleSetPopupUpd}
                />
            ) : (
                ""
            )}
            {popupDel.popup || popupUpd.popup ? (
                <div className="layout"></div>
            ) : (
                ""
            )}
        </section>
    );
}

export default LeftSec;
