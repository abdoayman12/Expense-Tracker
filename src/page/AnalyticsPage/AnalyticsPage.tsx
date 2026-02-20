import BottomSec from "../../componatesAnalytics/BottomSec/BottomSec";
import CenterSec from "../../componatesAnalytics/CenterSec/CenterSec";
import TopSec from "../../componatesAnalytics/TopSec/TopSec";
import "./AnalyticsPage.css";

function AnalyticsPage() {

    return (
        <main className="AnalyticsPage">
            <div className="AnalyticsPage_container">
                <h1 className="title_sec">📈 تحليلات إنفاقك</h1>
                <TopSec />
                <CenterSec />
                <BottomSec />
            </div>
        </main>
    );
}

export default AnalyticsPage;
