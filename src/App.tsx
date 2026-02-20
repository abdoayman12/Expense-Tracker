import { Route, Routes, useNavigate } from "react-router-dom";
import SideBar from "./sideBar/sideBar";
import HomePage from "./page/HomePage/HomePage";
import AddExpense from "./compontatesAddExpense/AddExpense";
import ExpenseProvider from "./context/ExpenseContext/ExpenseContext";
import BudgetProvider from "./context/BudgetContext/BudgetContext";
import AnalyticsPage from "./page/AnalyticsPage/AnalyticsPage";
import DemoApp from "./componatesCalendar/Calendar";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa";
import { useEffect } from "react";

let index: number = 0;

function App() {
    const navigate = useNavigate();
    const links = [
        { label: "الصفحة الرئيسية", link: "/" },
        { label: "إضافة مصروف", link: "/AddExpense" },
        { label: "صفحة التحليلات", link: "/AnalyticsPage" },
        { label: "التقويم", link: "/calendar" },
    ];
    useEffect(() => {
        index = JSON.parse(localStorage.getItem("index") || "0");
    }, []);
    return (
        <ExpenseProvider>
            <BudgetProvider>
                <>
                    <SideBar />
                    <Routes>
                        <Route path="/" element={<HomePage />} />
                        <Route path="/AddExpense" element={<AddExpense />} />
                        <Route
                            path="/AnalyticsPage"
                            element={<AnalyticsPage />}
                        />
                        <Route path="/calendar" element={<DemoApp />} />
                    </Routes>
                    <div className="arrowes">
                        <div
                            className="arrow"
                            onClick={() => {
                                index = index < 3 ? index + 1 : 0;
                                localStorage.setItem(
                                    "index",
                                    JSON.stringify(index),
                                );
                                navigate(links[index].link);
                            }}
                            title={
                                links[
                                    JSON.parse(
                                        localStorage.getItem("index") || "0",
                                    ) + 1
                                ] !== undefined
                                    ? links[
                                        JSON.parse(
                                            localStorage.getItem("index") ||
                                                "0",
                                        ) + 1
                                    ].label
                                    : links[0].label
                            }
                        >
                            <FaArrowRight />
                        </div>
                        <div
                            className="arrow"
                            onClick={() => {
                                index = index > 0 ? index - 1 : 3;
                                localStorage.setItem(
                                    "index",
                                    JSON.stringify(index),
                                );
                                navigate(links[index].link);
                            }}
                            title={
                                links[
                                    JSON.parse(
                                        localStorage.getItem("index") || "3",
                                    ) - 1
                                ] !== undefined
                                    ? links[
                                        JSON.parse(
                                            localStorage.getItem("index") ||
                                                "3",
                                        ) - 1
                                    ].label
                                    : links[3].label
                            }
                        >
                            <FaArrowLeft />
                        </div>
                    </div>
                </>
            </BudgetProvider>
        </ExpenseProvider>
    );
}

export default App;

// run project: node "node_modules\vite\bin\vite.js"
