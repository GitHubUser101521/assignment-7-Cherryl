

"use client"
import { Progress } from "antd"

type propType = {
    percentage: number
}

function CircleStatistic({ percentage }: propType) {
    return (
        <Progress
            type="circle"
            percent={percentage}
            strokeColor="#1677ff" 
            trailColor="#b5b5b5" 
            format={p => (
                <span className="progress-percent">{p}% </span>
            )}
        />
    )
}

export default CircleStatistic
