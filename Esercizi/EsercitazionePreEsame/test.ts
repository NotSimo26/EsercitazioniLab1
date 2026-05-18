    let stack = [
        "year",
        "month",
        "day",
        "hour",
        "minute"
    ]
    for (let i = 0; i<stack.length; i++){
        let timeType = stack[i];
        if (t1[timeType] > t2[timeType]){
            return false
        }else if (t1[timeType] < t2[timeType]){
            return true;
        }
    }