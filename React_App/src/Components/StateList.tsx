import{useEffect, useState} from "react";

interface StateItem{
    id : number;
    name : string;
    code : string;
}

export default function StateList(){
    const [stateList, setStateList] = useState<StateItem[]>([]);
    useEffect(()=>{
        fetch('https://localhost:7105/api/master/state',{
            method : 'GET',
            headers : {
                Origin : window.location.host,
                'Content-Type' : 'application/json; charset=utf-8',
            },
        })
        .then(response => response.json())
        .then(data => setStateList(data));
    },[]);
    if(stateList.length === 0){
        return <div>Loading...</div>;
    }
    return (
        <ul>
            {stateList.map(s => {
                return <li>{s.name}</li>;
            })}
        </ul>
    );      
}