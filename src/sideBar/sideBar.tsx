import { MdOutlineAddCircleOutline, MdOutlineDashboard } from "react-icons/md";
import { RiCheckboxMultipleLine } from "react-icons/ri";
import { FaRegCalendarAlt } from "react-icons/fa";
import { Link, useLocation, useNavigate } from "react-router-dom";
import "./sideBar.css";
import { IoAnalyticsSharp } from "react-icons/io5";
import { useEffect } from "react";
import { useExpenseContext } from "../context/ExpenseContext/useExpenseContext";
import { useBudgetContext } from "../context/BudgetContext/useBudgetContext";

function SideBar() {
    const navigate = useNavigate();
    const location = useLocation();
    const { dispath } = useExpenseContext();
    const { budget } = useBudgetContext();
    useEffect(() => {
        dispath({ type: "LOACLSTORAGE_EXPENSE" });
    }, [dispath]);
    useEffect(() => {
        localStorage.setItem("budget", JSON.stringify(budget));
    }, [budget]);
    return (
        <aside className="sidebar">
            <h2 className="logo" onClick={() => navigate("/")}>
                <RiCheckboxMultipleLine />
                مدير المصروفات
            </h2>
            <ul>
                <Link to={"/"} title="الصفحة الرئيسية">
                    <li
                        className={`${location.pathname === "/" ? "active" : ""}`}
                    >
                        <MdOutlineDashboard />
                        الصفحة الرئيسية
                    </li>
                </Link>
                <Link to={"/AddExpense"} title="إضافة مصروف">
                    <li
                        className={`${location.pathname === "/AddExpense" ? "active" : ""}`}
                    >
                        <MdOutlineAddCircleOutline />
                        إضافة مصروف
                    </li>
                </Link>
                <Link to={"/AnalyticsPage"} title="صفحة التحليلات">
                    <li
                        className={`${location.pathname === "/AnalyticsPage" ? "active" : ""}`}
                    >
                        <IoAnalyticsSharp />
                        صفحة التحليلات
                    </li>
                </Link>
                <Link to={"/calendar"} title="التقويم">
                    <li
                        className={`${location.pathname === "/calendar" ? "active" : ""}`}
                    >
                        <FaRegCalendarAlt />
                        التقويم
                    </li>
                </Link>
            </ul>
        </aside>
    );
}

export default SideBar;
