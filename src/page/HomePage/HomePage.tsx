import CenterSec from '../../compontatesHome/CenterSec/CenterSec';
import LeftSec from '../../compontatesHome/LeftSec/LeftSec';
import RightSec from '../../compontatesHome/RightSec/RightSec';
import './HomePage.css';

function HomePage() {
    return (
        <div className='HomePage'>
            <RightSec />
            <CenterSec />
            <LeftSec />
        </div>
    )
}

export default HomePage;
