import Avatar from "./Avatar.tsx";
import {useState} from "react";

const Stats = () => {
    const [followers, setFollowers] = useState(1000);
    const [following, setFollowing] = useState(1000);

    const handleLeftClickFollowers = () => {
        setFollowers(prev => prev + 1);
    };

    const handleRightClickFollowers = (e) => {
        e.preventDefault();
        setFollowers(prev => prev - 1);
    };

    const handleLeftClickFollowing = () => {
        setFollowing(prev => prev + 1);
    };

    const handleRightClickFollowing = (e) => {
        e.preventDefault();
        setFollowing(prev => prev - 1);
    };

    return (
        <div className={'user-stats'}>
            <div>
                <Avatar/>
                <p>Name:</p>
            </div>
            <div className={'stats'}>
                <div
                    onClick={handleLeftClickFollowers}
                    onContextMenu={handleRightClickFollowers}
                    style={{cursor: 'pointer'}}
                >
                    Followers: {followers}
                </div>

                <div
                    onClick={handleLeftClickFollowing}
                    onContextMenu={handleRightClickFollowing}
                    style={{cursor: 'pointer'}}
                >
                    Following: {following}
                </div>
            </div>
        </div>
    );
};

export default Stats;