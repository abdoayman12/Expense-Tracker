import moment from "moment";
import { useExpenseContext } from "../../context/ExpenseContext/useExpenseContext";
import { IoClose } from "react-icons/io5";

function ListExpense({
    dayName,
    date,
    funClose,
}: {
    dayName: string;
    date: Date;
    funClose: () => void;
}) {
    const { state } = useExpenseContext();
    const Expenses = state.filter(
        (item) => moment(item.date).format("L") === moment(date).format("L"),
    );
    return (
        <div className="ListExpense">
            <span className="close" onClick={funClose}>
                <IoClose />
            </span>
            <div className="ListExpense_container">
                <h2>جميع المصروفات فى يوم {dayName}</h2>
                <div className="cards">
                    {Expenses.map((Expense) => (
                        <div className="card" key={Expense.id}>
                            <div className="info">
                                <h4 className="title">{Expense.description}</h4>
                                <p className="data">{`${moment(Expense.date).format("ll").split(",")[0].split(" ")[1]} ${moment(Expense.date).format("ll").split(",")[0].split(" ")[0]}`}</p>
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
        </div>
    );
}

export default ListExpense;
